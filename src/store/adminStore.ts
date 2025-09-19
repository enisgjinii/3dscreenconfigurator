import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { database, type ModelData, type AppSettings } from '@/lib/database';

export interface AdminState {
  // Authentication
  isAdminAuthenticated: boolean;
  isUserAuthenticated: boolean; // kept for compatibility, but users don't log in
  currentUser: null;
  currentSession: { id: string; expiresAt: string } | null;
  
  // Data
  models: ModelData[];
  settings: AppSettings | null;
  
  // UI State
  activeTab: 'models' | 'settings' | 'users' | 'analytics';
  previewAsUser: boolean;
  isLoading: boolean;
  isAdminPanelOpen: boolean;
  

  
  // Actions
  login: (password: string) => Promise<boolean>;
  createGuestUser: () => boolean; // legacy no-op for users
  logout: () => void;
  logoutUser: () => void; // legacy no-op for users
  setActiveTab: (tab: 'models' | 'settings' | 'users' | 'analytics') => void;
  setPreviewAsUser: (preview: boolean) => void;
  openAdminPanel: () => void;
  closeAdminPanel: () => void;
  
  // Model management
  addModel: (model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateModel: (id: string, updates: Partial<ModelData>) => Promise<void>;
  deleteModel: (id: string) => Promise<void>;
  toggleModelActive: (id: string) => Promise<void>;
  reorderModels: (startIndex: number, endIndex: number) => void;
  
  // Settings management
  updateSettings: (updates: Partial<AppSettings>) => Promise<void>;
  resetSettings: () => Promise<void>;
  setModelVisibility: (id: string, visible: boolean) => Promise<void>;
  
  // Data synchronization
  initializeData: () => Promise<void>;
  syncData: () => Promise<void>;
  refreshData: () => Promise<void>;
  
  // Session management
  validateSession: () => boolean;
  extendSession: () => Promise<void>;

  // Password management
  getDefaultAdminPassword: () => Promise<string>;

  // Export/Import JSON
  exportJSON: () => string;
  importJSON: (json: string) => boolean;

  // Database file operations
  exportDatabaseToFile: () => void;
  importDatabaseFromFile: (file: File) => Promise<boolean>;
  getDatabaseAsJSON: () => string;
  resetDatabase: () => void;

  // Admin profile management
  updateAdminProfile: (profile: { name: string; email: string; phone: string; company: string }) => Promise<void>;
  changeAdminPassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  completeFirstTimeSetup: () => Promise<void>;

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
        settings: null,
        activeTab: 'models',
        previewAsUser: false,
        isLoading: false,
        isAdminPanelOpen: false,


        // Static models removed; all models sourced from database

        // Initialize data on first load
        initializeData: async () => {
          try {
            // Wait for database to be initialized from file
            await database.waitForInitialization();

            const models = database.getModels();
            const settings = database.getSettings();
            set({ models, settings });
            console.log('Admin store initialized with', models.length, 'models');
          } catch (error) {
            console.error('Error initializing data:', error);
          }
        },

        // Fetch default admin password from file
        getDefaultAdminPassword: async () => {
          try {
            // Use base URL for assets when configured
            const baseUrl = import.meta.env.BASE_URL || '/';
            const passwordUrl = `${baseUrl.replace(/\/$/, '')}/admin-password.txt`;
            const response = await fetch(passwordUrl);
            if (!response.ok) {
              console.warn('Could not load admin password file, using fallback');
              return '12345678'; // fallback
            }
            const password = await response.text();
            return password.trim();
          } catch (error) {
            console.warn('Error loading admin password file, using fallback:', error);
            return '12345678'; // fallback
          }
        },

        // Authentication (local, password-only)
        login: async (password: string) => {
          set({ isLoading: true });

          try {
            const settings = database.getSettings();
            const defaultPassword = await get().getDefaultAdminPassword();
            const isValid = password === settings.adminPassword || password === defaultPassword;
            if (!isValid) {
              set({ isLoading: false });
              return false;
            }
            const session = database.createSession(undefined, true);
            set({
              isAdminAuthenticated: true,
              isUserAuthenticated: false,
              currentUser: null,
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

        // Users do not log in; keep guest session helper if needed

        createGuestUser: () => {
          const guestSession = database.createSession(undefined, false);
          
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
            const { currentSession } = get();
            if (currentSession) {
              database.deleteSession(currentSession.id);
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
            const { currentSession } = get();
            if (currentSession) {
              database.deleteSession(currentSession.id);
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
            database.addModel(model as any);
            await get().refreshData();
          } catch (error) {
            console.error('Error adding model:', error);
            throw error;
          }
        },

        updateModel: async (id, updates) => {
          try {
            database.updateModel(id, updates);
            await get().refreshData();
          } catch (error) {
            console.error('Error updating model:', error);
            throw error;
          }
        },

        deleteModel: async (id) => {
          try {
            database.deleteModel(id);
            await get().refreshData();
          } catch (error) {
            console.error('Error deleting model:', error);
            throw error;
          }
        },

        toggleModelActive: async (id) => {
          // No-op: isActive concept removed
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
            database.updateSettings(updates);
            await get().refreshData();
          } catch (error) {
            console.error('Error updating settings:', error);
            throw error;
          }
        },

        setModelVisibility: async (id, visible) => {
          try {
            database.updateModel(id, { visibleToUsers: visible });
            await get().refreshData();
          } catch (error) {
            console.error('Error updating model visibility:', error);
            throw error;
          }
        },

        resetSettings: async () => {
          try {
            // Reset to defaults by reinitializing database settings
            const defaults = (database as any).getDefaultDatabase?.();
            if (defaults?.settings) database.updateSettings(defaults.settings);
            await get().refreshData();
          } catch (error) {
            console.error('Error resetting settings:', error);
            throw error;
          }
        },

        // Data synchronization
        syncData: async () => {
          // File-based database sync is immediate; nothing to do
        },

        refreshData: async () => {
          try {
            // Ensure database is initialized
            await database.waitForInitialization();

            const models = database.getModels();
            const settings = database.getSettings();
            set({ models, settings });
            console.log('Data refreshed:', models.length, 'models');
          } catch (error) {
            console.error('Error refreshing data:', error);
            throw error;
          }
        },

        // Session management
        validateSession: () => {
          const { currentSession } = get();
          if (!currentSession) return false;
          const valid = database.validateSession(currentSession.id);
          if (!valid) get().logout();
          return !!valid;
        },

        extendSession: async () => {
          const { currentSession } = get();
          if (!currentSession) return;
          const updated = database.validateSession(currentSession.id);
          if (updated) set({ currentSession: updated });
        },

        // Export/Import JSON
        exportJSON: () => {
          const { models, settings } = get();
          return JSON.stringify({ models, settings }, null, 2);
        },

        importJSON: (json) => {
          try {
            const data = JSON.parse(json);
            if (Array.isArray(data.models)) {
              database.saveModels(data.models);
            }
            if (data.settings) {
              database.updateSettings(data.settings);
            }
            return true;
          } catch (error) {
            console.error('Import error:', error);
            return false;
          }
        },

        // Database file operations
        exportDatabaseToFile: () => {
          try {
            database.exportToFile();
          } catch (error) {
            console.error('Error exporting database:', error);
            throw error;
          }
        },

        importDatabaseFromFile: async (file: File) => {
          try {
            const success = await database.importFromFile(file);
            if (success) {
              // Refresh the store data after import
              await get().refreshData();
            }
            return success;
          } catch (error) {
            console.error('Error importing database:', error);
            return false;
          }
        },

        getDatabaseAsJSON: () => {
          return database.getDatabaseAsJSON();
        },

        resetDatabase: () => {
          try {
            // This is a destructive action. Ensure user confirms.
            if (confirm('Are you sure you want to reset the database? This will delete all data.')) {
              database.resetToDefaults();
              // After resetting, re-initialize data
              get().initializeData();
              alert('Database reset successfully!');
            }
          } catch (error) {
            console.error('Error resetting database:', error);
            alert('Failed to reset database.');
          }
        },

        // Admin profile management
        updateAdminProfile: async (profile) => {
          try {
            database.updateSettings({
              adminName: profile.name,
              adminEmail: profile.email,
              adminPhone: profile.phone,
              adminCompany: profile.company,
            });
            await get().refreshData();
          } catch (error) {
            console.error('Error updating admin profile:', error);
            throw error;
          }
        },

        changeAdminPassword: async (currentPassword, newPassword) => {
          try {
            const settings = database.getSettings();
            if (settings.adminPassword !== currentPassword) {
              return false;
            }

            database.updateSettings({
              adminPassword: newPassword,
            });
            await get().refreshData();
            return true;
          } catch (error) {
            console.error('Error changing admin password:', error);
            return false;
          }
        },

        completeFirstTimeSetup: async () => {
          try {
            database.updateSettings({
              firstTimeSetup: false,
            });
            await get().refreshData();
          } catch (error) {
            console.error('Error completing first time setup:', error);
            throw error;
          }
        },


      };
    },
    {
      name: 'admin-storage',
      // Store admin auth flags in sessionStorage so a new tab does NOT inherit admin state
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        isAdminAuthenticated: state.isAdminAuthenticated,
        isUserAuthenticated: state.isUserAuthenticated,
        currentUser: state.currentUser,
        currentSession: state.currentSession,
      }),
    }
  )
);
