import * as THREE from 'three';

export interface CameraPreset {
  id: string;
  name: string;
  description: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  transitionDuration: number;
  easing: 'linear' | 'easeInOut' | 'easeIn' | 'easeOut';
}

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  isTransitioning: boolean;
  currentPreset: string;
}

export interface DynamicCameraConfig {
  distance: number;
  height: number;
  fov: number;
  target: [number, number, number];
}

export class AdvancedCameraController {
  // Dynamic camera positioning based on model size and type
  static getDynamicCameraConfig(modelUrl: string, modelSize: THREE.Vector3): DynamicCameraConfig {
    const maxDimension = Math.max(modelSize.x, modelSize.y, modelSize.z);
    const baseDistance = Math.max(3.0, maxDimension * 1.5);
    
    if (modelUrl.includes('Table.glb')) {
      return {
        distance: baseDistance * 0.8,
        height: Math.max(1.0, modelSize.y * 0.6),
        fov: 45,
        target: [0, modelSize.y * 0.3, 0]
      };
    }
    
    if (modelUrl.includes('4 x 3 Banner.glb')) {
      return {
        distance: 1.84, // Fixed distance for 4x3 Banner
        height: -0.21, // Slightly higher height for 4x3 Banner
        fov: 40, // Narrower FOV for better framing
        target: [0, 0, 0] // Target center of the model (which is already centered)
      };
    }
    
    if (modelUrl.includes('Pop-up Banner.glb')) {
      return {
        distance: baseDistance * 1.2, // Reduced distance to bring model more to front
        height: Math.max(1.5, modelSize.y * 0.3), // Lower height for more front-facing view
        fov: 45, // Wider FOV for better front view
        target: [0, modelSize.y * 0.3, 0] // Target lower for more front perspective
      };
    }
    
    // Default configuration
    return {
      distance: baseDistance,
      height: Math.max(1.5, modelSize.y * 0.5),
      fov: 45,
      target: [0, modelSize.y * 0.3, 0]
    };
  }

  // Auto-center camera for optimal model viewing
  static getAutoCenteredCamera(modelUrl: string, modelSize: THREE.Vector3, isAdmin: boolean = false): CameraPreset {
    const config = this.getDynamicCameraConfig(modelUrl, modelSize);

    // Special handling for 4x3 Banner with exact coordinates (same for admin and users)
    if (modelUrl.includes('4 x 3 Banner.glb')) {
      return {
        id: 'auto-centered',
        name: 'Auto-Centered',
        description: 'Automatically positioned for optimal viewing',
        position: [-0.03, 0.80, 1.86],
        target: [0, 0.7, 0],
        fov: 40,
        transitionDuration: 1000,
        easing: 'easeInOut'
      };
    }
    
    // Special handling for Pop-up Banner with exact coordinates
    if (modelUrl.includes('Pop-up Banner.glb')) {
      return {
        id: 'auto-centered',
        name: 'Auto-Centered',
        description: 'Automatically positioned for optimal viewing',
        position: [0.1, 0.99, 2.19],
        target: [0, 0, 0],
        fov: config.fov,
        transitionDuration: 1000,
        easing: 'easeInOut'
      };
    }

    // Special handling for Table with exact coordinates
    if (modelUrl.includes('Table.glb')) {
      return {
        id: 'auto-centered',
        name: 'Auto-Centered',
        description: 'Automatically positioned for optimal viewing',
        position: [0.05, 1.38, 2.76],
        target: [0, 0, 0],
        fov: config.fov,
        transitionDuration: 1000,
        easing: 'easeInOut'
      };
    }

    // Ensure perfect centering by targeting the exact center of the model
    const centerTarget: [number, number, number] = [0, modelSize.y * 0.5, 0];
    
    return {
      id: 'auto-centered',
      name: 'Auto-Centered',
      description: 'Automatically positioned for optimal viewing',
      position: [0, config.height, config.distance],
      target: centerTarget,
      fov: config.fov,
      transitionDuration: 1000,
      easing: 'easeInOut'
    };
  }

