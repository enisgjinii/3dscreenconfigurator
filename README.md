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

### Default Admin Password

The default admin password is configured in `public/admin-data.json`. To change it:

1. Edit the file `public/admin-data.json`
2. Find the `"adminPassword"` field in the `"settings"` section
3. Change the password value
4. Save the file
5. Restart the development server or redeploy

**Important**: Always change the default password after your first login for security!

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
3. Enter admin password (default: `admin123`)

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

### Technology Stack
- **Frontend**: React 19 + TypeScript
- **3D Graphics**: Three.js + React Three Fiber
- **UI Framework**: Material-UI (MUI)
- **State Management**: Zustand
- **Build Tool**: Vite
- **Storage**: LocalStorage (no backend required)

### 3D Models
- Format: GLB/GLTF
- Location: `public/` directory
- Automatic loading and caching
- Support for complex geometries and materials

### Image Processing
- Client-side image validation
- Automatic dimension checking
- Texture mapping to 3D models
- High-quality export rendering

## 🚨 Troubleshooting

### Common Issues

**Models not showing up**
- Check if models are in `public/` directory
- Verify model paths in Admin Panel
- Ensure models are set to "Visible to Users"

**Images not uploading**
- Check file format (JPEG, PNG, WebP only)
- Verify file size (max 10MB)
- Ensure image dimensions match model requirements

**3D view not loading**
- Check browser WebGL support
- Try refreshing the page
- Clear browser cache

**Admin access issues**
- Verify admin password (default: `admin123`)
- Check URL for `/admin` or `?admin=1`
- Clear browser session storage

### Performance Tips
- Use optimized 3D models (under 5MB each)
- Compress images before uploading
- Close other browser tabs for better performance

## 🔒 Security

- No external dependencies or API calls
- All data stored locally in browser
- Admin authentication via password
- Session-based access control

## 📝 Development

### Adding New Features
1. Create new components in `src/components/`
2. Add state management in `src/store/`
3. Update database schema if needed
4. Test thoroughly before deployment

### Customizing Styles
- Modify Material-UI theme in `App.tsx`
- Update component styles using MUI's `sx` prop
- Add custom CSS in `src/index.css`

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the admin panel settings
3. Verify file formats and sizes
4. Check browser console for errors

---

**Note**: This application runs entirely in the browser with no backend requirements. All data is stored locally and will persist between sessions.
