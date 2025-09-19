// Browser-compatible database implementation using JSON files
// Data is loaded from admin-data.json and can be exported/imported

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
  // Admin profile information
  adminName: string;
  adminEmail: string;
  adminPhone: string;
  adminCompany: string;
  firstTimeSetup: boolean;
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
  private initialized: boolean = false;

  constructor() {
    this.data = this.getDefaultDatabase(); // Start with defaults
    this.loadFromFile(); // Then try to load from file
  }

  private async loadFromFile(): Promise<void> {
    try {
      console.log('Loading admin data from admin-data.json...');
      // Use base URL for assets when configured
      const baseUrl = import.meta.env.BASE_URL || '/';
      const dataUrl = `${baseUrl.replace(/\/$/, '')}/admin-data.json`;
      const response = await fetch(dataUrl);
      if (!response.ok) {
        console.warn('Could not load admin-data.json, using defaults');
        this.initialized = true;
        return;
      }

      const fileData = await response.json();

      // Validate the loaded data structure
      if (this.validateDatabaseSchema(fileData)) {
        this.data = {
          ...fileData,
          // Update metadata
          metadata: {
            ...fileData.metadata,
            lastUpdated: new Date().toISOString(),
          }
        };
        console.log('Admin data loaded successfully from file');
      } else {
        console.warn('Invalid admin-data.json structure, using defaults');
      }
    } catch (error) {
      console.error('Error loading admin data from file:', error);
      console.log('Using default data instead');
    } finally {
      this.initialized = true;
    }
  }

  private getDefaultDatabase(): DatabaseSchema {
    const now = new Date().toISOString();
    return {
             models: [
                 {
           id: 'table-1',
           name: 'Table',
           value: 'table',
           modelPath: '/3d/models/Table.glb',
           requiredDimensions: { width: 5212, height: 2333 },
           category: 'Furniture',
           description: 'Standard table model',
           visibleToUsers: true,
           allowCameraControls: true,
           createdAt: now,
           updatedAt: now,
         },

         {
           id: 'banner-4x3-1',
           name: '4x3 Banner',
           value: 'banner-4x3',
           modelPath: '/3d/models/4 x 3 Banner.glb',
           requiredDimensions: { width: 11923, height: 6569 },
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
           modelPath: '/3d/models/Pop-up Banner.glb',
           requiredDimensions: { width: 5020, height: 11531 },
           category: 'Banner',
           description: 'Pop-up banner display model',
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
        adminPassword: '123456',
        sessionTimeout: 3600000, // 1 hour
        showValidationChipsForUsers: true,
        updatedAt: now,
        // Admin profile defaults
        adminName: '',
        adminEmail: '',
        adminPhone: '',
        adminCompany: '',
        firstTimeSetup: true,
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
    // Update metadata timestamp
    this.data.metadata.lastUpdated = new Date().toISOString();
    // Note: Changes are stored in memory. Use exportToFile() to save to disk.
    console.log('Database updated in memory. Use Export Database to save changes.');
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

  // Export database to JSON file (primary way to save changes)
  exportToFile(): void {
    try {
      const dataStr = JSON.stringify(this.data, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'admin-data.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      console.log('Database exported to admin-data.json');
      console.log('Replace public/admin-data.json with this file to persist changes');
    } catch (error) {
      console.error('Error exporting database:', error);
      throw error;
    }
  }

  // Import database from JSON file
  importFromFile(file: File): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const importedData = JSON.parse(content) as DatabaseSchema;
          
          // Validate the imported data structure
          if (!this.validateDatabaseSchema(importedData)) {
            throw new Error('Invalid database schema');
          }
          
          // Update the database
          this.data = importedData;
          this.saveDatabase();
          
          console.log('Database imported from file successfully');
          resolve(true);
        } catch (error) {
          console.error('Error importing database:', error);
          reject(error);
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsText(file);
    });
  }

  // Validate imported database schema
  private validateDatabaseSchema(data: any): data is DatabaseSchema {
    return (
      data &&
      Array.isArray(data.models) &&
      typeof data.settings === 'object' &&
      Array.isArray(data.users) &&
      Array.isArray(data.sessions) &&
      typeof data.metadata === 'object' &&
      typeof data.metadata.version === 'string' &&
      typeof data.metadata.lastUpdated === 'string' &&
      typeof data.metadata.createdAt === 'string'
    );
  }

  // Get current database state as JSON string
  getDatabaseAsJSON(): string {
    return JSON.stringify(this.data, null, 2);
  }

  // Load database from JSON string
  loadFromJSON(jsonString: string): boolean {
    try {
      const importedData = JSON.parse(jsonString) as DatabaseSchema;
      
      if (!this.validateDatabaseSchema(importedData)) {
        throw new Error('Invalid database schema');
      }
      
      this.data = importedData;
      this.saveDatabase();
      
      console.log('Database loaded from JSON successfully');
      return true;
    } catch (error) {
      console.error('Error loading database from JSON:', error);
      return false;
    }
  }

  // Reset database to defaults (useful for clearing corrupted data)
  resetToDefaults(): void {
    try {
      // Reload with defaults
      this.data = this.getDefaultDatabase();
      this.saveDatabase();

      console.log('Database reset to defaults successfully');
    } catch (error) {
      console.error('Error resetting database:', error);
      throw error;
    }
  }

  // Check if database is initialized (file loaded)
  isInitialized(): boolean {
    return this.initialized;
  }

  // Wait for database initialization
  async waitForInitialization(): Promise<void> {
    if (this.initialized) return;

    // Wait up to 5 seconds for initialization
    let attempts = 0;
    while (!this.initialized && attempts < 50) {
      await new Promise(resolve => setTimeout(resolve, 100));
      attempts++;
    }

    if (!this.initialized) {
      console.warn('Database initialization timeout, proceeding with defaults');
    }
  }

  // Force reload database from file or defaults
  async forceReload(): Promise<void> {
    try {
      await this.loadFromFile();
      console.log('Database force reloaded successfully');
    } catch (error) {
      console.error('Error force reloading database:', error);
      // If loading fails, reset to defaults
      this.resetToDefaults();
    }
  }
}

// Singleton instance
export const database = new BrowserDatabase();

// Helper functions for client-side usage (file-based system)
// Note: Data is now stored in memory and can be exported/imported via JSON files
export const clientDatabase = {
  getModels: (): ModelData[] => {
    return database.getModels();
  },

  getSettings: (): AppSettings => {
    return database.getSettings();
  },

  // Note: Direct save methods removed. Use main database methods instead:
  // - database.addModel(), database.updateModel(), database.deleteModel()
  // - database.updateSettings()
  // Then use database.exportToFile() to save changes to disk
};