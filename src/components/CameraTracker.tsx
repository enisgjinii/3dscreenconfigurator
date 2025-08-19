import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';

interface CameraTrackerProps {
  onCameraUpdate: (position: [number, number, number], rotation: [number, number, number], target: [number, number, number]) => void;
}

export const CameraTracker: React.FC<CameraTrackerProps> = ({ onCameraUpdate }) => {
  const { camera } = useThree();

  useEffect(() => {
    const updateCamera = () => {
      const position: [number, number, number] = [
        Math.round(camera.position.x * 100) / 100,
        Math.round(camera.position.y * 100) / 100,
        Math.round(camera.position.z * 100) / 100
      ];
      
      const rotation: [number, number, number] = [
        Math.round(camera.rotation.x * 180 / Math.PI),
        Math.round(camera.rotation.y * 180 / Math.PI),
        Math.round(camera.rotation.z * 180 / Math.PI)
      ];
      
      const target: [number, number, number] = [0, 0, 0]; // Default target
      
      onCameraUpdate(position, rotation, target);
    };

    updateCamera();
    const interval = setInterval(updateCamera, 100);

    return () => clearInterval(interval);
  }, [camera, onCameraUpdate]);

  return null; // This component doesn't render anything
};
