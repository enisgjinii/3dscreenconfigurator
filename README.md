# 3D Screen Configurator

A modern web application for creating 3D product visualizations with custom textures. Upload images and apply them to 3D models to generate professional renders.

## 🚀 Features

### For Users
- **3D Model Selection**: Choose from various display models (screens, banners, panels)
- **Image Upload**: Upload custom images to texture 3D models
- **Size Validation**: Automatic validation of image dimensions for each model
- **Real-time Preview**: See your texture applied to the 3D model instantly
- **Export Renders**: Download high-quality renders in PNG format
- **Fixed Camera**: Optimized viewing angles for consistent results

### For Administrators
- **Model Management**: Add, edit, and manage 3D models
- **User Access Control**: Control which models are visible to users
- **Settings Management**: Configure application settings
- **Camera Controls**: Full 3D camera control for precise positioning
- **Admin Panel**: Comprehensive management interface
- **Firebase Authentication**: Secure email/password authentication

## 🔐 Admin Access

### Accessing Admin Panel

Visit one of these URLs to access the admin panel:
```
http://localhost:5173/?admin=1
http://localhost:5173/admin
```

For production deployments, use your domain:
```
https://yourdomain.com/?admin=1
https://yourdomain.com/admin
```

### Firebase Authentication

This application now supports Firebase authentication for admin users. To set up Firebase:

1. **Configure Firebase Project**
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Email/Password authentication
   - Set up Firestore database with appropriate security rules

2. **Update Firebase Configuration**
   - Edit `src/lib/firebase.ts` with your Firebase project configuration
   - The current configuration points to project "fivsync-d4101"

3. **Create Admin User**
   - Use the Firebase Console to create an admin user
   - Or run the initialization script: `npm run init-firebase`

### Default Admin Credentials

For local development without Firebase:
- **Email**: admin@example.com
- **Password**: 123456

**Important**: Always change the default credentials after your first login for security!

### Data Storage System

All admin data (models, settings, users, and password) is stored in a single JSON file instead of localStorage:

- **Data File**: `public/admin-data.json` - Contains all admin data including the default password

**How it works:**
1. On startup, the app loads data from `admin-data.json` (accessible at `/3d/admin-data.json` in production)
2. Changes are stored in memory during your session
3. To save changes permanently, use "Export Database" in the admin panel
4. Replace `public/admin-data.json` with the exported file

**File Access:**
- **Development**: File is accessible at `http://localhost:5173/3d/admin-data.json`
- **Production**: File is accessible at `https://yourdomain.com/3d/admin-data.json`

This provides a clean, centralized file-based system that's easy to backup, version control, and deploy.

### Admin Features

- Manage 3D models (add, edit, delete)
- Control model visibility to users
- Configure application settings
- Change admin password and profile
- Export/import system data
- Secure logout with automatic redirect
- Firebase authentication support

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Modern web browser with WebGL support

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 3dscreenconfigurator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 📁 Project Structure

```
3dscreenconfigurator/
├── public/                 # Static assets (3D models, images)
│   ├── *.glb              # 3D model files
│   └── *.png              # Static images
├── src/
│   ├── components/        # React components
│   │   ├── AdminExperience.tsx
│   │   ├── AdminPanel.tsx
│   │   ├── ScreenModel.tsx
│   │   ├── Sidebar.tsx
│   │   └── UserExperience.tsx
│   ├── lib/              # Core libraries
│   │   ├── database.ts   # Local database implementation
│   │   ├── firebase.ts   # Firebase configuration
│   │   └── authUtils.ts  # Authentication utilities
│   ├── services/         # Business logic services
│   ├── store/           # State management
│   └── App.tsx          # Main application
└── README.md
```

## 🎯 Usage Guide

### For Regular Users

1. **Select a Model**
   - Choose from the dropdown in the sidebar
   - Each model shows required image dimensions
   - Models are categorized (Display, Banner, Panel, etc.)

2. **Upload an Image**
   - Click "Upload Image" or drag & drop
   - Image must match exact dimensions shown
   - Supported formats: JPEG, PNG, WebP

3. **Generate Render**
   - Click "Generate Render" to create final image
   - Download the high-quality PNG render

### For Administrators

#### Accessing Admin Mode
1. Navigate to `http://localhost:5173/admin` or add `?admin=1` to URL
2. Click "Open Admin Panel" in the sidebar
3. Enter admin email and password

#### Managing Models
1. **Add New Model**
   - Click "Add Model" in Admin Panel
   - Fill in model details:
     - Name and Value (unique identifier)
     - Model Path (path to .glb file in public folder)
     - Required dimensions (width × height)
     - Category and description
     - Visibility settings

2. **Edit Existing Model**
   - Click edit icon next to any model
   - Modify properties as needed
   - Save changes

3. **Control Visibility**
   - Toggle "Visible to Users" switch
   - Hidden models only appear to admins

#### Adding Custom 3D Models
1. Place your `.glb` or `.gltf` file in the `public/` directory
2. Add model entry in Admin Panel with correct path
3. Set appropriate dimensions and settings

## ⚙️ Configuration

### Default Settings
- **Admin Password**: `admin123`
- **Max File Size**: 10MB
- **Allowed Formats**: JPEG, PNG, WebP
- **Export Quality**: 90%
- **Session Timeout**: 1 hour

### Customizing Settings
1. Access Admin Panel
2. Modify settings as needed
3. Changes are saved automatically

## 🔧 Technical Details

---

## Author & maintainer

**Enis Gjini** — Full-Stack Engineer & founder of [ANEN Builds](https://anenbuilds.com)  
Kosovo · Available worldwide

I build software for products that don't fit into templates — real-time 3D configurators, custom commerce platforms, business software and AI-powered tools — from the first interface to the infrastructure behind it.

**3D Screen Configurator** is part of my project portfolio. It is built with React, Three.js, Vite, TypeScript. See [AUTHOR.md](AUTHOR.md) for my full profile.

[GitHub](https://github.com/enisgjinii) · [Portfolio](https://enis-gjini.framer.website/) · [ANEN Builds](https://anenbuilds.com) · [LinkedIn](https://linkedin.com/in/enisgjinii) · [hello@enis.dev](mailto:hello@enis.dev)
