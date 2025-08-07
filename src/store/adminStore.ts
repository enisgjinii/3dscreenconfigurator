import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  signInUser, 
  signInAdmin, 
  registerUser, 
  signOutUser, 
  onAuthStateChange,
  getCurrentUserData,
  UserData,
  AdminData
} from '@/services/firebaseAuth';
import { 
  getModels, 
  addModel, 
  updateModel, 
  deleteModel, 
  toggleModelActive,
  getSettings,
  updateSettings,
  createDefaultSettings,
  createSession,
  updateSessionActivity,
  deleteSession,
  getSession,
  ModelData,
  AppSettings,
  UserSession
} from '@/services/firebaseFirestore';
import { auth } from '@/lib/firebase';
import { STATIC_MODELS } from '@/lib/constants';

export interface AdminState {
  // Authentication
  isAdminAuthenticated: boolean;
  isUserAuthenticated: boolean;
  currentUser: UserData | AdminData | null;
  currentSession: UserSession | null;
  
  // Data
  models: ModelData[];
  staticModels: ModelData[]; // New: Static models from constants
  settings: AppSettings | null;
  
  // UI State
  activeTab: 'models' | 'settings' | 'users' | 'analytics';
  previewAsUser: boolean;
  isLoading: boolean;
  isAdminPanelOpen: boolean;
  
