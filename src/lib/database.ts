// Browser-compatible database implementation using localStorage
// Removed Node.js fs imports for browser compatibility

// Database interface
export interface DatabaseSchema {
  models: ModelData[];
  settings: AppSettings;
  users: UserData[];
  sessions: SessionData[];
  metadata: {
    version: string;
    lastUpdated: string;
    createdAt: string;
  };
}

export interface ModelData {
  id: string;
  name: string;
  value: string;
  modelPath: string;
  requiredDimensions: {
    width: number;
    height: number;
  };
  category?: string;
  description?: string;
  visibleToUsers: boolean;
  allowCameraControls: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  allowUserCameraControls: boolean;
  enableImageValidation: boolean;
  enableUndoRedo: boolean;
  maxFileSize: number;
  allowedFormats: string[];
  defaultLightingPreset: string;
  defaultExportFormat: string;
  defaultExportQuality: number;
  adminPassword: string;
  sessionTimeout: number;
  showValidationChipsForUsers: boolean;
  updatedAt: string;
}

export interface UserData {
  id: string;
  sessionId: string;
  lastActivity: string;
  preferences: {
    theme: 'light' | 'dark';
    defaultModel?: string;
    defaultSettings?: any;
  };
}

export interface SessionData {
  id: string;
  userId?: string;
  isAdmin: boolean;
  createdAt: string;
  lastActivity: string;
  expiresAt: string;
}

