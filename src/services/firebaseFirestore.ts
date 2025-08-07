import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
  onSnapshot,
  DocumentData,
  QuerySnapshot,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface ModelData {
  id: string;
  name: string;
  value: string;
  modelPath: string;
  modelData?: string; // Base64 encoded GLB data
  requiredDimensions: {
    width: number;
    height: number;
  };
  isActive: boolean;
  description?: string;
  category?: string;
  allowCameraControls: boolean;
  createdAt: any;
  updatedAt: any;
}

export interface AppSettings {
  id: string;
  maxFileSize: number;
  allowedFileTypes: string[];
  defaultImageDimensions: {
    width: number;
    height: number;
  };
  maintenanceMode: boolean;
  allowUserCameraControls: boolean; // New: Allow users to control camera
  createdAt: any;
  updatedAt: any;
}

export interface UserSession {
  id: string;
  userId: string;
  userType: 'user' | 'admin';
  startTime: any;
  lastActivity: any;
  isActive: boolean;
}

// Convert file to base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:application/octet-stream;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};

// Split base64 string into chunks
const splitBase64IntoChunks = (base64: string, chunkSize: number = 800000): string[] => {
  const chunks: string[] = [];
  for (let i = 0; i < base64.length; i += chunkSize) {
    chunks.push(base64.slice(i, i + chunkSize));
  }
  return chunks;
};

// Store GLB file as base64 in Firestore with chunking for large files
export const storeGLBFile = async (
  file: File,
  modelName: string
): Promise<{ url: string; path: string; filename: string; size: number; contentType: string }> => {
  try {
    // Validate file type
    if (!file.name.toLowerCase().endsWith('.glb') && !file.name.toLowerCase().endsWith('.gltf')) {
      throw new Error('File must be a 3D model (GLB, GLTF)');
    }

    // Convert file to base64
    const base64Data = await fileToBase64(file);
    
    // Check if we need to chunk the data
    const needsChunking = base64Data.length > 800000; // ~800KB per chunk
    
    if (needsChunking) {
      console.log(`File is large (${(base64Data.length / 1024).toFixed(1)}KB), using chunked storage`);
      
      // Split into chunks
      const chunks = splitBase64IntoChunks(base64Data);
      console.log(`Split into ${chunks.length} chunks`);
      
      // Create a metadata document
      const modelsCollection = collection(db, 'uploadedModels');
      const metadataRef = await addDoc(modelsCollection, {
        name: modelName,
        filename: file.name,
        contentType: file.type,
        size: file.size,
        isChunked: true,
        totalChunks: chunks.length,
        uploadedAt: serverTimestamp(),
      });
      
      // Store each chunk in a subcollection
      const chunksCollection = collection(db, 'uploadedModels', metadataRef.id, 'chunks');
      const chunkPromises = chunks.map((chunk, index) => 
        addDoc(chunksCollection, {
          chunkIndex: index,
          data: chunk,
          uploadedAt: serverTimestamp(),
        })
      );
      
      await Promise.all(chunkPromises);
      
      // Return a Firestore-based URL
      const firestoreUrl = `firestore://${metadataRef.id}`;
      
      return {
        url: firestoreUrl,
        path: `uploadedModels/${metadataRef.id}`,
        filename: file.name,
        size: file.size,
        contentType: file.type,
      };
    } else {
      // Small file - store directly
      console.log(`File is small (${(base64Data.length / 1024).toFixed(1)}KB), storing directly`);
      
      const modelsCollection = collection(db, 'uploadedModels');
      const docRef = await addDoc(modelsCollection, {
        name: modelName,
        filename: file.name,
        contentType: file.type,
        size: file.size,
        data: base64Data,
        isChunked: false,
        uploadedAt: serverTimestamp(),
      });

      // Return a Firestore-based URL
      const firestoreUrl = `firestore://${docRef.id}`;
      
      return {
        url: firestoreUrl,
        path: `uploadedModels/${docRef.id}`,
        filename: file.name,
        size: file.size,
        contentType: file.type,
      };
    }
  } catch (error) {
    console.error('Error storing GLB file in Firestore:', error);
    throw error;
  }
};