  // Firebase connection state
  isFirebaseConnected: boolean;
  firebaseError: string | null;
  
  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  loginUser: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  registerUser: (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => Promise<boolean>;
  createGuestUser: () => boolean;
  logout: () => void;
  logoutUser: () => void;
  setActiveTab: (tab: 'models' | 'settings' | 'users' | 'analytics') => void;
  setPreviewAsUser: (preview: boolean) => void;
  openAdminPanel: () => void;
  closeAdminPanel: () => void;
  
  // Model management
  addModel: (model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateModel: (id: string, updates: Partial<ModelData>) => Promise<void>;
  deleteModel: (id: string) => Promise<void>;
  toggleModelActive: (id: string) => Promise<void>;
  toggleStaticModelActive: (id: string) => void; // New: Toggle static models
  reorderModels: (startIndex: number, endIndex: number) => void;
  
  // Settings management
  updateSettings: (updates: Partial<AppSettings>) => Promise<void>;
  resetSettings: () => Promise<void>;
  
  // Data synchronization
  syncData: () => Promise<void>;
  refreshData: () => Promise<void>;
  
  // Session management
  validateSession: () => boolean;
  extendSession: () => Promise<void>;
  
  // Export/Import JSON
  exportJSON: () => string;
  importJSON: (json: string) => boolean;
  
  // Firebase connection management
  setFirebaseConnectionStatus: (connected: boolean, error?: string) => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => {
      return {
        // Initial state
        isAdminAuthenticated: false,
        isUserAuthenticated: false,
        currentUser: null,
        currentSession: null,
        models: [],
        staticModels: STATIC_MODELS, // Initialize static models
        settings: null,
        activeTab: 'models',
        previewAsUser: false,
        isLoading: false,
        isAdminPanelOpen: false,
        isFirebaseConnected: false,
        firebaseError: null,

        // Debug logging for static models
        ...(() => {
          console.log('Admin store initialized with static models:', STATIC_MODELS.length);
          return {};
        })(),

        // Authentication
        login: async (email: string, password: string, remember: boolean = true) => {
          set({ isLoading: true });
          
          try {
            const adminData = await signInAdmin(email, password, remember);
            
            // Create session
            const sessionId = await createSession(adminData.uid, true);
            const session = await getSession(sessionId);
            
            set({ 
              isAdminAuthenticated: true,
              isUserAuthenticated: false,
              currentUser: adminData,
              currentSession: session,
              isLoading: false 
            });
            return true;
          } catch (error) {
            console.error('Admin login error:', error);
            set({ isLoading: false });
            return false;
          }
        },

        loginUser: async (email: string, password: string, rememberMe: boolean = true) => {
          set({ isLoading: true });
          
          try {
            const userData = await signInUser(email, password, rememberMe);
            
            // Create session
            const sessionId = await createSession(userData.uid, false);
            const session = await getSession(sessionId);
            
            set({ 
              isUserAuthenticated: true,
              isAdminAuthenticated: false,
              currentUser: userData,
              currentSession: session,
              isLoading: false 
            });
            return true;
          } catch (error) {
            console.error('User login error:', error);
            set({ isLoading: false });
            return false;
          }
        },

        registerUser: async (userData: {
          firstName: string;
          lastName: string;
          email: string;
          password: string;
        }) => {
          set({ isLoading: true });
          
          try {
            const newUser = await registerUser(
              userData.email, 
              userData.password, 
              `${userData.firstName} ${userData.lastName}`
            );
            
            // Create session
            const sessionId = await createSession(newUser.uid, false);
            const session = await getSession(sessionId);
            
            set({ 
              isUserAuthenticated: true,
              isAdminAuthenticated: false,
              currentUser: newUser,
              currentSession: session,
              isLoading: false 
            });
            return true;
          } catch (error) {
            console.error('User registration error:', error);
            set({ isLoading: false });
            return false;
          }
        },

        createGuestUser: () => {
          // For guest users, we'll create a temporary session without Firebase auth
          const guestSession: UserSession = {
            id: `guest-${Date.now()}`,
            userId: `guest-${Date.now()}`,
            isAdmin: false,
            createdAt: new Date(),
            lastActivity: new Date(),
            expiresAt: new Date(Date.now() + 3600000), // 1 hour
          };
          
          set({ 
            isUserAuthenticated: true,
            isAdminAuthenticated: false,
            currentUser: null,
            currentSession: guestSession,
          });
          return true;
        },

        logout: async () => {
          try {
            await signOutUser();
            
            // Delete session if exists
            const { currentSession } = get();
            if (currentSession) {
              await deleteSession(currentSession.id);
            }
          } catch (error) {
            console.error('Logout error:', error);
          }
          
          set({ 
            isAdminAuthenticated: false,
            isUserAuthenticated: false,
            currentUser: null,
            currentSession: null,
            previewAsUser: false,
            isAdminPanelOpen: false,
          });
        },

        logoutUser: async () => {
          try {
            await signOutUser();
            
            // Delete session if exists
            const { currentSession } = get();
            if (currentSession) {
              await deleteSession(currentSession.id);
            }
          } catch (error) {
            console.error('User logout error:', error);
          }
          
          set({ 
            isUserAuthenticated: false,
            currentUser: null,
            currentSession: null,
          });
        },

        setActiveTab: (tab) => set({ activeTab: tab }),
        setPreviewAsUser: (preview) => set({ previewAsUser: preview }),
        openAdminPanel: () => set({ isAdminPanelOpen: true }),
        closeAdminPanel: () => set({ isAdminPanelOpen: false }),

        // Model management
        addModel: async (model) => {
          try {
            await addModel(model);
            await get().refreshData();
          } catch (error) {
            console.error('Error adding model:', error);
            throw error;
          }
        },

        updateModel: async (id, updates) => {
          try {
            await updateModel(id, updates);
            await get().refreshData();
          } catch (error) {
            console.error('Error updating model:', error);
            throw error;
          }
        },

        deleteModel: async (id) => {
          try {
            await deleteModel(id);
            await get().refreshData();
          } catch (error) {
            console.error('Error deleting model:', error);
            throw error;
          }
        },

        toggleModelActive: async (id) => {
          try {
            await toggleModelActive(id);
            await get().refreshData();
          } catch (error) {
            console.error('Error toggling model active:', error);
            throw error;
          }
        },

        toggleStaticModelActive: (id) => {
          set((state) => ({
            staticModels: state.staticModels.map((model) =>
              model.id === id ? { ...model, isActive: !model.isActive } : model
            ),
          }));
        },

        reorderModels: (startIndex, endIndex) => {
          const models = [...get().models];
          const [reorderedItem] = models.splice(startIndex, 1);
          models.splice(endIndex, 0, reorderedItem);
          set({ models });
        },

        // Settings management
        updateSettings: async (updates) => {
          try {
            await updateSettings(updates);
            await get().refreshData();
          } catch (error) {
            console.error('Error updating settings:', error);
            throw error;
          }
        },

        resetSettings: async () => {
          try {
            await createDefaultSettings();
            await get().refreshData();
          } catch (error) {
            console.error('Error resetting settings:', error);
            throw error;
          }
        },

        // Data synchronization
        syncData: async () => {
          try {
            const { models, settings } = get();
            // Data is already synced through Firestore
            console.log('Data synced with Firestore');
          } catch (error) {
            console.error('Error syncing data:', error);
            throw error;
          }
        },

        refreshData: async () => {
          try {
            const [models, settings] = await Promise.all([
              getModels(),
              getSettings()
            ]);
            
            set({ 
              models, 
              settings,
              isFirebaseConnected: true,
              firebaseError: null
            });
          } catch (error) {
            console.error('Error refreshing data:', error);
            set({ 
              isFirebaseConnected: false,
              firebaseError: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
          }
        },

        // Session management
        validateSession: () => {
          const { currentSession } = get();
          if (!currentSession) return false;
          
          const now = new Date();
          const expiresAt = new Date(currentSession.expiresAt);
          
          if (expiresAt < now) {
            get().logout();
            return false;
          }
          
          return true;
        },

        extendSession: async () => {
          const { currentSession } = get();
          if (!currentSession) return;
          
          try {
            await updateSessionActivity(currentSession.id);
            
            const updatedSession = await getSession(currentSession.id);
            if (updatedSession) {
              set({ currentSession: updatedSession });
            }
          } catch (error) {
            console.error('Error extending session:', error);
          }
        },

        // Export/Import JSON
        exportJSON: () => {
          const { models, settings } = get();
          return JSON.stringify({ models, settings }, null, 2);
        },

        importJSON: (json) => {
          try {
            const data = JSON.parse(json);
            // This would need to be implemented to import data to Firestore
            console.log('Import functionality needs to be implemented');
            return false;
          } catch (error) {
            console.error('Import error:', error);
            return false;
          }
        },

        // Firebase connection management
        setFirebaseConnectionStatus: (connected: boolean, error?: string) => {
          set({ 
            isFirebaseConnected: connected,
            firebaseError: error || null
          });
        },
      };
    },
    {
      name: 'admin-storage',
      partialize: (state) => ({
        isAdminAuthenticated: state.isAdminAuthenticated,
        isUserAuthenticated: state.isUserAuthenticated,
        currentUser: state.currentUser,
        currentSession: state.currentSession,
        staticModels: state.staticModels, // Preserve static models
      }),
    }
  )
);

// Initialize Firebase auth state listener
onAuthStateChange((user) => {
  if (user) {
    // User is signed in
    getCurrentUserData(user.uid).then((userData) => {
      if (userData) {
        const isAdmin = userData.role === 'admin';
        useAdminStore.setState({
          isAdminAuthenticated: isAdmin,
          isUserAuthenticated: !isAdmin,
          currentUser: userData,
        });
      }
    });
  } else {
    // User is signed out
    useAdminStore.setState({
      isAdminAuthenticated: false,
      isUserAuthenticated: false,
      currentUser: null,
      currentSession: null,
    });
  }
}); 