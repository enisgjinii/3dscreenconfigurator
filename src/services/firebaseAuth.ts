import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail,
  User as FirebaseUser,
  UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export interface UserData {
  uid: string;
  email: string;
  displayName?: string;
  role: 'user' | 'admin';
  createdAt: Date;
  lastLogin: Date;
  preferences: {
    theme: 'light' | 'dark';
    defaultModel?: string;
  };
}

export interface AdminData {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin';
  createdAt: Date;
  lastLogin: Date;
  permissions: {
    canManageModels: boolean;
    canManageUsers: boolean;
    canManageSettings: boolean;
  };
}

// User authentication
export const signInUser = async (email: string, password: string, remember: boolean = true): Promise<UserData> => {
  try {
    // Set persistence based on remember flag
    await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
    const userCredential: UserCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (userDoc.exists()) {
      const userData = userDoc.data() as UserData;
      
      // Update last login
      await updateDoc(doc(db, 'users', user.uid), {
        lastLogin: new Date(),
      });
      
      return {
        ...userData,
        lastLogin: new Date(),
      };
    } else {
      // Create new user document
      const newUserData: UserData = {
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || undefined,
        role: 'user',
        createdAt: new Date(),
        lastLogin: new Date(),
        preferences: {
          theme: 'light',
        },
      };
      
      await setDoc(doc(db, 'users', user.uid), newUserData);
      return newUserData;
    }
  } catch (error) {
    console.error('Error signing in user:', error);
    throw error;
  }
};

// Admin authentication
export const signInAdmin = async (email: string, password: string, remember: boolean = true): Promise<AdminData> => {
  try {
    await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
    const userCredential: UserCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Get admin data from Firestore
    const adminDoc = await getDoc(doc(db, 'admins', user.uid));
    
    if (adminDoc.exists()) {
      const adminData = adminDoc.data() as AdminData;
      
      // Update last login
      await updateDoc(doc(db, 'admins', user.uid), {
        lastLogin: new Date(),
      });
      
      return {
        ...adminData,
        lastLogin: new Date(),
      };
    } else {
      throw new Error('User is not an admin');
    }
  } catch (error) {
    console.error('Error signing in admin:', error);
    throw error;
  }
};

// User registration
export const registerUser = async (
  email: string, 
  password: string, 
  displayName?: string
): Promise<UserData> => {
  try {
    const userCredential: UserCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    const userData: UserData = {
      uid: user.uid,
      email: user.email || '',
      displayName: displayName || user.displayName || undefined,
      role: 'user',
      createdAt: new Date(),
      lastLogin: new Date(),
      preferences: {
        theme: 'light',
      },
    };
    
    await setDoc(doc(db, 'users', user.uid), userData);
    return userData;
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
};

// Sign out
export const signOutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

// Auth state listener
export const onAuthStateChange = (callback: (user: FirebaseUser | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Password reset
export const requestPasswordReset = async (email: string): Promise<void> => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw error;
  }
};

// Get current user data
export const getCurrentUserData = async (uid: string): Promise<UserData | AdminData | null> => {
  try {
    // Check if user is admin first
    const adminDoc = await getDoc(doc(db, 'admins', uid));
    if (adminDoc.exists()) {
      return adminDoc.data() as AdminData;
    }
    
    // Check if user is regular user
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return userDoc.data() as UserData;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting current user data:', error);
    return null;
  }
}; 