  private static readonly CAMERA_PRESETS: CameraPreset[] = [
    {
      id: 'front',
      name: 'Front View',
      description: 'Direct front view of the model',
      position: [0, 1.5, 5],
      target: [0, 0, 0],
      fov: 45,
      transitionDuration: 1000,
      easing: 'easeInOut'
    },
    {
      id: 'side',
      name: 'Side View',
      description: 'Side perspective of the model',
      position: [5, 1.5, 0],
      target: [0, 0, 0],
      fov: 45,
      transitionDuration: 1000,
      easing: 'easeInOut'
    },
    {
      id: 'top',
      name: 'Top View',
      description: 'Overhead view of the model',
      position: [0, 8, 0],
      target: [0, 0, 0],
      fov: 45,
      transitionDuration: 1000,
      easing: 'easeInOut'
    },
    {
      id: 'isometric',
      name: 'Isometric',
      description: 'Classic isometric perspective',
      position: [4, 2.5, 4],
      target: [0, 0, 0],
      fov: 45,
      transitionDuration: 1000,
      easing: 'easeInOut'
    },
    {
      id: 'close-up',
      name: 'Close-up',
      description: 'Detailed close-up view',
      position: [0, 0.8, 2],
      target: [0, 0, 0],
      fov: 60,
      transitionDuration: 800,
      easing: 'easeOut'
    },
    {
      id: 'wide',
      name: 'Wide Shot',
      description: 'Wide angle view for context',
      position: [0, 3, 12],
      target: [0, 0, 0],
      fov: 35,
      transitionDuration: 1200,
      easing: 'easeInOut'
    },
    {
      id: 'dramatic',
      name: 'Dramatic',
      description: 'Low angle dramatic view',
      position: [4, 0.5, 6],
      target: [0, 1, 0],
      fov: 50,
      transitionDuration: 1500,
      easing: 'easeInOut'
    },
    {
      id: 'head-height',
      name: 'Head Height',
      description: 'Natural head-height perspective',
      position: [0, 1.5, 4],
      target: [0, 0, 0],
      fov: 45,
      transitionDuration: 1000,
      easing: 'easeInOut'
    },

  ];

  private static currentState: CameraState = {
    position: [0, 1.5, 5],
    target: [0, 0, 0],
    fov: 45,
    isTransitioning: false,
    currentPreset: 'head-height'
  };

  private static transitionCallbacks: Array<(state: CameraState) => void> = [];

  /**
   * Get all available camera presets
   */
  static getPresets(): CameraPreset[] {
    return this.CAMERA_PRESETS;
  }

  /**
   * Get current camera state
   */
  static getCurrentState(): CameraState {
    return { ...this.currentState };
  }

  /**
   * Get a specific camera preset
   */
  static getPreset(presetId: string): CameraPreset | undefined {
    return this.CAMERA_PRESETS.find(preset => preset.id === presetId);
  }

