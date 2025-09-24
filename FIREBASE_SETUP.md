# Firebase Authentication Setup Guide

This guide explains how to set up Firebase authentication for the 3D Screen Configurator application.

## Prerequisites

1. A Google account
2. Access to the Firebase Console (https://console.firebase.google.com)
3. Basic understanding of Firebase services

## Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project" or "Add project"
3. Enter a project name (e.g., "3D Screen Configurator")
4. Accept the terms and conditions
5. Click "Create project"

## Step 2: Register Your Web App

1. In the Firebase Console, click the "Web" icon to register your app
2. Enter an app nickname (e.g., "3D Configurator Web")
3. Check "Also set up Firebase Hosting" if you plan to host your app on Firebase
4. Click "Register app"
5. Copy the Firebase configuration object (firebaseConfig)

## Step 3: Update Firebase Configuration

1. Open `src/lib/firebase.ts` in your project
2. Replace the existing `firebaseConfig` object with the one from your Firebase Console:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 4: Enable Authentication

1. In the Firebase Console, click "Authentication" in the left sidebar
2. Click "Get started"
3. Click the "Sign-in method" tab
4. Enable "Email/Password" sign-in provider
5. Click "Save"

## Step 5: Set Up Firestore Database

1. In the Firebase Console, click "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" for development (you can change rules later)
4. Click "Next"
5. Choose a location for your database
6. Click "Enable"

## Step 6: Configure Security Rules

1. In the Firebase Console, go to "Firestore Database"
2. Click the "Rules" tab
3. Replace the default rules with the following:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow admins to read and write settings
    match /settings/admin {
      allow read, write: if request.auth != null && 
        request.auth.token.admin == true;
    }
    
    // Allow admins to manage all users
    match /users/{userId} {
      allow create, read, update, delete: if request.auth != null && 
        request.auth.token.admin == true;
    }
    
    // Public rules for models (read-only for all users)
    match /models/{modelId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null && 
        request.auth.token.admin == true;
    }
  }
}
```

4. Click "Publish"

## Step 7: Create an Admin User

1. In the Firebase Console, go to "Authentication"
2. Click the "Users" tab
3. Click "Add user"
4. Enter an email address and password for your admin user
5. Click "Add user"

## Step 8: Initialize Firebase Data (Optional)

1. Run the initialization script to set up default data:
   ```bash
   npm run init-firebase
   ```

## Testing the Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to the admin login page:
   ```
   http://localhost:5173/admin
   ```

3. Enter the admin email and password you created
4. You should be able to access the admin dashboard

## Troubleshooting

### Common Issues

1. **PERMISSION_DENIED errors**: Check your Firestore security rules
2. **API_KEY errors**: Verify your Firebase configuration is correct
3. **Authentication failed**: Ensure the user exists and the password is correct

### Debugging Tips

1. Check the browser console for detailed error messages
2. Verify the Firebase configuration in `src/lib/firebase.ts`
3. Ensure you're using the correct project credentials
4. Check that the Firebase services are enabled in the console

## Production Considerations

1. **Security Rules**: Update the Firestore rules for production use
2. **Environment Variables**: Store sensitive configuration in environment variables
3. **Error Handling**: Implement proper error handling for authentication failures
4. **User Management**: Set up proper user roles and permissions
5. **Monitoring**: Enable Firebase monitoring and logging

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Cloud Firestore](https://firebase.google.com/docs/firestore)