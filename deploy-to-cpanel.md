# cPanel Deployment Guide

## Files to Upload

### Option 1: Root Domain Deployment
Upload all contents from the `dist` folder directly to your `public_html` directory:
- index.html
- assets/ (folder)
- models/ (folder)
- All image files (.png, .jpg)
- favicon.ico
- manifest.json
- robots.txt

### Option 2: Subdirectory Deployment
Create a folder in `public_html` (e.g., `app`) and upload all `dist` contents there.

## Required .htaccess File
Upload the `.htaccess` file to your `public_html` directory (or subdirectory if using Option 2).

## File Structure After Upload
```
public_html/
├── .htaccess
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
- Main app: yourdomain.com
- Admin access: yourdomain.com?admin=1
- Direct admin: yourdomain.com/admin
