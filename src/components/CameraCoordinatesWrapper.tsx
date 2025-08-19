import React from 'react';
import { CameraCoordinates } from './CameraCoordinates';

interface CameraCoordinatesWrapperProps {
  isVisible: boolean;
}

export const CameraCoordinatesWrapper: React.FC<CameraCoordinatesWrapperProps> = ({ isVisible }) => {
  return <CameraCoordinates isVisible={isVisible} />;
};
