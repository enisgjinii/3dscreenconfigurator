import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
  listAll,
  StorageReference,
} from 'firebase/storage';
import { storage } from '@/lib/firebase';

export interface UploadResult {
  url: string;
  path: string;
  filename: string;
  size: number;
  contentType: string;
}

// Upload file to Firebase Storage
export const uploadFile = async (
  file: File,
  path: string = 'uploads'
): Promise<UploadResult> => {
  try {
    const timestamp = Date.now();
    const filename = `${timestamp}_${file.name}`;
    const storageRef = ref(storage, `${path}/${filename}`);
    
    // Upload the file
    const snapshot = await uploadBytes(storageRef, file);
    
    // Get download URL
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    return {
      url: downloadURL,
      path: snapshot.ref.fullPath,
      filename: filename,
      size: file.size,
      contentType: file.type,
    };
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};

// Upload image with specific dimensions validation
export const uploadImage = async (
  file: File,
  userId: string,
  modelId?: string
): Promise<UploadResult> => {
  try {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      throw new Error('File must be an image');
    }
    
    // Create path based on user and model
    const path = modelId 
      ? `users/${userId}/models/${modelId}/images`
      : `users/${userId}/images`;
    
    return await uploadFile(file, path);
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};

// Upload PDF file
export const uploadPDF = async (
  file: File,
  userId: string,
  modelId?: string
): Promise<UploadResult> => {
  try {
    // Validate file type
    if (file.type !== 'application/pdf') {
      throw new Error('File must be a PDF');
    }
    
    // Create path based on user and model
    const path = modelId 
      ? `users/${userId}/models/${modelId}/pdfs`
      : `users/${userId}/pdfs`;
    
    return await uploadFile(file, path);
  } catch (error) {
    console.error('Error uploading PDF:', error);
    throw error;
  }
};

// Upload 3D model file
export const uploadModel = async (
  file: File,
  modelName: string
): Promise<UploadResult> => {
  try {
    // Validate file type (GLB, GLTF, etc.)
    const validTypes = ['model/gltf-binary', 'model/gltf+json', 'application/octet-stream'];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.glb') && !file.name.endsWith('.gltf')) {
      throw new Error('File must be a 3D model (GLB, GLTF)');
    }
    
    const path = `models/${modelName}`;
    return await uploadFile(file, path);
  } catch (error) {
    console.error('Error uploading model:', error);
    throw error;
  }
};

// Delete file from Firebase Storage
export const deleteFile = async (path: string): Promise<void> => {
  try {
    const fileRef = ref(storage, path);
    await deleteObject(fileRef);
  } catch (error) {
    console.error('Error deleting file:', error);
    throw error;
  }
};

// Get download URL for a file
export const getFileURL = async (path: string): Promise<string> => {
  try {
    const fileRef = ref(storage, path);
    return await getDownloadURL(fileRef);
  } catch (error) {
    console.error('Error getting file URL:', error);
    throw error;
  }
};

// List files in a directory
export const listFiles = async (path: string): Promise<string[]> => {
  try {
    const directoryRef = ref(storage, path);
    const result = await listAll(directoryRef);
    
    return result.items.map(item => item.fullPath);
  } catch (error) {
    console.error('Error listing files:', error);
    throw error;
  }
};

// Clean up old files (utility function)
export const cleanupOldFiles = async (
  path: string,
  maxAge: number = 24 * 60 * 60 * 1000 // 24 hours
): Promise<void> => {
  try {
    const files = await listFiles(path);
    const now = Date.now();
    
    for (const filePath of files) {
      // Extract timestamp from filename
      const filename = filePath.split('/').pop() || '';
      const timestamp = parseInt(filename.split('_')[0]);
      
      if (now - timestamp > maxAge) {
        await deleteFile(filePath);
      }
    }
  } catch (error) {
    console.error('Error cleaning up old files:', error);
    throw error;
  }
};

// Generate thumbnail for uploaded image
export const generateThumbnail = async (
  imageURL: string,
  width: number = 200,
  height: number = 200
): Promise<string> => {
  try {
    // This would typically involve a server-side function
    // For now, we'll return the original URL
    // In production, you'd want to use Firebase Functions to generate thumbnails
    return imageURL;
  } catch (error) {
    console.error('Error generating thumbnail:', error);
    throw error;
  }
}; 