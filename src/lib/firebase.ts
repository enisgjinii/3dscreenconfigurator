// Import the functions you need from the SDKs you need
import { initializeApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

// Prefer env-based configuration with sane fallbacks
const envConfig = {
  apiKey: (import.meta as any)?.env?.VITE_FIREBASE_API_KEY,
  authDomain: (import.meta as any)?.env?.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: (import.meta as any)?.env?.VITE_FIREBASE_PROJECT_ID,
  storageBucket: (import.meta as any)?.env?.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: (import.meta as any)?.env?.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: (import.meta as any)?.env?.VITE_FIREBASE_APP_ID,
};

// Fallbacks for local development
const fallbackProjectId = "stephenfreem367";
const fallbackStorageBucket = `${fallbackProjectId}.appspot.com`;

const firebaseConfig = {
  apiKey: envConfig.apiKey || "AIzaSyAk29wx85zKZ-KABO8phaJHjYnWwVqf3j0",
  authDomain: envConfig.authDomain || "stephenfreem367.firebaseapp.com",
  projectId: envConfig.projectId || fallbackProjectId,
  storageBucket: envConfig.storageBucket || fallbackStorageBucket,
  messagingSenderId: envConfig.messagingSenderId || "57739551751",
  appId: envConfig.appId || "1:57739551751:web:6b55c0ea9e5c29f96236a2",
};

// Validate Firebase config
const validateFirebaseConfig = (config: any) => {
  const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
  const missingFields = requiredFields.filter(field => !config[field]);
  
  if (missingFields.length > 0) {
    throw new Error(`Missing Firebase configuration fields: ${missingFields.join(', ')}`);
  }
  
  return true;
};

// Initialize Firebase with error handling
let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let storage: FirebaseStorage;

try {
  console.log('Validating Firebase configuration...');
  validateFirebaseConfig(firebaseConfig);
  
  console.log('Initializing Firebase app...');
  app = initializeApp(firebaseConfig);
  
  console.log('Initializing Firebase services...');
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  
  console.log('Firebase initialization successful');
} catch (error) {
  console.error('Firebase initialization failed:', error);
  throw new Error(`Firebase initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
}

// Export Firebase services
export { auth, db, storage };
export default app; 