# Testing Guide for 3D Screen Configurator

## Admin Functionality

1. **Admin Welcome Popup**
   - Visit: http://localhost:5174/3d/?admin=1
   - The AdminWelcomePopup should appear immediately
   - Default password: `123456`
   - After successful login, you should be redirected to the Admin Dashboard

2. **Admin Dashboard**
   - Once logged in, you should see the Admin Dashboard
   - You should be able to access:
     - Models management
     - Settings configuration
     - Admin profile management
     - Database export/import functionality

3. **Admin Panel**
   - From the dashboard or sidebar, you should be able to open the Admin Panel
   - You should be able to:
     - Add, edit, and delete models
     - Change application settings
     - Update admin profile information
     - Change admin password
     - Export/import database

4. **Admin Viewer Mode**
   - From the dashboard, you should be able to switch to the 3D viewer
   - In viewer mode, you should have full camera controls
   - You should be able to upload images and apply them to models

## User Functionality

1. **Regular User Access**
   - Visit: http://localhost:5174/3d/
   - You should see the main 3D viewer interface
   - As a guest user, you should be able to:
     - Select models
     - Upload images
     - Generate renders
     - Download renders

2. **User Camera Controls**
   - For 4x3 Banner model, users should have limited camera controls
   - For other models, users should have fixed camera positions

3. **Model Selection**
   - Users should be able to select from visible models only
   - Hidden models should not be visible to users

## Testing Scenarios

### Scenario 1: New Admin Access
1. Open http://localhost:5174/3d/?admin=1
2. AdminWelcomePopup should appear
3. Enter password `123456`
4. Should be redirected to Admin Dashboard

### Scenario 2: Returning Admin Access
1. Open http://localhost:5174/3d/?admin=1
2. AdminWelcomePopup should appear
3. Enter correct password
4. Should be redirected to Admin Dashboard

### Scenario 3: Invalid Admin Access
1. Open http://localhost:5174/3d/?admin=1
2. AdminWelcomePopup should appear
3. Enter incorrect password
4. Should show error message and remain on popup

### Scenario 4: Regular User Access
1. Open http://localhost:5174/3d/
2. Should see main 3D viewer interface
3. Should be able to select models and upload images

### Scenario 5: Model Management
1. Log in as admin
2. Open Admin Panel
3. Add a new model
4. Verify it appears in the model list
5. Edit the model
6. Verify changes are saved
7. Delete the model
8. Verify it's removed from the list

### Scenario 6: Settings Management
1. Log in as admin
2. Open Admin Panel
3. Navigate to Settings tab
4. Change a setting
5. Verify the change is applied
6. Reset settings to defaults
7. Verify defaults are restored

### Scenario 7: Database Operations
1. Log in as admin
2. Open Admin Panel
3. Export database
4. Make changes to models/settings
5. Import database from exported file
6. Verify previous state is restored

## Expected Behaviors

### Admin Behaviors
- Full access to all features
- Ability to manage models, settings, and user permissions
- Access to advanced camera controls
- Ability to export/import database
- Session management

### User Behaviors
- Limited access to features
- Fixed or limited camera controls based on model
- Ability to upload images and generate renders
- No access to admin features
- Guest session management

## Troubleshooting

### Admin Welcome Popup Not Appearing
- Check browser console for errors
- Verify URL includes `?admin=1`
- Check that AdminWelcomePopup component is properly imported
- Verify component is included in App.tsx render

### Login Issues
- Verify admin password in database settings
- Check browser console for authentication errors
- Clear browser storage and try again

### Model Loading Issues
- Verify 3D model files exist in correct paths
- Check browser console for loading errors
- Verify model dimensions match requirements

### Rendering Issues
- Check browser console for Three.js errors
- Verify image dimensions match model requirements
- Check lighting and camera settings