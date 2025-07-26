# 3D Screen Configurator

## Overview
A modern web application for previewing custom images as textures on 3D models. Users can upload images, select from multiple 3D models, and download high-quality renders. Users have interactive camera controls to explore their 3D models, while admins can view static renders for quality control. **Now includes a comprehensive admin panel for managing 3D models and settings without code changes.**

## Features
- Upload an image and apply it as a texture to one of three 3D models
- Download the rendered image as PNG, JPEG, or WebP
- **User view:** Interactive camera controls (orbit, zoom, pan) to explore 3D models
- **Admin view:** Static default render (add `?admin=1` to the URL) for quality control
- **Admin Panel:** Complete model management system with JSON-based configuration
- Image upload is validated for required dimensions per model
- Undo/redo for image adjustments
- Adjustable brightness, contrast, saturation, rotation, and scale
- Lighting presets for different scene moods
- Responsive, modern UI (Material UI + Three.js)

## Admin Panel Features
- **Model Management:** Add, edit, delete, and toggle 3D models
- **Settings Control:** Toggle user camera controls, image validation, and more
- **JSON Database:** All settings stored locally in browser storage
- **No Code Changes:** Manage everything through the admin interface
- **Security:** Password-protected admin access

## Tech Stack
- [React](https://react.dev/) + [Vite](https://vitejs.dev/) (frontend framework & build tool)
- [Three.js](https://threejs.org/) & [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/) (3D rendering)
- [Zustand](https://zustand-demo.pmnd.rs/) (state management with persistence)
- [Material UI](https://mui.com/) (UI components)
- [notistack](https://iamhosseindhv.com/notistack) (notifications)

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Installation
```sh
npm install
```

### Development
```sh
npm run dev
```
Visit [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```sh
npm run build
```
The output will be in the `dist` folder.

## Usage

### For Users
1. **Upload an image** (see required size in the sidebar for each model)
2. **Select a 3D model** from the dropdown
3. **Adjust** rotation, scale, brightness, contrast, and saturation as needed
4. **Use camera controls** to explore the 3D model (orbit, zoom, pan)
5. **Download** the rendered image

### For Admins
1. **Login:** Click "Admin Login" in the sidebar (default password: `admin123`)
2. **Access Admin Panel:** Click the admin icon in the sidebar
3. **Manage Models:** Add, edit, or remove 3D models
4. **Configure Settings:** Toggle features like camera controls, image validation
5. **Static View:** Add `?admin=1` to URL for quality control view

## Deployment

### GoDaddy (Static Hosting)
1. Build the app:
   ```sh
   npm run build
   ```
2. Upload the contents of the `dist` folder to your GoDaddy hosting directory (usually `public_html`)
3. Ensure `index.html` is at the root
4. Visit your domain to test

### Other Static Hosts
- You can deploy the `dist` folder to Netlify, Vercel, GitHub Pages, or any static file host.

## Admin vs User View
- **User:** Default view with interactive camera controls to move around and explore the 3D model
- **Admin:** Add `?admin=1` to the URL (e.g., `https://yourdomain.com/?admin=1`) to see a static, default render for quality control

## Admin Panel Management

### Adding New Models
1. Login to admin panel
2. Go to "Models" tab
3. Fill in model details:
   - **Name:** Display name for users
   - **Value:** Unique identifier
   - **Model Path:** Path to `.glb` file (e.g., `/new-model.glb`)
   - **Required Dimensions:** Image size requirements
   - **Category:** Optional grouping
   - **Description:** Optional description
4. Click "Add Model"

### Managing Settings
1. Go to "Settings" tab in admin panel
2. Configure:
   - **User Experience:** Toggle camera controls, undo/redo, validation
   - **File Upload:** Max file size, allowed formats
   - **Admin Security:** Change admin password

### Data Persistence
- All admin settings are stored in browser local storage
- Changes persist between sessions
- For production, consider backing up settings or implementing server-side storage

## Troubleshooting
- **White/blank 3D view:** Check that your `.glb` files are present in `public/` and paths are correct
- **Image upload fails:** Ensure the image matches the required dimensions (see sidebar)
- **No camera controls:** Check admin settings or make sure you are NOT using the admin URL (`?admin=1`)
- **Admin panel not working:** Try clearing browser storage or check admin password
- **GoDaddy not updating:** Clear browser cache or use GoDaddy's cache flush tools

## Credits
- Developed by [Your Name/Company]
- Built with open-source tools: React, Three.js, Zustand, Material UI, notistack
- 3D models: Your own or credited sources