class BrowserDatabase {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadDatabase();
  }

  private loadDatabase(): DatabaseSchema {
    try {
      const storedData = localStorage.getItem('app_database');
      if (storedData) {
        return JSON.parse(storedData);
      }
    } catch (error) {
      console.error('Error loading database from localStorage:', error);
    }
    return this.getDefaultDatabase();
  }

  private getDefaultDatabase(): DatabaseSchema {
    const now = new Date().toISOString();
    return {
             models: [
         {
           id: 'screen-1',
           name: 'Screen Display',
           value: 'screen',
           modelPath: '/models/Screen.glb',
           requiredDimensions: { width: 1920, height: 1080 },
           category: 'Display',
           description: 'High-resolution screen display model',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
         {
           id: 'table-stand-1',
           name: 'Table Stand',
           value: 'table-stand',
           modelPath: '/models/Table-stand.glb',
           requiredDimensions: { width: 1200, height: 1200 },
           category: 'Stand',
           description: 'Elegant table stand for presentations',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
         {
           id: 'table-1',
           name: 'Table',
           value: 'table',
           modelPath: '/models/Table.glb',
           requiredDimensions: { width: 1200, height: 1200 },
           category: 'Furniture',
           description: 'Standard table model',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
         {
           id: 'banner1-1',
           name: 'Banner 1',
           value: 'banner1',
           modelPath: '/models/Banner1.glb',
           requiredDimensions: { width: 1920, height: 1080 },
           category: 'Banner',
           description: 'Banner display model',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
         {
           id: 'banner-4x3-1',
           name: '4x3 Banner',
           value: 'banner-4x3',
           modelPath: '/models/4 x 3 Banner.glb',
           requiredDimensions: { width: 1920, height: 1080 },
           category: 'Banner',
           description: '4:3 aspect ratio banner model',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
         {
           id: 'popup-banner-1',
           name: 'Pop-up Banner',
           value: 'popup-banner',
           modelPath: '/models/Pop-up Banner.glb',
           requiredDimensions: { width: 1920, height: 1080 },
           category: 'Banner',
           description: 'Pop-up banner display model',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
         {
           id: 'main-panel-feet-1',
           name: 'Main Panel - Feet Version',
           value: 'main-panel-feet',
           modelPath: '/models/Main Panel- Feet Version 2.glb',
           requiredDimensions: { width: 1920, height: 1080 },
           category: 'Panel',
           description: 'Main panel with feet support',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
         {
           id: 'main-panel-1',
           name: 'Main Panel',
           value: 'main-panel',
           modelPath: '/models/Main Panel- Version 2.glb',
           requiredDimensions: { width: 1920, height: 1080 },
           category: 'Panel',
           description: 'Main panel display',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },
       ],
      settings: {
        allowUserCameraControls: true,
        enableImageValidation: true,
        enableUndoRedo: true,
        maxFileSize: 10485760, // 10MB
        allowedFormats: ['image/jpeg', 'image/png', 'image/webp'],
        defaultLightingPreset: 'studio',
        defaultExportFormat: 'png',
        defaultExportQuality: 0.9,
        adminPassword: 'admin123',
        sessionTimeout: 3600000, // 1 hour
        showValidationChipsForUsers: true,
        updatedAt: now,
      },
      users: [],
      sessions: [],
      metadata: {
        version: '1.0.0',
        lastUpdated: now,
        createdAt: now,
      },
    };
  }

  private saveDatabase(): void {
    try {
      this.data.metadata.lastUpdated = new Date().toISOString();
      localStorage.setItem('app_database', JSON.stringify(this.data));
    } catch (error) {
      console.error('Error saving database to localStorage:', error);
    }
  }

  // Models CRUD
  getModels(): ModelData[] {
    return this.data.models;
  }

  // getActiveModels removed

  getModelById(id: string): ModelData | undefined {
    return this.data.models.find(model => model.id === id);
  }

  addModel(model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'>): ModelData {
    const now = new Date().toISOString();
    const newModel: ModelData = {
      ...model,
      visibleToUsers: (model as any).visibleToUsers ?? true,
      id: `model-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: now,
      updatedAt: now,
    };
    this.data.models.push(newModel);
    this.saveDatabase();
    return newModel;
  }

  updateModel(id: string, updates: Partial<ModelData>): ModelData | null {
    const modelIndex = this.data.models.findIndex(model => model.id === id);
    if (modelIndex === -1) return null;

    this.data.models[modelIndex] = {
      ...this.data.models[modelIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.saveDatabase();
    return this.data.models[modelIndex];
  }

  deleteModel(id: string): boolean {
    const modelIndex = this.data.models.findIndex(model => model.id === id);
    if (modelIndex === -1) return false;

    this.data.models.splice(modelIndex, 1);
    this.saveDatabase();
    return true;
  }

  // Settings
  getSettings(): AppSettings {
    return this.data.settings;
  }

  updateSettings(updates: Partial<AppSettings>): AppSettings {
    this.data.settings = {
      ...this.data.settings,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.saveDatabase();
    return this.data.settings;
  }

  // Users
  createUser(preferences: UserData['preferences']): UserData {
    const now = new Date().toISOString();
    const user: UserData = {
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      sessionId: '',
      lastActivity: now,
      preferences,
    };
    this.data.users.push(user);
    this.saveDatabase();
    return user;
  }

  updateUser(id: string, updates: Partial<UserData>): UserData | null {
    const userIndex = this.data.users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;

    this.data.users[userIndex] = {
      ...this.data.users[userIndex],
      ...updates,
      lastActivity: new Date().toISOString(),
    };
    this.saveDatabase();
    return this.data.users[userIndex];
  }

  // Sessions
  createSession(userId?: string, isAdmin: boolean = false): SessionData {
    const now = new Date().toISOString();
    const expiresAt = new Date(Date.now() + this.data.settings.sessionTimeout).toISOString();
    
    const session: SessionData = {
      id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      isAdmin,
      createdAt: now,
      lastActivity: now,
      expiresAt,
    };
    
    this.data.sessions.push(session);
    this.saveDatabase();
    return session;
  }

  validateSession(sessionId: string): SessionData | null {
    const session = this.data.sessions.find(s => s.id === sessionId);
    if (!session) return null;

    const now = new Date();
    if (new Date(session.expiresAt) < now) {
      this.deleteSession(sessionId);
      return null;
    }

    // Update last activity
    session.lastActivity = now.toISOString();
    this.saveDatabase();
    return session;
  }

  deleteSession(sessionId: string): boolean {
    const sessionIndex = this.data.sessions.findIndex(s => s.id === sessionId);
    if (sessionIndex === -1) return false;

    this.data.sessions.splice(sessionIndex, 1);
    this.saveDatabase();
    return true;
  }

  // Cleanup expired sessions
  cleanupExpiredSessions(): void {
    const now = new Date();
    const validSessions = this.data.sessions.filter(
      session => new Date(session.expiresAt) >= now
    );
    
    if (validSessions.length !== this.data.sessions.length) {
      this.data.sessions = validSessions;
      this.saveDatabase();
    }
  }

  saveModels(models: ModelData[]): void {
    console.log('Saving models to database:', models.map(m => ({ id: m.id, name: m.name, visibleToUsers: m.visibleToUsers })));
    this.data.models = models;
    this.saveDatabase();
    console.log('Models saved successfully. Visible count:', models.filter(m => m.visibleToUsers).length);
  }
}

// Singleton instance
export const database = new BrowserDatabase();

// Helper functions for client-side usage (localStorage-based)
export const clientDatabase = {
  getModels: (): ModelData[] => {
    return database.getModels();
  },

  saveModels: (models: ModelData[]): void => {
    try {
      localStorage.setItem('app_models', JSON.stringify(models));
    } catch (error) {
      console.error('Error saving models to localStorage:', error);
    }
  },

  getSettings: (): AppSettings => {
    return database.getSettings();
  },

  saveSettings: (settings: AppSettings): void => {
    try {
      localStorage.setItem('app_settings', JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings to localStorage:', error);
    }
  },

  getCurrentUser: (): UserData | null => {
    try {
      const data = localStorage.getItem('current_user');
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveCurrentUser: (user: UserData): void => {
    try {
      localStorage.setItem('current_user', JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user to localStorage:', error);
    }
  },

  getCurrentSession: (): SessionData | null => {
    try {
      const data = localStorage.getItem('current_session');
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveCurrentSession: (session: SessionData): void => {
    try {
      localStorage.setItem('current_session', JSON.stringify(session));
    } catch (error) {
      console.error('Error saving session to localStorage:', error);
    }
  },

  clearSession: (): void => {
    try {
      localStorage.removeItem('current_session');
      localStorage.removeItem('current_user');
    } catch (error) {
      console.error('Error clearing session:', error);
    }
  },
};