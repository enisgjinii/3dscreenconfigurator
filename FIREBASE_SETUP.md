# Firebase Setup Guide

## Current Issues
Your app is experiencing Firebase permission errors and CORS issues with file uploads. This is because the Firestore security rules are too restrictive and Firebase Storage needs CORS configuration.

## How to Fix

### 1. Update Firestore Security Rules

1. Go to [Firebase Console](https://console.firebase.google.com/project/stephenfreem367/firestore/rules)
2. Navigate to **Firestore Database** → **Rules**
3. Replace the current rules with this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

4. Click **Publish**

### 2. Configure Firebase Storage CORS

**Option A: Using Firebase CLI (Recommended)**

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Create a CORS configuration file named `cors.json`:
   ```json
   [
     {
       "origin": ["*"],
       "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
       "maxAgeSeconds": 3600
     }
   ]
   ```

4. Set CORS for your storage bucket:
   ```bash
   gsutil cors set cors.json gs://stephenfreem367.firebasestorage.app
   ```

**Option B: Using Google Cloud Console**

1. Go to [Google Cloud Console](https://console.cloud.google.com/storage/browser/stephenfreem367.firebasestorage.app)
2. Select your storage bucket
3. Go to **Settings** → **CORS**
4. Add this CORS configuration:
   ```json
   [
     {
       "origin": ["*"],
       "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
       "maxAgeSeconds": 3600
     }
   ]
   ```

### 3. Verify Authentication Setup

Make sure you have:
- ✅ Firebase project created
- ✅ Authentication enabled
- ✅ Firestore Database created
- ✅ Storage enabled
- ✅ Storage rules configured

### 4. Update Storage Rules (Optional but Recommended)

1. Go to [Firebase Console](https://console.firebase.google.com/project/stephenfreem367/storage/rules)
2. Navigate to **Storage** → **Rules**
3. Replace with this for development:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

4. Click **Publish**

### 5. Test the App

After updating the rules and CORS:
1. Refresh your app
2. The Firebase initialization should complete successfully
3. GLB file uploads should work without CORS errors
4. You should see "Firebase initialization completed" in the console

## Security Note

The rules above allow full access for development. For production, implement proper authentication rules like:

**Firestore:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**Storage:**
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Troubleshooting

If you still see errors:
1. Check that your Firebase project ID matches `stephenfreem367`
2. Verify the API key in `src/lib/firebase.ts` is correct
3. Make sure you're signed into the correct Google account in Firebase Console
4. Ensure Storage is enabled in your Firebase project
5. Check that CORS is properly configured for your storage bucket

## PDF Worker Issue (Fixed)

The PDF worker CORS errors have been resolved by disabling the worker and using main thread processing instead.

## React Input Warning (Fixed)

The controlled/uncontrolled input warning has been fixed by ensuring all form fields have proper initial values. 