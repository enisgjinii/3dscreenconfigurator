import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { clientDatabase, ModelData, AppSettings, SessionData, UserData } from '@/lib/database';

// Re-export database types for compatibility
export type { ModelData, AppSettings, SessionData, UserData } from '@/lib/database';

export interface AdminState {
  // Authentication
  isAdminAuthenticated: boolean;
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
  logout: () => void;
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
      models: clientDatabase.getModels(),
      settings: clientDatabase.getSettings(),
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
        isAdminAuthenticated: !!initialData.currentSession,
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

        logout: () => {
          clientDatabase.clearSession();
          set({ 
            isAdminAuthenticated: false, 
            currentSession: null, 
            currentUser: null,
            previewAsUser: false,
            isAdminPanelOpen: false,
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
          clientDatabase.saveModels(updatedModels);
          set({ models: updatedModels });
        },

        updateModel: (id, updates) => {
          const updatedModels = get().models.map((model) =>
            model.id === id 
              ? { ...model, ...updates, updatedAt: new Date().toISOString() } 
              : model
          );
          
          clientDatabase.saveModels(updatedModels);
          set({ models: updatedModels });
        },

        deleteModel: (id) => {
          const updatedModels = get().models.filter((model) => model.id !== id);
          clientDatabase.saveModels(updatedModels);
          set({ models: updatedModels });
        },

        toggleModelActive: (id) => {
          const updatedModels = get().models.map((model) =>
            model.id === id 
              ? { ...model, isActive: !model.isActive, updatedAt: new Date().toISOString() } 
              : model
          );
          
          clientDatabase.saveModels(updatedModels);
          set({ models: updatedModels });
        },

        reorderModels: (startIndex, endIndex) => {
          const models = [...get().models];
          const [reorderedItem] = models.splice(startIndex, 1);
          models.splice(endIndex, 0, reorderedItem);
          
          clientDatabase.saveModels(models);
          set({ models });
        },

        // Settings management
        updateSettings: (updates) => {
          const updatedSettings = { 
            ...get().settings, 
            ...updates,
            updatedAt: new Date().toISOString()
          };
          
          clientDatabase.saveSettings(updatedSettings);
          set({ settings: updatedSettings });
        },

        resetSettings: () => {
          const defaultSettings = clientDatabase.getSettings();
          clientDatabase.saveSettings(defaultSettings);
          set({ settings: defaultSettings });
        },

        // Data synchronization
        syncData: () => {
          const { models, settings } = get();
          clientDatabase.saveModels(models);
          clientDatabase.saveSettings(settings);
        },

        refreshData: () => {
          const models = clientDatabase.getModels();
          const settings = clientDatabase.getSettings();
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
        currentSession: state.currentSession,
        currentUser: state.currentUser,
      }),
    }
  )
); 