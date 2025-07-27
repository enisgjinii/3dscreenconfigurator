import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { clientDatabase, database, ModelData, AppSettings, SessionData, UserData } from '@/lib/database';

// Re-export database types for compatibility
export type { ModelData, AppSettings, SessionData, UserData } from '@/lib/database';

export interface AdminState {
  // Authentication
  isAdminAuthenticated: boolean;
  isUserAuthenticated: boolean;
  isGuestUser: boolean;
  currentSession: SessionData | null;
  currentUser: UserData | null;
  
  // Data
  models: ModelData[];
  settings: AppSettings;
  
  // UI State
  activeTab: 'models' | 'settings' | 'users' | 'analytics';
  previewAsUser: boolean;
  isLoading: boolean;
  isAdminPanelOpen: boolean;
  
  // Actions
  login: (password: string) => Promise<boolean>;
  loginUser: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  registerUser: (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    preferences: UserData['preferences'];
  }) => Promise<boolean>;
  createUser: (preferences: UserData['preferences']) => boolean;
  logout: () => void;
  logoutUser: () => void;
  setActiveTab: (tab: 'models' | 'settings' | 'users' | 'analytics') => void;
  setPreviewAsUser: (preview: boolean) => void;
  openAdminPanel: () => void;
  closeAdminPanel: () => void;
  
  // Model management
  addModel: (model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateModel: (id: string, updates: Partial<ModelData>) => void;
  deleteModel: (id: string) => void;
  toggleModelActive: (id: string) => void;
  reorderModels: (startIndex: number, endIndex: number) => void;
  
  // Settings management
  updateSettings: (updates: Partial<AppSettings>) => void;
  resetSettings: () => void;
  
  // Data synchronization
  syncData: () => void;
  refreshData: () => void;
  
  // Session management
  validateSession: () => boolean;
  extendSession: () => void;
  
  // Export/Import JSON
  exportJSON: () => string;
  importJSON: (json: string) => boolean;
}

