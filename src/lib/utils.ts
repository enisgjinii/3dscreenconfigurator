import { type ClassValue, clsx } from "clsx"

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// User role and display utilities
export function getUserRole(
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): 'admin' | 'user' | 'guest' {
  if (isAdminAuthenticated) return 'admin';
  if (isUserAuthenticated) return 'user';
  if (isGuestUser) return 'guest';
  return 'guest';
}

export function getDisplayName(
  currentUser: any,
  userRole: 'admin' | 'user' | 'guest'
): string {
  if (userRole === 'admin') return 'Administrator';
  if (userRole === 'user') return currentUser?.preferences?.firstName || 'User';
  return 'Guest User';
}

// Canvas styling utilities
export function getCanvasPadding(
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): number {
  if (isAdminAuthenticated) return 2;
  if (isUserAuthenticated) return 2;
  return 2;
}

export function getCanvasBackground(
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): string {
  if (isAdminAuthenticated) return '#fff3e0';
  if (isUserAuthenticated) return '#f3e5f5';
  return '#f5f5f5';
}

export function getCanvasElevation(
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
): number {
  if (isAdminAuthenticated) return 8;
  if (isUserAuthenticated) return 4;
  return 2;
}

// Camera constraints utilities
export function getCameraConstraints(
  isAdminAuthenticated: boolean,
  isUserAuthenticated: boolean,
  isGuestUser: boolean
) {
  const baseConstraints = {
    enablePan: true,
    enableZoom: true,
    enableRotate: true,
    maxDistance: 20,
    minDistance: 1,
    maxPolarAngle: Math.PI * 0.8,
    minPolarAngle: Math.PI * 0.2,
  };

  if (isAdminAuthenticated) {
    return {
      ...baseConstraints,
      enablePan: true,
      enableZoom: true,
      enableRotate: true,
    };
  }

  if (isUserAuthenticated) {
    return {
      ...baseConstraints,
      enablePan: true,
      enableZoom: true,
      enableRotate: true,
    };
  }

  // Guest user - more restricted
  return {
    ...baseConstraints,
    enablePan: false,
    enableZoom: true,
    enableRotate: true,
    maxDistance: 15,
  };
} 