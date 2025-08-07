# Static Models Management

## Overview

Static models are 3D models that are built into the app and stored in the `/public` directory. Administrators can toggle their visibility for users without needing to upload files.

## Benefits

- ✅ **No upload complexity** - Models are part of the codebase
- ✅ **Instant loading** - No network requests needed
- ✅ **Version control** - Models are tracked in git
- ✅ **Better performance** - No Firestore queries
- ✅ **Simple admin** - Just toggle on/off

## Adding New Static Models

### 1. Add the model file to `/public`

Place your `.glb` or `.gltf` file in the `/public` directory:

```
public/
├── Screen.glb
├── Table-stand.glb
├── Banner1.glb
├── Main Panel- Feet Version 2.glb
├── Main Panel- Version 2.glb
└── your-new-model.glb  ← Add here
```

### 2. Update the constants

Edit `src/lib/constants.ts` and add your model to the `STATIC_MODELS` array:

```typescript
{
  id: 'your-model-id',
  name: 'Your Model Name',
  value: 'your-model-value',
  modelPath: '/your-new-model.glb',
  requiredDimensions: { width: 1920, height: 1080 },
  category: 'Your Category',
  description: 'Description of your model',
  isActive: false, // Set to false to disable by default
  allowCameraControls: true,
},
```

### 3. Deploy and manage

- **Deploy** your changes to make the model available
- **Toggle visibility** in the admin panel
- **No upload needed** - just toggle on/off!

## Model Properties

| Property | Type | Description |
|----------|------|-------------|
| `id` | string | Unique identifier |
| `name` | string | Display name |
| `value` | string | Internal value |
| `modelPath` | string | Path to file in `/public` |
| `requiredDimensions` | object | Required image dimensions |
| `category` | string | Model category |
| `description` | string | Model description |
| `isActive` | boolean | Whether model is visible to users |
| `allowCameraControls` | boolean | Whether users can control camera |

## Admin Panel Features

- **Toggle visibility** - Enable/disable models for users
- **View model details** - See path, dimensions, description
- **Category filtering** - Organize models by category
- **No delete option** - Static models can't be deleted (only toggled)

## Migration from Firestore

If you have models in Firestore that you want to make static:

1. Download the model files from Firestore
2. Add them to `/public`
3. Add them to `STATIC_MODELS` in constants
4. Toggle them on in admin panel
5. Delete the Firestore versions

## Best Practices

- **Use descriptive names** - Make it clear what each model is
- **Set appropriate dimensions** - Match the model's actual display area
- **Use categories** - Group related models together
- **Start disabled** - Add new models as `isActive: false` by default
- **Test thoroughly** - Ensure models load correctly before enabling