// Initialize data from database
const initializeData = () => {
  try {
    return {
      models: database.getModels(),
      settings: database.getSettings(),
      currentSession: clientDatabase.getCurrentSession(),
      currentUser: clientDatabase.getCurrentUser(),
    };
  } catch (error) {
    console.error('Error initializing data:', error);
    return {
      models: [],
      settings: {} as AppSettings,
      currentSession: null,
      currentUser: null,
    };
  }
};

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => {
      const initialData = initializeData();
      
      return {
        // Initial state
        isAdminAuthenticated: !!initialData.currentSession?.isAdmin,
        isUserAuthenticated: !!initialData.currentSession && !initialData.currentSession.isAdmin,
        isGuestUser: false, // Initialize as false
        currentSession: initialData.currentSession,
        currentUser: initialData.currentUser,
        models: initialData.models,
        settings: initialData.settings,
        activeTab: 'models',
        previewAsUser: false,
        isLoading: false,
        isAdminPanelOpen: false,

        // Authentication
        login: async (password: string) => {
          set({ isLoading: true });
          
          try {
            const settings = clientDatabase.getSettings();
            if (password === settings.adminPassword) {
              // Create admin session
              const session: SessionData = {
                id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                isAdmin: true,
                createdAt: new Date().toISOString(),
                lastActivity: new Date().toISOString(),
                expiresAt: new Date(Date.now() + settings.sessionTimeout).toISOString(),
              };
              
              // Create admin user if doesn't exist
              let user = clientDatabase.getCurrentUser();
              if (!user) {
                user = {
                  id: `admin-${Date.now()}`,
                  sessionId: session.id,
                  lastActivity: new Date().toISOString(),
                  preferences: {
                    theme: 'light',
                    defaultModel: undefined,
                    defaultSettings: undefined,
                  },
                };
                clientDatabase.saveCurrentUser(user);
              }
              
              user.sessionId = session.id;
              clientDatabase.saveCurrentSession(session);
              clientDatabase.saveCurrentUser(user);
              
              set({ 
                isAdminAuthenticated: true,
                isUserAuthenticated: false,
                isGuestUser: false, // Reset guest user status
                currentSession: session,
                currentUser: user,
                isLoading: false 
              });
              return true;
            }
            
            set({ isLoading: false });
            return false;
          } catch (error) {
            console.error('Login error:', error);
            set({ isLoading: false });
            return false;
          }
        },

        loginUser: async (email: string, password: string, rememberMe: boolean = false) => {
          set({ isLoading: true });
          
          try {
            // In a real app, this would validate against a user database
            // For now, we'll create a user session for demonstration
            const settings = clientDatabase.getSettings();
            
            // Simulate user authentication (replace with actual auth logic)
            if (email && password) {
              const session: SessionData = {
                id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                userId: `user-${Date.now()}`,
                isAdmin: false,
                createdAt: new Date().toISOString(),
                lastActivity: new Date().toISOString(),
                expiresAt: new Date(Date.now() + (rememberMe ? settings.sessionTimeout * 7 : settings.sessionTimeout)).toISOString(),
              };
              
              const user: UserData = {
                id: `user-${Date.now()}`,
                sessionId: session.id,
                lastActivity: new Date().toISOString(),
                preferences: {
                  theme: 'light',
                  defaultModel: undefined,
                  defaultSettings: undefined,
                },
              };
              
              clientDatabase.saveCurrentSession(session);
              clientDatabase.saveCurrentUser(user);
              
              set({ 
                isUserAuthenticated: true,
                isAdminAuthenticated: false,
                isGuestUser: false, // Reset guest user status
                currentSession: session,
                currentUser: user,
                isLoading: false 
              });
              return true;
            }
            
            set({ isLoading: false });
            return false;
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
          preferences: UserData['preferences'];
        }) => {
          set({ isLoading: true });
          
          try {
            // In a real app, this would save to a user database
            // For now, we'll create a user session directly
            const settings = clientDatabase.getSettings();
            
            const session: SessionData = {
              id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              userId: `user-${Date.now()}`,
              isAdmin: false,
              createdAt: new Date().toISOString(),
              lastActivity: new Date().toISOString(),
              expiresAt: new Date(Date.now() + settings.sessionTimeout).toISOString(),
            };
            
            const user: UserData = {
              id: `user-${Date.now()}`,
              sessionId: session.id,
              lastActivity: new Date().toISOString(),
              preferences: userData.preferences,
            };
            
            clientDatabase.saveCurrentSession(session);
            clientDatabase.saveCurrentUser(user);
            
            set({ 
              isUserAuthenticated: true,
              isAdminAuthenticated: false,
              isGuestUser: false, // Reset guest user status
              currentSession: session,
              currentUser: user,
              isLoading: false 
            });
            return true;
          } catch (error) {
            console.error('User registration error:', error);
            set({ isLoading: false });
            return false;
          }
        },

        createUser: (preferences: UserData['preferences']) => {
          try {
            const settings = clientDatabase.getSettings();
            
            const session: SessionData = {
              id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              userId: `guest-${Date.now()}`,
              isAdmin: false,
              createdAt: new Date().toISOString(),
              lastActivity: new Date().toISOString(),
              expiresAt: new Date(Date.now() + settings.sessionTimeout).toISOString(),
            };
            
            const user: UserData = {
              id: `guest-${Date.now()}`,
              sessionId: session.id,
              lastActivity: new Date().toISOString(),
              preferences,
            };
            
            clientDatabase.saveCurrentSession(session);
            clientDatabase.saveCurrentUser(user);
            
            set({ 
              isUserAuthenticated: true,
              isAdminAuthenticated: false,
              isGuestUser: true, // Set as guest user
              currentSession: session,
              currentUser: user,
            });
            return true;
          } catch (error) {
            console.error('Guest user creation error:', error);
            return false;
          }
        },

        logout: () => {
          clientDatabase.clearSession();
          set({ 
            isAdminAuthenticated: false,
            isUserAuthenticated: false,
            isGuestUser: false, // Reset guest user status
            currentSession: null, 
            currentUser: null,
            previewAsUser: false,
            isAdminPanelOpen: false,
          });
        },

        logoutUser: () => {
          clientDatabase.clearSession();
          set({ 
            isUserAuthenticated: false,
            isGuestUser: false, // Reset guest user status
            currentSession: null, 
            currentUser: null,
          });
        },

        setActiveTab: (tab) => set({ activeTab: tab }),
        setPreviewAsUser: (preview) => set({ previewAsUser: preview }),
        openAdminPanel: () => set({ isAdminPanelOpen: true }),
        closeAdminPanel: () => set({ isAdminPanelOpen: false }),

        // Model management
        addModel: (model) => {
          const now = new Date().toISOString();
          const newModel: ModelData = {
            ...model,
            id: `model-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            createdAt: now,
            updatedAt: now,
          };
          
          const updatedModels = [...get().models, newModel];
          database.saveModels(updatedModels);
          set({ models: updatedModels });
        },

        updateModel: (id, updates) => {
          const updatedModels = get().models.map((model) =>
            model.id === id 
              ? { ...model, ...updates, updatedAt: new Date().toISOString() } 
              : model
          );
          
          database.saveModels(updatedModels);
          set({ models: updatedModels });
        },

        deleteModel: (id) => {
          const updatedModels = get().models.filter((model) => model.id !== id);
          database.saveModels(updatedModels);
          set({ models: updatedModels });
        },

        toggleModelActive: (id) => {
          const currentModels = get().models;
          console.log('Before toggle - Models:', currentModels.map(m => ({ id: m.id, name: m.name, isActive: m.isActive })));
          
          const updatedModels = currentModels.map((model) =>
            model.id === id 
              ? { ...model, isActive: !model.isActive, updatedAt: new Date().toISOString() } 
              : model
          );
          
          console.log('After toggle - Models:', updatedModels.map(m => ({ id: m.id, name: m.name, isActive: m.isActive })));
          
          database.saveModels(updatedModels);
          set({ models: updatedModels });
          
          console.log('Models saved to database. Active count:', updatedModels.filter(m => m.isActive).length);
        },

        reorderModels: (startIndex, endIndex) => {
          const models = [...get().models];
          const [reorderedItem] = models.splice(startIndex, 1);
          models.splice(endIndex, 0, reorderedItem);
          
          database.saveModels(models);
          set({ models });
        },

        // Settings management
        updateSettings: (updates) => {
          const updatedSettings = { 
            ...get().settings, 
            ...updates,
            updatedAt: new Date().toISOString()
          };
          
          database.updateSettings(updatedSettings);
          set({ settings: updatedSettings });
        },

        resetSettings: () => {
          const defaultSettings = database.getSettings();
          database.updateSettings(defaultSettings);
          set({ settings: defaultSettings });
        },

        // Data synchronization
        syncData: () => {
          const { models, settings } = get();
          database.saveModels(models);
          database.updateSettings(settings);
        },

        refreshData: () => {
          const models = database.getModels();
          const settings = database.getSettings();
          set({ models, settings });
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

        extendSession: () => {
          const { currentSession, settings } = get();
          if (!currentSession) return;
          
          const extendedSession = {
            ...currentSession,
            lastActivity: new Date().toISOString(),
            expiresAt: new Date(Date.now() + settings.sessionTimeout).toISOString(),
          };
          
          clientDatabase.saveCurrentSession(extendedSession);
          set({ currentSession: extendedSession });
        },

        // Export/Import JSON
        exportJSON: () => {
          const { models, settings } = get();
          return JSON.stringify({ models, settings }, null, 2);
        },

        importJSON: (json) => {
          try {
            const data = JSON.parse(json);
            if (data.models && data.settings) {
              clientDatabase.saveModels(data.models);
              clientDatabase.saveSettings(data.settings);
              set({ models: data.models, settings: data.settings });
              return true;
            }
          } catch (error) {
            console.error('Import error:', error);
          }
          return false;
        },
      };
    },
    {
      name: 'admin-storage',
      partialize: (state) => ({
        models: state.models,
        settings: state.settings,
        isAdminAuthenticated: state.isAdminAuthenticated,
        isUserAuthenticated: state.isUserAuthenticated,
        isGuestUser: state.isGuestUser, // Add isGuestUser to partialize
        currentSession: state.currentSession,
        currentUser: state.currentUser,
      }),
    }
  )
); 