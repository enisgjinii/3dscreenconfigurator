import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ModelConfig {
  id: string;
  label: string;
  value: string;
  modelPath: string;
  requiredDimensions: { width: number; height: number };
  isActive: boolean;
  description?: string;
  category?: string;
  allowCameraControls?: boolean; // per-model user option
}

export interface AppSettings {
  allowUserCameraControls: boolean;
  maxImageSizeMB: number;
  allowedImageFormats: string[];
  defaultLightingPreset: string;
  enableUndoRedo: boolean;
  enableImageValidation: boolean;
  showImageSizeWarning: boolean;
  adminPassword: string;
}

export interface AdminState {
  // Models management
  models: ModelConfig[];
  addModel: (model: ModelConfig) => void;
  updateModel: (id: string, updates: Partial<ModelConfig>) => void;
  deleteModel: (id: string) => void;
  toggleModelActive: (id: string) => void;
  reorderModels: (fromIndex: number, toIndex: number) => void;

  // Settings management
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;

  // Admin authentication
  isAdminAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;

  // Admin panel state
  isAdminPanelOpen: boolean;
  openAdminPanel: () => void;
  closeAdminPanel: () => void;

  // Preview as user
  previewAsUser: boolean;
  setPreviewAsUser: (val: boolean) => void;

  // Export/Import JSON
  exportJSON: () => string;
  importJSON: (json: string) => boolean;
}

const defaultSettings: AppSettings = {
  allowUserCameraControls: true,
  maxImageSizeMB: 10,
  allowedImageFormats: ['image/jpeg', 'image/png', 'image/webp'],
  defaultLightingPreset: 'studio',
  enableUndoRedo: true,
  enableImageValidation: true,
  showImageSizeWarning: true,
  adminPassword: 'admin123', // Change this in production!
};

const defaultModels: ModelConfig[] = [
  {
    id: 'screen-1',
    label: 'Screen Display',
    value: 'screen',
    modelPath: '/Screen.glb',
    requiredDimensions: { width: 1920, height: 1080 },
    isActive: true,
    description: 'Standard screen display model',
    category: 'Screens',
    allowCameraControls: true,
  },
  {
    id: 'table-stand-1',
    label: 'Table Stand',
    value: 'table-stand',
    modelPath: '/Table-stand.glb',
    requiredDimensions: { width: 1024, height: 1024 },
    isActive: true,
    description: 'Table stand display model',
    category: 'Stands',
    allowCameraControls: true,
  },
  {
    id: 'banner-1',
    label: 'Banner',
    value: 'banner',
    modelPath: '/Banner1.glb',
    requiredDimensions: { width: 1024, height: 768 },
    isActive: true,
    description: 'Banner display model',
    category: 'Banners',
    allowCameraControls: true,
  }
];

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      // Models management
      models: defaultModels,
      addModel: (model) => {
        set((state) => ({
          models: [...state.models, model]
        }));
      },
      updateModel: (id, updates) => {
        set((state) => ({
          models: state.models.map((model) =>
            model.id === id ? { ...model, ...updates } : model
          )
        }));
      },
      deleteModel: (id) => {
        set((state) => ({
          models: state.models.filter((model) => model.id !== id)
        }));
      },
      toggleModelActive: (id) => {
        set((state) => ({
          models: state.models.map((model) =>
            model.id === id ? { ...model, isActive: !model.isActive } : model
          )
        }));
      },
      reorderModels: (fromIndex, toIndex) => {
        set((state) => {
          const newModels = [...state.models];
          const [movedModel] = newModels.splice(fromIndex, 1);
          newModels.splice(toIndex, 0, movedModel);
          return { models: newModels };
        });
      },

      // Settings management
      settings: defaultSettings,
      updateSettings: (updates) => {
        set((state) => ({
          settings: { ...state.settings, ...updates }
        }));
      },

      // Admin authentication
      isAdminAuthenticated: false,
      login: (password) => {
        const { settings } = get();
        const isValid = password === settings.adminPassword;
        set({ isAdminAuthenticated: isValid });
        return isValid;
      },
      logout: () => {
        set({ isAdminAuthenticated: false });
      },

      // Admin panel state
      isAdminPanelOpen: false,
      openAdminPanel: () => {
        set({ isAdminPanelOpen: true });
      },
      closeAdminPanel: () => {
        set({ isAdminPanelOpen: false });
      },

      // Preview as user
      previewAsUser: false,
      setPreviewAsUser: (val) => set({ previewAsUser: val }),

      // Export/Import JSON
      exportJSON: () => {
        const { models, settings } = get();
        return JSON.stringify({ models, settings }, null, 2);
      },
      importJSON: (json) => {
        try {
          const data = JSON.parse(json);
          if (data.models && data.settings) {
            set({ models: data.models, settings: data.settings });
            return true;
          }
        } catch {
          // ignore
        }
        return false;
      },
    }),
    {
      name: 'admin-storage',
      partialize: (state) => ({
        models: state.models,
        settings: state.settings,
      }),
    }
  )
); 