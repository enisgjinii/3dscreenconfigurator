import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, Chip } from '@mui/material';

interface CameraCoordinatesProps {
  isVisible: boolean;
  cameraPosition?: [number, number, number];
  cameraRotation?: [number, number, number];
  cameraTarget?: [number, number, number];
}

export const CameraCoordinates: React.FC<CameraCoordinatesProps> = ({ 
  isVisible, 
  cameraPosition = [0, 0, 0],
  cameraRotation = [0, 0, 0],
  cameraTarget = [0, 0, 0]
}) => {
  const [coordinates, setCoordinates] = useState({
    position: cameraPosition,
    rotation: cameraRotation,
    target: cameraTarget
  });

  useEffect(() => {
    if (!isVisible) return;

    setCoordinates({
      position: cameraPosition,
      rotation: cameraRotation,
      target: cameraTarget
    });
  }, [isVisible, cameraPosition, cameraRotation, cameraTarget]);

  if (!isVisible) return null;

  return (
    <Paper
      sx={{
        position: 'absolute',
        top: 16,
        left: 16,
        p: 1.5,
        bgcolor: 'rgba(0,0,0,0.8)',
        color: 'white',
        borderRadius: 1,
        zIndex: 1000,
        minWidth: 200,
      }}
    >
      <Typography variant="caption" sx={{ fontWeight: 'bold', mb: 1, display: 'block' }}>
        Camera Debug Info
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" sx={{ minWidth: 60 }}>Position:</Typography>
          <Chip 
            size="small" 
            label={`X:${coordinates.position[0]} Y:${coordinates.position[1]} Z:${coordinates.position[2]}`}
            sx={{ fontSize: '0.6rem', height: 20 }}
          />
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" sx={{ minWidth: 60 }}>Rotation:</Typography>
          <Chip 
            size="small" 
            label={`X:${coordinates.rotation[0]}° Y:${coordinates.rotation[1]}° Z:${coordinates.rotation[2]}°`}
            sx={{ fontSize: '0.6rem', height: 20 }}
          />
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" sx={{ minWidth: 60 }}>Target:</Typography>
          <Chip 
            size="small" 
            label={`X:${coordinates.target[0]} Y:${coordinates.target[1]} Z:${coordinates.target[2]}`}
            sx={{ fontSize: '0.6rem', height: 20 }}
          />
        </Box>
      </Box>
    </Paper>
  );
};
