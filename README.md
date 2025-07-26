# 3D Screen Configurator

## Features
- Upload an image and apply it as a texture to one of three 3D models
- Download the rendered image
- Admin view (add `?admin=1` to the URL) enables camera controls
- User view shows a static default render
- Image upload is validated for required dimensions per model

## How to Deploy to GoDaddy

1. **Build the App**
   
   Run:
   ```sh
   npm run build
   ```
   This will create a `dist` folder with static files.

2. **Upload to GoDaddy**
   - Log in to your GoDaddy account and go to your hosting control panel.
   - Use the File Manager or FTP to upload the contents of the `dist` folder to your desired directory (usually `public_html`).
   - Make sure your `index.html` is at the root of your site directory.

3. **Test**
   - Visit your domain in a browser. The app should load.

## Editing 3D Models and Image Requirements

- **3D Models:**
  - Place your `.glb` model files in the `public` directory.
  - Update `src/lib/constants.ts` to add or change models:
    ```ts
    export const MODEL_OPTIONS = [
      { label: 'Screen Display', value: 'screen', modelPath: '/Screen.glb', requiredDimensions: { width: 1920, height: 1080 } },
      { label: 'Table Stand', value: 'table-stand', modelPath: '/Table-stand.glb', requiredDimensions: { width: 1024, height: 1024 } },
      { label: 'Banner', value: 'banner', modelPath: '/Banner1.glb', requiredDimensions: { width: 1024, height: 768 } },
    ];
    ```
- **Image Size Requirements:**
  - Change the `requiredDimensions` for each model in `src/lib/constants.ts` as needed.

## Admin View
- To access admin features (camera controls), add `?admin=1` to the URL:
  - Example: `https://yourdomain.com/?admin=1`

---

For further customization, edit the React components in `src/` as needed.
