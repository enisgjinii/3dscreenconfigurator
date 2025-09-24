// Script to initialize Firebase with admin user
// Run this script to set up the initial admin user in Firestore

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, setDoc, doc } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCwSjxi9GIeTaD7ARsrj1ZoSPwB0O45ryg",
  authDomain: "fivsync-d4101.firebaseapp.com",
  projectId: "fivsync-d4101",
  storageBucket: "fivsync-d4101.firebasestorage.app",
  messagingSenderId: "787439701239",
  appId: "1:787439701239:web:6d73a67f8d0ad43e5497f2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Function to create initial admin user
async function createAdminUser() {
  try {
    // Create admin user document in Firestore
    const adminData = {
      email: 'admin@example.com',
      role: 'admin',
      createdAt: new Date().toISOString(),
      lastLogin: null,
      isActive: true
    };

    // Add admin user to 'users' collection
    const docRef = await addDoc(collection(db, 'users'), adminData);
    console.log('Admin user created with ID: ', docRef.id);

    // Create admin settings document
    const settingsData = {
      allowUserCameraControls: true,
      enableImageValidation: true,
      enableUndoRedo: true,
      maxFileSize: 10485760, // 10MB
      allowedFormats: ['image/jpeg', 'image/png', 'image/webp'],
      defaultLightingPreset: 'studio',
      defaultExportFormat: 'png',
      defaultExportQuality: 0.9,
      sessionTimeout: 3600000, // 1 hour
      showValidationChipsForUsers: true,
      updatedAt: new Date().toISOString(),
      // Admin profile defaults
      adminName: 'Administrator',
      adminEmail: 'admin@example.com',
      adminPhone: '',
      adminCompany: '3D Studio',
      firstTimeSetup: true,
    };

    // Set admin settings in 'settings' collection
    await setDoc(doc(db, 'settings', 'admin'), settingsData);
    console.log('Admin settings created');

    console.log('Firebase initialization completed successfully!');
  } catch (error) {
    console.error('Error initializing Firebase: ', error);
  }
}

// Run the initialization
createAdminUser();