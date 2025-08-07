export const STATIC_MODELS = [
  {
    id: 'screen-1',
    name: 'Screen Display',
    value: 'screen',
    modelPath: '/Screen.glb',
    requiredDimensions: { width: 1920, height: 1080 },
    category: 'Display',
    description: 'High-resolution screen display model',
    isActive: true,
    allowCameraControls: true,
  },
  {
    id: 'table-stand-1',
    name: 'Table Stand',
    value: 'table-stand',
    modelPath: '/Table-stand.glb',
    requiredDimensions: { width: 1200, height: 1200 },
    category: 'Stand',
    description: 'Elegant table stand for presentations',
    isActive: true,
    allowCameraControls: true,
  },
  {
    id: 'banner-1',
    name: 'Banner',
    value: 'banner',
    modelPath: '/Banner1.glb',
    requiredDimensions: { width: 1200, height: 900 },
    category: 'Banner',
    description: 'Promotional banner display',
    isActive: true,
    allowCameraControls: true,
  },
  {
    id: 'main-panel-feet-1',
    name: 'Main Panel - Feet Version',
    value: 'main-panel-feet',
    modelPath: '/Main Panel- Feet Version 2.glb',
    requiredDimensions: { width: 1920, height: 1080 },
    category: 'Panel',
    description: 'Main panel with feet support',
    isActive: true,
    allowCameraControls: true,
  },
  {
    id: 'main-panel-2',
    name: 'Main Panel - Version 2',
    value: 'main-panel-v2',
    modelPath: '/Main Panel- Version 2.glb',
    requiredDimensions: { width: 1920, height: 1080 },
    category: 'Panel',
    description: 'Main panel version 2',
    isActive: true,
    allowCameraControls: true,
  },
  {
    id: '4x3-live-anglesy',
    name: '4x3 Live in Anglesy',
    value: '4x3-live-anglesy',
    modelPath: '/4x3 Live in Anglesy.jpg',
    requiredDimensions: { width: 1200, height: 900 },
    category: 'Display',
    description: '4x3 aspect ratio display',
    isActive: false, // Disabled by default
    allowCameraControls: true,
  },
];

// Legacy constant for backward compatibility
export const MODEL_OPTIONS = STATIC_MODELS.filter(model => model.isActive);

export const LIGHTING_PRESETS = [
  { label: 'Studio', value: 'studio' },
  { label: 'Sunset', value: 'sunset' },
  { label: 'Night', value: 'night' },
  { label: 'Dramatic', value: 'dramatic' },
];

export const EXPORT_FORMATS = [
  { label: 'PNG', value: 'png' },
  { label: 'JPEG', value: 'jpeg' },
  { label: 'WebP', value: 'webp' },
]; 