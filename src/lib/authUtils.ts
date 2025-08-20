// Simplified authentication utility functions for 3D texture application
export interface UserRole {
  type: 'user' | 'admin';
  permissions: {
    canUploadImages: boolean;
    canUseCameraControls: boolean;
    canAccessAdminPanel: boolean;
    canManageModels: boolean;
    canManageSettings: boolean;
    canExportRenders: boolean;
    canUseAdvancedFeatures: boolean;
  };
}

export const getUserRole = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): UserRole => {
  if (isAdminAuthenticated) {
    return {
      type: 'admin',
      permissions: {
        canUploadImages: true,
        canUseCameraControls: true,
        canAccessAdminPanel: true,
        canManageModels: true,
        canManageSettings: true,
        canExportRenders: true,
        canUseAdvancedFeatures: true,
      },
    };
  }

  // Regular user (authenticated or guest)
  return {
    type: 'user',
    permissions: {
      canUploadImages: true,
      canUseCameraControls: false, // Fixed camera angle for users
      canAccessAdminPanel: false,
      canManageModels: false,
      canManageSettings: false,
      canExportRenders: true,
      canUseAdvancedFeatures: false,
    },
  };
};

export const getDisplayName = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): string => {
  if (isAdminAuthenticated) return 'Administrator';
  return 'User';
};

export const getDisplayDescription = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): string => {
  if (isAdminAuthenticated) return 'Full access to all features';
  return 'Upload images and generate renders';
};

export const shouldShowHeader = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): boolean => {
  return isAdminAuthenticated;
};

export const shouldShowAdminPanel = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): boolean => {
  return isAdminAuthenticated;
};

export const canUseCameraControls = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  selectedModel?: any
): boolean => {
  // Admins always have camera controls
  if (isAdminAuthenticated) return true;

  // Users can now control camera for 4x3 Banner
  if (selectedModel?.value === 'banner-4x3' && isUserAuthenticated) {
    return true;
  }

  // Users can control camera only for specific models
  return false;

  // All other cases: no camera controls for users
  return false;
};

export const getSidebarWidth = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): number => {
  if (isAdminAuthenticated) return 360;
  return 320;
};

export const getCanvasPadding = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): number => {
  if (isAdminAuthenticated) return 2;
  return 0;
};

export const getCanvasBackground = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): string => {
  if (isAdminAuthenticated) return 'background.paper';
  return 'transparent';
};

export const getCanvasElevation = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean
): number => {
  if (isAdminAuthenticated) return 3;
  return 0;
};

export const getCameraConstraints = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  selectedModel?: any
): {
  minDistance: number;
  maxDistance: number;
  enableDamping: boolean;
  dampingFactor: number;
  maxPolarAngle: number;
  minPolarAngle: number;
  enablePan: boolean;
  enableZoom: boolean;
  enableRotate: boolean;
} => {
  const is4x3Banner = selectedModel?.value === 'banner-4x3';
  
  if (isAdminAuthenticated) {
    return {
      minDistance: is4x3Banner ? 0.8 : 1,
      maxDistance: is4x3Banner ? 8 : 20,
      enableDamping: true,
      dampingFactor: 0.05,
      maxPolarAngle: Math.PI * 0.85,
      minPolarAngle: Math.PI * 0.15,
      enablePan: true,
      enableZoom: true,
      enableRotate: true,
    };
  }

  // Allow camera controls for 4x3 banner users
  if (is4x3Banner && isUserAuthenticated) {
    return {
      minDistance: 1.2,
      maxDistance: 6,
      enableDamping: true,
      dampingFactor: 0.05,
      maxPolarAngle: Math.PI * 0.8,
      minPolarAngle: Math.PI * 0.2,
      enablePan: true,
      enableZoom: true,
      enableRotate: true,
    };
  }
  
  // All other cases: fixed camera position - no controls
  return {
    minDistance: 3,
    maxDistance: 3,
    enableDamping: false,
    dampingFactor: 0.05,
    maxPolarAngle: Math.PI * 0.8,
    minPolarAngle: Math.PI * 0.2,
    enablePan: false,
    enableZoom: false,
    enableRotate: false,
  };
};

// Fixed camera position for users
export const getUserCameraPosition = (selectedModel?: any): [number, number, number] => {
  // Model-specific camera positions
  if (selectedModel?.value === 'popup-banner') {
    return [0, 2.5, 8]; // Move camera back and higher for pop-up banner
  }
  
  if (selectedModel?.value === 'table') {
    return [0, 5, 20]; // Move camera much further back and higher for table model
  }
  
  if (selectedModel?.value === 'banner-4x3') {
    return [0.040, 0.150, 1.850]; // Exact coordinates for 4x3 banner
  }
  
  return [0, 1.0, 1.9]; // Default user position - raised from 0.0 to 1.0
};

// Admin camera can be positioned anywhere
export const getAdminCameraPosition = (selectedModel?: any): [number, number, number] => {
  // Model-specific camera positions for admin
  if (selectedModel?.value === 'popup-banner') {
    return [0, 2.5, 8]; // Move camera back and higher for pop-up banner
  }
  
  if (selectedModel?.value === 'table') {
    return [0, 5, 20]; // Move camera much further back and higher for table model
  }
  
  if (selectedModel?.value === 'banner-4x3') {
    return [0.040, 0.150, 1.850]; // Exact coordinates for 4x3 banner
  }
  
  return [0, 2, 5]; // Default admin position - raised from 1 to 2
}; 