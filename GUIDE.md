# 3D Screen Configurator – Advanced Guide

## Overview
This guide covers all aspects of using, administering, deploying, and customizing the 3D Screen Configurator web app.

---

## 1. User Workflow
- **Step 1:** Open the app in your browser.
- **Step 2:** Upload an image (see required size in the sidebar for the selected model).
- **Step 3:** Select a 3D model from the dropdown.
- **Step 4:** Adjust rotation, scale, brightness, contrast, and saturation as needed.
- **Step 5:** Use camera controls to explore the 3D model (orbit, zoom, pan).
- **Step 6:** Download the rendered image.
- **Note:** Users have full interactive camera controls to move around and view their 3D model from any angle.

## 2. Admin Workflow
- **Access:** Add `?admin=1` to the URL (e.g., `https://yourdomain.com/?admin=1`).
- **Features:**
  - Static, default render view (no camera controls)
  - All user features (upload, adjust, download)
  - Perfect for quality control and presentations
- **Use Case:** For quality control, presentations, or when you need a consistent, fixed view of the 3D model.

## 3. Model & Image Requirements
- Each model has a required image size (see sidebar or `src/lib/constants.ts`).
- Uploads are validated; incorrect sizes are rejected with a notification.
- To add/change models or image requirements:
  1. Place your `.glb` file in `public/`
  2. Edit `src/lib/constants.ts`:
     ```ts
     export const MODEL_OPTIONS = [
       { label: 'Screen Display', value: 'screen', modelPath: '/Screen.glb', requiredDimensions: { width: 1920, height: 1080 } },
       { label: 'Table Stand', value: 'table-stand', modelPath: '/Table-stand.glb', requiredDimensions: { width: 1024, height: 1024 } },
       { label: 'Banner', value: 'banner', modelPath: '/Banner1.glb', requiredDimensions: { width: 1024, height: 768 } },
     ];
     ```
  3. Adjust `requiredDimensions` as needed.

## 4. Deployment
### GoDaddy
1. Build the app:
   ```sh
   npm run build
   ```
2. Upload the contents of `dist/` to your GoDaddy hosting directory (usually `public_html`)
3. Ensure `index.html` is at the root
4. Visit your domain to test

### Other Static Hosts
- Deploy the `dist` folder to Netlify, Vercel, GitHub Pages, or any static file host.

## 5. Advanced Customization
### Adding/Editing Models
- Add `.glb` files to `public/`
- Update `src/lib/constants.ts` as above

### Changing UI
- Edit React components in `src/` (e.g., `Sidebar.tsx`, `App.tsx`, `Header.tsx`)
- Use [Material UI](https://mui.com/) for consistent design

### Editing Shaders
- The custom shader logic for brightness, contrast, and saturation is in `App.tsx` inside the `ScreenModel` component.
- Advanced users can further modify the shader code for more effects.

## 6. Troubleshooting
- **3D model not loading:** Check `.glb` file path and name in `constants.ts`
- **Image rejected:** Ensure it matches the required size
- **No camera controls:** Make sure you are NOT using the admin URL (`?admin=1`) - users get camera controls, admin sees static view
- **GoDaddy not updating:** Clear browser cache or use GoDaddy's cache flush

## 7. FAQ
**Q: Can I add more models?**
A: Yes! Add your `.glb` to `public/` and update `constants.ts`.

**Q: Can I change the required image size?**
A: Yes, edit the `requiredDimensions` for each model in `constants.ts`.

**Q: Can I use this on other hosts?**
A: Yes, any static file host will work.

**Q: How do I reset the app?**
A: Refresh the page or use the clear image button in the sidebar.

**Q: Why can't I move the camera in admin view?**
A: Admin view shows a static, default render for quality control. Use the regular URL for interactive camera controls.

---

For further help, contact your developer or refer to the code comments for guidance. 