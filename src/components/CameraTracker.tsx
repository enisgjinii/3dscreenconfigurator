import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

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

      // Calculate rotation in degrees from camera matrix for accurate debug display
      const rotationMatrix = new THREE.Matrix4();
      rotationMatrix.extractRotation(camera.matrixWorld);

      const rotationEuler = new THREE.Euler();
      rotationEuler.setFromRotationMatrix(rotationMatrix, 'YXZ');

      const rotation: [number, number, number] = [
        Math.round(rotationEuler.x * 180 / Math.PI),
        Math.round(rotationEuler.y * 180 / Math.PI),
        Math.round(rotationEuler.z * 180 / Math.PI)
      ];

      // Calculate target by looking at the direction the camera is facing
      const targetVector = new THREE.Vector3(0, 0, -1);
      targetVector.applyQuaternion(camera.quaternion);
      targetVector.add(camera.position);

      const target: [number, number, number] = [
        Math.round(targetVector.x * 100) / 100,
        Math.round(targetVector.y * 100) / 100,
        Math.round(targetVector.z * 100) / 100
      ];

      onCameraUpdate(position, rotation, target);
    };

    updateCamera();
    const interval = setInterval(updateCamera, 100);

    return () => clearInterval(interval);
  }, [camera, onCameraUpdate]);

  return null; // This component doesn't render anything
};
