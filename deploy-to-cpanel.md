# cPanel Deployment Guide

## Files to Upload

### Subdirectory Deployment (Recommended)
Create a folder named `3d` in your `public_html` directory and upload all contents from the `dist` folder there:
- index.html
- assets/ (folder)
- models/ (folder)
- All image files (.png, .jpg)
- favicon.ico
- manifest.json
- robots.txt

### Root Domain Deployment (Alternative)
If you want the app at your root domain, you'll need to modify the vite.config.ts to use `base: '/'` instead of `base: '/3d/'` and rebuild.

## Required .htaccess File
Upload the `.htaccess` file to your `public_html` directory.

## File Structure After Upload
```
public_html/
├── .htaccess
└── 3d/
    ├── index.html
    ├── assets/
    │   ├── index-*.css
    │   ├── index-*.js
    │   └── vendor-*.js
    ├── models/
    │   ├── 4 x 3 Banner.glb
    │   ├── Pop-up Banner.glb
    │   └── Table.glb
    ├── favicon.ico
    ├── manifest.json
    └── robots.txt
```

## Important Notes
1. Your app uses React Router - the .htaccess file handles client-side routing
2. All 3D models and assets are included in the dist folder
3. The app supports admin access via URL parameters (?admin=1) or /admin path
4. Make sure your hosting supports .htaccess files (most cPanel hosts do)

## Testing
After upload, test these URLs:
- Main app: yourdomain.com/3d/
- Admin access: yourdomain.com/3d/?admin=1
- Direct admin: yourdomain.com/3d/admin
