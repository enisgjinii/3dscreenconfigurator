# 3D Screen Configurator - User Guide

## 🎯 Quick Start

1. **Choose a Model** - Select from the dropdown in the sidebar
2. **Upload Image** - Click "Upload Image" and select your file
3. **Generate Render** - Click "Generate Render" to download your result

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

### 🎨 Best Practices

#### For Images
- Use high-resolution images (300 DPI recommended)
- Ensure proper aspect ratio for your model
- Test with different lighting presets
- Consider the model's viewing angle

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
2. **Clear browser cache** and try again
3. **Check browser console** for error messages
4. **Try a different browser** to isolate issues

**Remember**: This app runs entirely in your browser - no internet connection required after initial load!

---

## 🧠 Advanced Techniques

### Precise Image Preparation
- Match exact pixels (no rounding): e.g., 1920×1080 must be exactly that.
- Resize then crop, not crop then resize, to avoid distortion.
- When downscaling, apply a subtle 0.2–0.5 px Gaussian blur before resize to prevent moiré.
- Prefer bicubic/bilinear resampling over nearest-neighbor for photos.

### Color Management
- Convert to sRGB before exporting; browsers render textures in sRGB.
- Avoid embedded CMYK or Display P3 profiles; they can shift color in WebGL.

### Format Choices
- PNG: lossless, text/logo/flat colors.
- JPEG: photos; export at 85–92 quality to balance size/quality.
- WebP: best compression; ensure it meets the exact pixel size.

### Pixel-Perfect Checks
- After upload, zoom to 100% and check edges/lines for aliasing.
- If sharp edges shimmer, slightly reduce contrast or add 0.3 px blur.

### If Admin Enables Camera Controls
- Orbit: Left mouse drag
- Pan: Right mouse drag or Shift + drag
- Zoom: Mouse wheel / pinch

### Export Quality Tips
- Prefer PNG for final output destined for design/print pipelines.
- If file size matters, export JPEG/WebP and test at 85, 90, 92 quality.

### ⌨️ Keyboard Shortcuts
- Zoom: Mouse Wheel / Pinch
- Orbit: Left Mouse Drag
- Pan: Right Mouse Drag or Shift + Drag
- Reset View: Reload the page (admin can add a Reset View button)

### 🚀 Performance Optimization (User)
- Use JPEG/WebP for photos, PNG for logos/text.
- Keep uploads under 5–8 MB; prefer 2K textures max.
- Avoid excessive transparency; it’s slower to render.
- Close background tabs when exporting high-res images.
