export const MODEL_OPTIONS = [
  { label: 'Screen Display', value: 'screen', modelPath: '/Screen.glb', requiredDimensions: { width: 1920, height: 1080 } },
  { label: 'Table Stand', value: 'table-stand', modelPath: '/Table-stand.glb', requiredDimensions: { width: 1024, height: 1024 } },
  { label: 'Banner', value: 'banner', modelPath: '/Banner1.glb', requiredDimensions: { width: 1024, height: 768 } },
];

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