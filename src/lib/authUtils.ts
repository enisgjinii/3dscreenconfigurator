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
  isUserAuthenticated: boolean
): boolean => {
  return isAdminAuthenticated; // Only admins can control camera; users get fixed angle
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
  isUserAuthenticated: boolean
): {
  minDistance: number;
  maxDistance: number;
  enableDamping: boolean;
  dampingFactor: number;
} => {
  if (isAdminAuthenticated) {
    return {
      minDistance: 1,
      maxDistance: 20,
      enableDamping: true,
      dampingFactor: 0.05,
    };
  }
  
  // Users get fixed camera position - no controls
  return {
    minDistance: 3,
    maxDistance: 3,
    enableDamping: false,
    dampingFactor: 0.05,
  };
};

// Fixed camera position for users
export const getUserCameraPosition = (): [number, number, number] => {
  return [0, 2, 5]; // Fixed angle for consistent user experience
};

// Admin camera can be positioned anywhere
export const getAdminCameraPosition = (): [number, number, number] => {
  return [0, 1, 5]; // Default admin position
}; 