// Check if a GLB file exists in Firestore
export const checkGLBFileExists = async (docId: string): Promise<boolean> => {
  try {
    const docRef = doc(db, 'uploadedModels', docId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists();
  } catch (error) {
    console.error('Error checking if GLB file exists:', error);
    return false;
  }
};

// Get GLB file data from Firestore (handles both chunked and non-chunked)
export const getGLBFileData = async (docId: string): Promise<string | null> => {
  try {
    console.log('Attempting to get GLB file data for docId:', docId);
    
    const docRef = doc(db, 'uploadedModels', docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      console.log('Document exists, data keys:', Object.keys(data));
      
      if (data.isChunked) {
        // Reconstruct from chunks
        console.log(`Reconstructing chunked file with ${data.totalChunks} chunks`);
        
        const chunksCollection = collection(db, 'uploadedModels', docId, 'chunks');
        const chunksQuery = query(chunksCollection, orderBy('chunkIndex'));
        const chunksSnapshot = await getDocs(chunksQuery);
        
        console.log(`Found ${chunksSnapshot.docs.length} chunks`);
        
        const chunks: string[] = [];
        chunksSnapshot.forEach(chunkDoc => {
          const chunkData = chunkDoc.data();
          chunks[chunkData.chunkIndex] = chunkData.data;
        });
        
        // Combine all chunks
        const fullBase64 = chunks.join('');
        console.log('Successfully reconstructed chunked file, length:', fullBase64.length);
        return fullBase64;
      } else {
        // Direct storage
        console.log('Using direct storage, data length:', data.data?.length || 0);
        return data.data;
      }
    } else {
      console.error('Document does not exist for docId:', docId);
      return null;
    }
  } catch (error) {
    console.error('Error getting GLB file data for docId:', docId, error);
    
    // Check if it's a permission error
    if (error instanceof Error) {
      if (error.message.includes('permission') || error.message.includes('permission-denied')) {
        console.error('Permission denied accessing Firestore. Check security rules.');
      } else if (error.message.includes('network') || error.message.includes('fetch')) {
        console.error('Network error accessing Firestore. Check internet connection.');
      }
    }
    
    throw error;
  }
};

// Delete GLB file from Firestore (handles both chunked and non-chunked)
export const deleteGLBFile = async (docId: string): Promise<void> => {
  try {
    const docRef = doc(db, 'uploadedModels', docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      
      if (data.isChunked) {
        // Delete all chunks first
        const chunksCollection = collection(db, 'uploadedModels', docId, 'chunks');
        const chunksQuery = query(chunksCollection);
        const chunksSnapshot = await getDocs(chunksQuery);
        
        const deletePromises = chunksSnapshot.docs.map(chunkDoc => 
          deleteDoc(doc(db, 'uploadedModels', docId, 'chunks', chunkDoc.id))
        );
        
        await Promise.all(deletePromises);
      }
      
      // Delete the main document
      await deleteDoc(docRef);
    }
  } catch (error) {
    console.error('Error deleting GLB file from Firestore:', error);
    throw error;
  }
};

// List uploaded GLB files from Firestore
export const listGLBFiles = async (): Promise<Array<{ id: string; name: string; filename: string; size: number; uploadedAt: any; isChunked: boolean }>> => {
  try {
    const modelsCollection = collection(db, 'uploadedModels');
    const q = query(modelsCollection, orderBy('uploadedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      name: doc.data().name,
      filename: doc.data().filename,
      size: doc.data().size,
      uploadedAt: doc.data().uploadedAt,
      isChunked: doc.data().isChunked || false,
    }));
  } catch (error) {
    console.error('Error listing GLB files from Firestore:', error);
    throw error;
  }
};

// Get models from Firestore
export const getModels = async (): Promise<ModelData[]> => {
  try {
    const modelsCollection = collection(db, 'models');
    const q = query(modelsCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as ModelData[];
  } catch (error) {
    console.error('Error getting models:', error);
    throw error;
  }
};

// Add model to Firestore
export const addModel = async (model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const modelsCollection = collection(db, 'models');
    const docRef = await addDoc(modelsCollection, {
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

// Update model in Firestore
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

// Delete model from Firestore
export const deleteModel = async (id: string): Promise<void> => {
  try {
    const modelRef = doc(db, 'models', id);
    await deleteDoc(modelRef);
  } catch (error) {
    console.error('Error deleting model:', error);
    throw error;
  }
};

// Toggle model active status
export const toggleModelActive = async (id: string): Promise<void> => {
  try {
    const modelRef = doc(db, 'models', id);
    const modelSnap = await getDoc(modelRef);
    
    if (modelSnap.exists()) {
      const currentStatus = modelSnap.data().isActive;
      await updateDoc(modelRef, {
        isActive: !currentStatus,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    console.error('Error toggling model active status:', error);
    throw error;
  }
};

// Get app settings from Firestore
export const getSettings = async (): Promise<AppSettings | null> => {
  try {
    const settingsCollection = collection(db, 'settings');
    const q = query(settingsCollection, limit(1));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data(),
      } as AppSettings;
    }
    return null;
  } catch (error) {
    console.error('Error getting settings:', error);
    throw error;
  }
};

// Update app settings in Firestore
export const updateSettings = async (updates: Partial<AppSettings>): Promise<void> => {
  try {
    const settings = await getSettings();
    
    if (settings) {
      const settingsRef = doc(db, 'settings', settings.id);
      await updateDoc(settingsRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
    } else {
      // Create default settings if none exist
      await createDefaultSettings();
    }
  } catch (error) {
    console.error('Error updating settings:', error);
    throw error;
  }
};

// Create default settings
export const createDefaultSettings = async (): Promise<void> => {
  try {
    const settingsCollection = collection(db, 'settings');
    await addDoc(settingsCollection, {
      maxFileSize: 10 * 1024 * 1024, // 10MB
      allowedFileTypes: ['image/jpeg', 'image/png', 'image/webp'],
      defaultImageDimensions: {
        width: 1920,
        height: 1080,
      },
      maintenanceMode: false,
      allowUserCameraControls: true, // Default to true
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error creating default settings:', error);
    throw error;
  }
};

// Create user session
export const createSession = async (userId: string, userType: 'user' | 'admin'): Promise<string> => {
  try {
    const sessionsCollection = collection(db, 'sessions');
    const docRef = await addDoc(sessionsCollection, {
      userId,
      userType,
      startTime: serverTimestamp(),
      lastActivity: serverTimestamp(),
      isActive: true,
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating session:', error);
    throw error;
  }
};

// Update session activity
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

// Delete session
export const deleteSession = async (sessionId: string): Promise<void> => {
  try {
    const sessionRef = doc(db, 'sessions', sessionId);
    await deleteDoc(sessionRef);
  } catch (error) {
    console.error('Error deleting session:', error);
    throw error;
  }
};

// Get session
export const getSession = async (sessionId: string): Promise<UserSession | null> => {
  try {
    const sessionRef = doc(db, 'sessions', sessionId);
    const docSnap = await getDoc(sessionRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as UserSession;
    }
    return null;
  } catch (error) {
    console.error('Error getting session:', error);
    throw error;
  }
}; 