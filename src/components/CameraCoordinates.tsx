import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, Chip, TextField, Button } from '@mui/material';
import { Edit, Save, Cancel } from '@mui/icons-material';

interface CameraCoordinatesProps {
  isVisible: boolean;
  cameraPosition?: [number, number, number];
  cameraRotation?: [number, number, number];
  cameraTarget?: [number, number, number];
  cameraFOV?: number;
  isAdmin?: boolean;
  selectedModel?: any;
  showControls?: boolean;
  modelSize?: [number, number, number];
  onCameraUpdate?: (position: [number, number, number], rotation: [number, number, number], target: [number, number, number]) => void;
}

export const CameraCoordinates: React.FC<CameraCoordinatesProps> = ({
  isVisible,
  cameraPosition = [0, 0, 0],
  cameraRotation = [0, 0, 0],
  cameraTarget = [0, 0, 0],
  cameraFOV = 45,
  isAdmin = false,
  selectedModel,
  showControls = false,
  modelSize = [0, 0, 0],
  onCameraUpdate
}) => {
  const [coordinates, setCoordinates] = useState({
    position: cameraPosition,
    rotation: cameraRotation,
    target: cameraTarget,
    fov: cameraFOV,
    distance: 0,
    mode: isAdmin ? 'Admin' : 'User',
    modelName: selectedModel?.name || 'None',
    controls: showControls ? 'Enabled' : 'Disabled'
  });

  // Editable values for admin inputs
  const [editableValues, setEditableValues] = useState({
    position: cameraPosition,
    rotation: cameraRotation,
    target: cameraTarget
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    // Debug logging for admin controls
    console.log('Camera Debug Info - isAdmin:', isAdmin, 'isVisible:', isVisible);

    // Calculate distance between camera and target
    const dx = cameraPosition[0] - cameraTarget[0];
    const dy = cameraPosition[1] - cameraTarget[1];
    const dz = cameraPosition[2] - cameraTarget[2];
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    setCoordinates({
      position: cameraPosition,
      rotation: cameraRotation,
      target: cameraTarget,
      fov: cameraFOV,
      distance: Math.round(distance * 100) / 100, // Round to 2 decimal places
      mode: isAdmin ? 'Admin' : 'User',
      modelName: selectedModel?.name || 'None',
      controls: showControls ? 'Enabled' : 'Disabled'
    });

    // Update editable values when camera changes
    setEditableValues({
      position: cameraPosition,
      rotation: cameraRotation,
      target: cameraTarget
    });
  }, [isVisible, cameraPosition, cameraRotation, cameraTarget, cameraFOV, isAdmin, selectedModel, showControls]);

  // Input handlers
  const handleInputChange = (type: 'position' | 'rotation' | 'target', index: number, value: string) => {
    console.log('handleInputChange called:', type, index, value);
    const numValue = parseFloat(value) || 0;
    setEditableValues(prev => ({
      ...prev,
      [type]: prev[type].map((v, i) => i === index ? numValue : v) as [number, number, number]
    }));
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Edit button clicked! Current isEditing:', isEditing);
    setIsEditing(true);
    console.log('isEditing set to true');
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Save button clicked!');
    if (onCameraUpdate) {
      console.log('Calling onCameraUpdate with:', editableValues);
      onCameraUpdate(editableValues.position, editableValues.rotation, editableValues.target);
    }
    setIsEditing(false);
    console.log('isEditing set to false');
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Cancel button clicked!');
    setEditableValues({
      position: cameraPosition,
      rotation: cameraRotation,
      target: cameraTarget
    });
    setIsEditing(false);
    console.log('isEditing set to false');
  };

  if (!isVisible) return null;

  console.log('CameraCoordinates rendering - isVisible:', isVisible, 'isAdmin:', isAdmin, 'isEditing:', isEditing);

  return (
    <Paper
      sx={{
        position: 'absolute',
        top: 16,
        left: 16,
        p: 2,
        bgcolor: 'rgba(0,0,0,0.9)',
        color: 'white',
        borderRadius: 2,
        zIndex: 1000,
        minWidth: 280,
        maxWidth: 320,
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1.5, display: 'block', color: '#4fc3f7' }}>
        📹 Camera Debug Info
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>

        {/* Header Info */}
        <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
          <Chip
            size="small"
            label={`Mode: ${coordinates.mode}`}
            sx={{
              fontSize: '0.65rem',
              height: 22,
              bgcolor: coordinates.mode === 'Admin' ? 'error.main' : 'info.main',
              color: 'white'
            }}
          />
          <Chip
            size="small"
            label={`Controls: ${coordinates.controls}`}
            sx={{
              fontSize: '0.65rem',
              height: 22,
              bgcolor: coordinates.controls === 'Enabled' ? 'success.main' : 'warning.main',
              color: 'white'
            }}
          />
        </Box>

        {/* Position */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" sx={{ minWidth: 70, fontWeight: 'bold' }}>📍 Position:</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.2 }}>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              X: {coordinates.position[0].toFixed(3)}
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              Y: {coordinates.position[1].toFixed(3)}
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              Z: {coordinates.position[2].toFixed(3)}
            </Typography>
          </Box>
        </Box>

        {/* Rotation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" sx={{ minWidth: 70, fontWeight: 'bold' }}>🔄 Rotation:</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.2 }}>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              X: {coordinates.rotation[0].toFixed(1)}°
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              Y: {coordinates.rotation[1].toFixed(1)}°
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              Z: {coordinates.rotation[2].toFixed(1)}°
            </Typography>
          </Box>
        </Box>

        {/* Target */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" sx={{ minWidth: 70, fontWeight: 'bold' }}>🎯 Target:</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.2 }}>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              X: {coordinates.target[0].toFixed(3)}
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              Y: {coordinates.target[1].toFixed(3)}
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              Z: {coordinates.target[2].toFixed(3)}
            </Typography>
          </Box>
        </Box>

        {/* Camera Stats */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption" sx={{ minWidth: 70, fontWeight: 'bold' }}>📷 FOV:</Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              {coordinates.fov}°
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption" sx={{ minWidth: 70, fontWeight: 'bold' }}>📏 Distance:</Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              {coordinates.distance} units
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption" sx={{ minWidth: 70, fontWeight: 'bold' }}>🎨 Model:</Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              {coordinates.modelName}
            </Typography>
          </Box>
        </Box>

        {/* Camera Controls */}
        {(() => {
          console.log('Camera Controls Check - isAdmin:', isAdmin, 'showControls:', showControls, 'isVisible:', isVisible);
          // Show controls for admins or for users viewing 4x3 banner
          return isAdmin || (showControls && selectedModel?.value === 'banner-4x3');
        })() && (
          <Box sx={{
            mt: 2,
            pt: 1.5,
            borderTop: '1px solid rgba(255,255,255,0.2)',
            backgroundColor: isAdmin ? 'rgba(255,165,0,0.1)' : 'rgba(76, 175, 80, 0.1)',
            border: isAdmin ? '1px solid rgba(255,165,0,0.3)' : '1px solid rgba(76, 175, 80, 0.3)',
            borderRadius: 1
          }}>
            {console.log('Rendering Camera Controls - isAdmin:', isAdmin, 'showControls:', showControls)}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Typography variant="caption" sx={{ fontWeight: 'bold', color: isAdmin ? '#ff9800' : '#4caf50' }}>
                {isAdmin ? '⚙️ Admin Controls' : '🎮 User Controls'}
              </Typography>
              {!isEditing ? (
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Edit />}
                  onClick={handleEditClick}
                  disabled={false}
                  sx={{
                    minHeight: 24,
                    fontSize: '0.6rem',
                    py: 0.2,
                    px: 1,
                    color: '#4fc3f7',
                    border: '1px solid rgba(79, 195, 247, 0.3)',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    zIndex: 1001,
                    position: 'relative',
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: 'rgba(79, 195, 247, 0.1)',
                      border: '1px solid rgba(79, 195, 247, 0.5)',
                      backgroundColor: 'rgba(79, 195, 247, 0.1)',
                    },
                    '&:disabled': {
                      color: 'rgba(255,255,255,0.3)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }
                  }}
                >
                  Edit
                </Button>
              ) : (
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<Save />}
                    onClick={handleSave}
                    disabled={false}
                    sx={{
                      minHeight: 24,
                      fontSize: '0.6rem',
                      py: 0.2,
                      px: 1,
                      color: '#4caf50',
                      border: '1px solid rgba(76, 175, 80, 0.3)',
                      backgroundColor: 'rgba(0,0,0,0.5)',
                      zIndex: 1001,
                      position: 'relative',
                      cursor: 'pointer',
                      '&:hover': {
                        bgcolor: 'rgba(76, 175, 80, 0.1)',
                        border: '1px solid rgba(76, 175, 80, 0.5)',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                      }
                    }}
                  >
                    Save
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={handleCancel}
                    disabled={false}
                    sx={{
                      minHeight: 24,
                      fontSize: '0.6rem',
                      py: 0.2,
                      px: 1,
                      color: '#f44336',
                      border: '1px solid rgba(244, 67, 54, 0.3)',
                      backgroundColor: 'rgba(0,0,0,0.5)',
                      zIndex: 1001,
                      position: 'relative',
                      cursor: 'pointer',
                      '&:hover': {
                        bgcolor: 'rgba(244, 67, 54, 0.1)',
                        border: '1px solid rgba(244, 67, 54, 0.5)',
                        backgroundColor: 'rgba(244, 67, 54, 0.1)',
                      }
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              )}
            </Box>

            {isEditing && (
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 1,
                backgroundColor: 'rgba(0,255,0,0.1)',
                border: '1px solid rgba(0,255,0,0.3)',
                borderRadius: 1,
                p: 1
              }}>
                {console.log('Rendering edit inputs - isEditing:', isEditing)}

                {/* Position Inputs */}
                <Box>
                  <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 'bold', display: 'block', mb: 0.5 }}>
                    Position:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {['X', 'Y', 'Z'].map((axis, index) => (
                      <TextField
                        key={axis}
                        size="small"
                        label={axis}
                        type="number"
                        value={editableValues.position[index]}
                        onChange={(e) => handleInputChange('position', index, e.target.value)}
                        sx={{
                          '& .MuiInputBase-root': { height: 28 },
                          '& .MuiInputLabel-root': { fontSize: '0.6rem' },
                          '& .MuiInputBase-input': { fontSize: '0.6rem', padding: '4px 8px' },
                          width: 60
                        }}
                        inputProps={{ step: '0.1' }}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Rotation Inputs */}
                <Box>
                  <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 'bold', display: 'block', mb: 0.5 }}>
                    Rotation:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {['X', 'Y', 'Z'].map((axis, index) => (
                      <TextField
                        key={axis}
                        size="small"
                        label={`${axis}°`}
                        type="number"
                        value={editableValues.rotation[index]}
                        onChange={(e) => handleInputChange('rotation', index, e.target.value)}
                        sx={{
                          '& .MuiInputBase-root': { height: 28 },
                          '& .MuiInputLabel-root': { fontSize: '0.6rem' },
                          '& .MuiInputBase-input': { fontSize: '0.6rem', padding: '4px 8px' },
                          width: 60
                        }}
                        inputProps={{ step: '1' }}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Target Inputs */}
                <Box>
                  <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 'bold', display: 'block', mb: 0.5 }}>
                    Target:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {['X', 'Y', 'Z'].map((axis, index) => (
                      <TextField
                        key={axis}
                        size="small"
                        label={axis}
                        type="number"
                        value={editableValues.target[index]}
                        onChange={(e) => handleInputChange('target', index, e.target.value)}
                        sx={{
                          '& .MuiInputBase-root': { height: 28 },
                          '& .MuiInputLabel-root': { fontSize: '0.6rem' },
                          '& .MuiInputBase-input': { fontSize: '0.6rem', padding: '4px 8px' },
                          width: 60
                        }}
                        inputProps={{ step: '0.1' }}
                      />
                    ))}
                  </Box>
                </Box>

              </Box>
            )}
          </Box>
        )}

      </Box>
    </Paper>
  );
};
