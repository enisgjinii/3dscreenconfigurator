# 3D Screen Configurator - User Guide

## 🎯 Quick Start

### For Regular Users
1. **Choose a Model** - Select from the dropdown in the sidebar
2. **Upload Image** - Click "Upload Image" and select your file
3. **Generate Render** - Click "Generate Render" to download your result

### For Administrators
1. **Access Admin** - Go to `/admin` or add `?admin=1` to URL
2. **Login** - Enter password (default: `admin123`)
3. **Manage** - Use Admin Panel to control models and settings

---

## 📖 Detailed Instructions

### 🖼️ Image Requirements

**Important**: Your image must match the exact dimensions shown for each model!

- **Screen Display**: 1920×1080 pixels
- **Table Stand**: 1200×1200 pixels  
- **Banner**: 1200×900 pixels
- **Main Panel**: 1920×1080 pixels

**Supported Formats**: JPEG, PNG, WebP (max 10MB)

### 🎮 User Controls

#### Camera Controls (Admin Only)
- **Orbit**: Click and drag to rotate around the model
- **Zoom**: Scroll wheel or pinch to zoom in/out
- **Pan**: Right-click and drag to move the view

#### Image Adjustments
- **Rotation**: Rotate your uploaded image
- **Scale**: Resize the image on the model
- **Brightness**: Adjust overall brightness
- **Contrast**: Increase/decrease contrast
- **Saturation**: Control color intensity
- **Self-Illumination**: Add glow effect

#### Lighting Presets
- **Studio**: Clean, professional lighting
- **Outdoor**: Natural daylight simulation
- **Dramatic**: High contrast, moody lighting
- **Soft**: Gentle, diffused lighting

### 🔧 Admin Panel Features

#### Model Management
1. **Add New Model**
   - Click "Add Model" button
   - Fill in all required fields
   - Set model path (e.g., `/MyModel.glb`)
   - Configure dimensions and settings

2. **Edit Existing Model**
   - Click the edit icon (pencil) next to any model
   - Modify properties as needed
   - Save changes

3. **Control Visibility**
   - Toggle "Visible to Users" switch
   - Hidden models only appear to admins

#### Settings Configuration
- **User Camera Controls**: Enable/disable 3D camera for users
- **Image Validation**: Require exact image dimensions
- **File Size Limit**: Maximum upload size (default: 10MB)
- **Admin Password**: Change admin access password

### 📁 Adding Custom 3D Models

1. **Prepare Your Model**
   - Export as GLB or GLTF format
   - Optimize file size (under 5MB recommended)
   - Ensure proper UV mapping for textures

2. **Upload to Project**
   - Place `.glb` file in `public/` directory
   - Note the exact filename

3. **Add to Admin Panel**
   - Open Admin Panel
   - Click "Add Model"
   - Set path: `/YourModel.glb`
   - Configure dimensions and settings

### 🎨 Best Practices

#### For Images
- Use high-resolution images (300 DPI recommended)
- Ensure proper aspect ratio for your model
- Test with different lighting presets
- Consider the model's viewing angle

#### For 3D Models
- Keep file sizes under 5MB for web performance
- Use proper UV mapping for texture application
- Test models in different browsers
- Optimize geometry for web rendering

#### For Rendering
- Use PNG format for best quality
- Set export quality to 90% for good balance
- Consider the final use case (web, print, etc.)

### 🔍 Troubleshooting

#### Common Issues

**"Image dimensions don't match"**
- Check the exact pixel dimensions required
- Resize your image to match exactly
- Use image editing software for precise sizing

**"3D model not loading"**
- Verify the .glb file is in the public folder
- Check the model path in Admin Panel
- Ensure the file isn't corrupted

**"Camera controls not working"**
- Make sure you're logged in as admin
- Check if camera controls are enabled in settings
- Try refreshing the page

**"Export not working"**
- Wait for the 3D scene to fully load
- Check browser console for errors
- Try a different browser

#### Performance Tips
- Close other browser tabs
- Use optimized 3D models
- Compress images before uploading
- Clear browser cache if needed

### 🎯 Workflow Examples

#### Creating a Product Display
1. Select "Screen Display" model
2. Upload a 1920×1080 product image
3. Adjust brightness/contrast as needed
4. Choose "Studio" lighting preset
5. Generate and download render

#### Creating a Banner
1. Select "Banner" model
2. Upload a 1200×900 promotional image
3. Fine-tune image adjustments
4. Use "Outdoor" lighting for natural look
5. Export high-quality PNG

#### Admin Quality Control
1. Access admin mode (`/admin`)
2. Review all models and settings
3. Test with sample images
4. Adjust visibility settings
5. Configure user permissions

### 🔐 Security Notes

- Admin password is stored locally
- No data is sent to external servers
- All processing happens in your browser
- Session data clears when browser closes

### 📱 Browser Compatibility

**Recommended Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Requirements:**
- WebGL support enabled
- JavaScript enabled
- Modern browser with ES6+ support

---

## 🆘 Need Help?

1. **Check this guide** for common solutions
2. **Review Admin Panel settings** if you're an admin
3. **Clear browser cache** and try again
4. **Check browser console** for error messages
5. **Try a different browser** to isolate issues

**Remember**: This app runs entirely in your browser - no internet connection required after initial load! 