  /**
   * Switch to a camera preset with smooth transition
   */
  static async switchToPreset(presetId: string): Promise<void> {
    const preset = this.getPreset(presetId);
    if (!preset) {
      throw new Error(`Camera preset '${presetId}' not found`);
    }

    this.currentState.isTransitioning = true;
    this.currentState.currentPreset = presetId;

    // Notify listeners of transition start
    this.notifyListeners();

    return new Promise((resolve) => {
      const startTime = Date.now();
      const duration = preset.transitionDuration;
      
      const startPosition = [...this.currentState.position] as [number, number, number];
      const startTarget = [...this.currentState.target] as [number, number, number];
      const startFov = this.currentState.fov;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Apply easing
        const easedProgress = this.applyEasing(progress, preset.easing);
        
        // Interpolate position
        this.currentState.position = this.interpolateVector(
          startPosition,
          preset.position,
          easedProgress
        );
        
        // Interpolate target
        this.currentState.target = this.interpolateVector(
          startTarget,
          preset.target,
          easedProgress
        );
        
        // Interpolate FOV
        this.currentState.fov = this.interpolate(
          startFov,
          preset.fov,
          easedProgress
        );

        // Notify listeners
        this.notifyListeners();

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          this.currentState.isTransitioning = false;
          this.notifyListeners();
          resolve();
        }
      };

      requestAnimationFrame(animate);
    });
  }

  /**
   * Auto-frame camera based on model bounds
   */
  static autoFrame(modelBounds: { min: [number, number, number]; max: [number, number, number] }): void {
    const center = [
      (modelBounds.min[0] + modelBounds.max[0]) / 2,
      (modelBounds.min[1] + modelBounds.max[1]) / 2,
      (modelBounds.min[2] + modelBounds.max[2]) / 2
    ] as [number, number, number];

    const size = [
      modelBounds.max[0] - modelBounds.min[0],
      modelBounds.max[1] - modelBounds.min[1],
      modelBounds.max[2] - modelBounds.min[2]
    ];

    const maxSize = Math.max(...size);
    const distance = maxSize * 2; // Adjust based on model size

    this.currentState.position = [center[0], center[1] + distance * 0.3, center[2] + distance];
    this.currentState.target = center;
    this.currentState.fov = 45;

    this.notifyListeners();
  }

  /**
   * Create a custom camera path animation
   */
  static async animatePath(points: Array<{ position: [number, number, number]; target: [number, number, number]; duration: number }>): Promise<void> {
    for (const point of points) {
      await this.animateToPoint(point.position, point.target, point.duration);
    }
  }

  /**
   * Animate to a specific point
   */
  static async animateToPoint(position: [number, number, number], target: [number, number, number], duration: number = 1000): Promise<void> {
    this.currentState.isTransitioning = true;
    this.currentState.currentPreset = 'custom';

    const startPosition = [...this.currentState.position] as [number, number, number];
    const startTarget = [...this.currentState.target] as [number, number, number];

    return new Promise((resolve) => {
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = this.applyEasing(progress, 'easeInOut');
        
        this.currentState.position = this.interpolateVector(startPosition, position, easedProgress);
        this.currentState.target = this.interpolateVector(startTarget, target, easedProgress);
        
        this.notifyListeners();

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          this.currentState.isTransitioning = false;
          this.notifyListeners();
          resolve();
        }
      };

      requestAnimationFrame(animate);
    });
  }

  /**
   * Subscribe to camera state changes
   */
  static subscribe(callback: (state: CameraState) => void): () => void {
    this.transitionCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.transitionCallbacks.indexOf(callback);
      if (index > -1) {
        this.transitionCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Notify all listeners of state changes
   */
  private static notifyListeners(): void {
    this.transitionCallbacks.forEach(callback => callback(this.getCurrentState()));
  }

  /**
   * Apply easing function
   */
  private static applyEasing(progress: number, easing: string): number {
    switch (easing) {
      case 'linear':
        return progress;
      case 'easeIn':
        return progress * progress;
      case 'easeOut':
        return 1 - (1 - progress) * (1 - progress);
      case 'easeInOut':
        return progress < 0.5 
          ? 2 * progress * progress 
          : 1 - 2 * (1 - progress) * (1 - progress);
      default:
        return progress;
    }
  }

  /**
   * Interpolate between two numbers
   */
  private static interpolate(start: number, end: number, progress: number): number {
    return start + (end - start) * progress;
  }

  /**
   * Interpolate between two vectors
   */
  private static interpolateVector(start: [number, number, number], end: [number, number, number], progress: number): [number, number, number] {
    return [
      this.interpolate(start[0], end[0], progress),
      this.interpolate(start[1], end[1], progress),
      this.interpolate(start[2], end[2], progress)
    ];
  }

  /**
   * Reset camera to default position
   */
  static reset(): void {
    this.currentState = {
      position: [0, 1.5, 5],
      target: [0, 0, 0],
      fov: 45,
      isTransitioning: false,
      currentPreset: 'head-height'
    };
    this.notifyListeners();
  }

  /**
   * Get camera constraints based on user role
   */
  static getConstraints(isAdmin: boolean): {
    minDistance: number;
    maxDistance: number;
    enableDamping: boolean;
    dampingFactor: number;
  } {
    if (isAdmin) {
      return {
        minDistance: 1,
        maxDistance: 20,
        enableDamping: true,
        dampingFactor: 0.05
      };
    } else {
      return {
        minDistance: 1.5,
        maxDistance: 6,
        enableDamping: false,
        dampingFactor: 0.05
      };
    }
  }
} 