import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface ModelData {
  id: string;
  name: string;
  value: string;
  modelPath: string;
  category?: string;
  isActive: boolean;
  requiredDimensions: {
    width: number;
    height: number;
  };
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AppSettings {
  adminPassword: string;
  sessionTimeout: number;
  allowUserCameraControls: boolean;
  maxFileSize: number;
  allowedFileTypes: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSession {
  id: string;
  userId: string;
  isAdmin: boolean;
  createdAt: Date;
  lastActivity: Date;
  expiresAt: Date;
}

// Models management
export const getModels = async (): Promise<ModelData[]> => {
  try {
    const modelsRef = collection(db, 'models');
    const q = query(modelsRef, where('isActive', '==', true), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as ModelData[];
  } catch (error) {
    console.error('Error getting models:', error);
    return [];
  }
};

export const addModel = async (model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const modelsRef = collection(db, 'models');
    const docRef = await addDoc(modelsRef, {
      ...model,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding model:', error);
    throw error;
  }
};

export const updateModel = async (id: string, updates: Partial<ModelData>): Promise<void> => {
  try {
    const modelRef = doc(db, 'models', id);
    await updateDoc(modelRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating model:', error);
    throw error;
  }
};

export const deleteModel = async (id: string): Promise<void> => {
  try {
    const modelRef = doc(db, 'models', id);
    await deleteDoc(modelRef);
  } catch (error) {
    console.error('Error deleting model:', error);
    throw error;
  }
};

export const toggleModelActive = async (id: string): Promise<void> => {
  try {
    const modelRef = doc(db, 'models', id);
    const modelDoc = await getDoc(modelRef);
    
    if (modelDoc.exists()) {
      const currentData = modelDoc.data();
      await updateDoc(modelRef, {
        isActive: !currentData.isActive,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    console.error('Error toggling model active:', error);
    throw error;
  }
};

// Settings management
export const getSettings = async (): Promise<AppSettings | null> => {
  try {
    const settingsRef = doc(db, 'settings', 'app');
    const settingsDoc = await getDoc(settingsRef);
    
    if (settingsDoc.exists()) {
      const data = settingsDoc.data();
      return {
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as AppSettings;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting settings:', error);
    return null;
  }
};

export const updateSettings = async (updates: Partial<AppSettings>): Promise<void> => {
  try {
    const settingsRef = doc(db, 'settings', 'app');
    await updateDoc(settingsRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating settings:', error);
    throw error;
  }
};

export const createDefaultSettings = async (): Promise<void> => {
  try {
    const settingsRef = doc(db, 'settings', 'app');
    const defaultSettings: AppSettings = {
      adminPassword: 'admin123',
      sessionTimeout: 3600000, // 1 hour
      allowUserCameraControls: false,
      maxFileSize: 10485760, // 10MB
      allowedFileTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    await setDoc(settingsRef, {
      ...defaultSettings,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error creating default settings:', error);
    throw error;
  }
};

// Session management
export const createSession = async (userId: string, isAdmin: boolean): Promise<string> => {
  try {
    const sessionsRef = collection(db, 'sessions');
    const sessionData: Omit<UserSession, 'id'> = {
      userId,
      isAdmin,
      createdAt: new Date(),
      lastActivity: new Date(),
      expiresAt: new Date(Date.now() + 3600000), // 1 hour
    };
    
    const docRef = await addDoc(sessionsRef, {
      ...sessionData,
      createdAt: serverTimestamp(),
      lastActivity: serverTimestamp(),
      expiresAt: serverTimestamp(),
    });
    
    return docRef.id;
  } catch (error) {
    console.error('Error creating session:', error);
    throw error;
  }
};

export const updateSessionActivity = async (sessionId: string): Promise<void> => {
  try {
    const sessionRef = doc(db, 'sessions', sessionId);
    await updateDoc(sessionRef, {
      lastActivity: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating session activity:', error);
    throw error;
  }
};

export const deleteSession = async (sessionId: string): Promise<void> => {
  try {
    const sessionRef = doc(db, 'sessions', sessionId);
    await deleteDoc(sessionRef);
  } catch (error) {
    console.error('Error deleting session:', error);
    throw error;
  }
};

export const getSession = async (sessionId: string): Promise<UserSession | null> => {
  try {
    const sessionRef = doc(db, 'sessions', sessionId);
    const sessionDoc = await getDoc(sessionRef);
    
    if (sessionDoc.exists()) {
      const data = sessionDoc.data();
      return {
        id: sessionDoc.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        lastActivity: data.lastActivity?.toDate() || new Date(),
        expiresAt: data.expiresAt?.toDate() || new Date(),
      } as UserSession;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
}; 