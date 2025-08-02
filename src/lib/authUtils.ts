// Authentication utility functions
export interface UserRole {
  type: 'guest' | 'user' | 'admin';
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
  isUserAuthenticated: boolean,
  isGuestUser: boolean,
  currentUser: any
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

  if (isUserAuthenticated && !isGuestUser) {
    return {
      type: 'user',
      permissions: {
        canUploadImages: true,
        canUseCameraControls: true,
        canAccessAdminPanel: false,
        canManageModels: false,
        canManageSettings: false,
        canExportRenders: true,
        canUseAdvancedFeatures: true,
      },
    };
  }

  // Guest user
  return {
    type: 'guest',
    permissions: {
      canUploadImages: true,
      canUseCameraControls: false,
      canAccessAdminPanel: false,
      canManageModels: false,
      canManageSettings: false,
      canExportRenders: false,
      canUseAdvancedFeatures: false,
    },
  };
};

export const getDisplayName = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean,
  currentUser: any
): string => {
  if (isAdminAuthenticated) return 'Administrator';
  if (isUserAuthenticated && !isGuestUser) return 'Authenticated User';
  if (isGuestUser) return 'Guest User';
  return 'Guest User';
};

export const getDisplayDescription = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean,
  currentUser: any
): string => {
  if (isAdminAuthenticated) return 'Full access to all features';
  if (isUserAuthenticated && !isGuestUser) return 'Enhanced user experience';
  if (isGuestUser) return 'Limited access - sign in for more features';
  return 'Limited access - sign in for more features';
};

export const shouldShowHeader = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): boolean => {
  return isAdminAuthenticated || isUserAuthenticated;
};

export const shouldShowAdminPanel = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): boolean => {
  return isAdminAuthenticated;
};

export const canUseCameraControls = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean,
  modelAllowsControls: boolean,
  globalSetting: boolean
): boolean => {
  if (isAdminAuthenticated) return true; // Admin always has access
  if (isUserAuthenticated && !isGuestUser) return modelAllowsControls && globalSetting;
  return false; // Guests cannot use camera controls
};

export const getSidebarWidth = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): number => {
  if (isAdminAuthenticated) return 360;
  if (isUserAuthenticated && !isGuestUser) return 340;
  return 320;
};

export const getCanvasPadding = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): number => {
  if (isAdminAuthenticated) return 2;
  return 0;
};

export const getCanvasBackground = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): string => {
  if (isAdminAuthenticated) return 'background.paper';
  return 'transparent';
};

export const getCanvasElevation = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): number => {
  if (isAdminAuthenticated) return 3;
  return 0;
};

export const getCameraConstraints = (
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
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
  
  if (isUserAuthenticated && !isGuestUser) {
    return {
      minDistance: 1.5,
      maxDistance: 8,
      enableDamping: true,
      dampingFactor: 0.05,
    };
  }
  
  return {
    minDistance: 1.5,
    maxDistance: 6,
    enableDamping: false,
    dampingFactor: 0.05,
  };
}; 