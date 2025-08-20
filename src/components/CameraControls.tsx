import React, { useState, useCallback } from 'react';
import { Box, Button, IconButton, Paper, Typography, Tooltip, Fade } from '@mui/material';
import { 
  CameraAlt, 
  ZoomIn, 
  ZoomOut, 
  RotateLeft, 
  RotateRight,
  CenterFocusStrong,
  ViewInAr,
  TouchApp,
  Gesture
} from '@mui/icons-material';
import { AdvancedCameraController, CameraPreset } from '@/services/cameraController';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';

interface CameraControlsProps {
  onPresetChange?: (presetId: string) => void;
  onReset?: () => void;
  showPresets?: boolean;
  showQuickControls?: boolean;
  isMobile?: boolean;
}

export const CameraControls: React.FC<CameraControlsProps> = ({
  onPresetChange,
  onReset,
  showPresets = true,
  showQuickControls = true,
  isMobile = false
}) => {
  const { selectedModel, currentCameraPreset, switchCameraPreset } = useStore();
  const { isAdminAuthenticated } = useAdminStore();
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePresetClick = useCallback(async (presetId: string) => {
    try {
      await switchCameraPreset(presetId);
      if (onPresetChange) {
        onPresetChange(presetId);
      }
    } catch (error) {
      console.error('Failed to switch camera preset:', error);
    }
  }, [switchCameraPreset, onPresetChange]);

  const handleReset = useCallback(() => {
    if (onReset) {
      onReset();
    }
  }, [onReset]);

  // Get presets filtered for the current model
  const getPresets = useCallback(() => {
    if (!selectedModel) return [];
    return AdvancedCameraController.getPresetsForModel(selectedModel.modelPath);
  }, [selectedModel]);

  const presets = getPresets();
  const is4x3Banner = selectedModel?.modelPath?.includes('4 x 3 Banner.glb');

  if (!selectedModel) return null;

  const renderPresetButton = (preset: CameraPreset) => (
    <Tooltip 
      key={preset.id} 
      title={preset.description}
      placement="top"
      arrow
    >
      <Button
        variant={currentCameraPreset === preset.id ? "contained" : "outlined"}
        size="small"
        onClick={() => handlePresetClick(preset.id)}
        sx={{
          minWidth: 'auto',
          px: isMobile ? 1 : 1.5,
          py: isMobile ? 0.5 : 1,
          fontSize: isMobile ? '0.7rem' : '0.8rem',
          borderRadius: 1,
          textTransform: 'none',
          fontWeight: currentCameraPreset === preset.id ? 600 : 400,
          bgcolor: currentCameraPreset === preset.id ? 'primary.main' : 'transparent',
          color: currentCameraPreset === preset.id ? 'white' : 'text.primary',
          borderColor: currentCameraPreset === preset.id ? 'primary.main' : 'divider',
          '&:hover': {
            bgcolor: currentCameraPreset === preset.id ? 'primary.dark' : 'action.hover',
          }
        }}
      >
        {preset.name}
      </Button>
    </Tooltip>
  );

  const renderQuickControl = (icon: React.ReactNode, action: () => void, tooltip: string) => (
    <Tooltip title={tooltip} placement="top" arrow>
      <IconButton
        onClick={action}
        size="small"
        sx={{
          bgcolor: 'rgba(0,0,0,0.7)',
          color: 'white',
          '&:hover': {
            bgcolor: 'rgba(0,0,0,0.8)',
          },
          width: isMobile ? 36 : 40,
          height: isMobile ? 36 : 40,
        }}
      >
        {icon}
      </IconButton>
    </Tooltip>
  );

  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: { xs: 16, sm: 24 },
        left: { xs: 16, sm: 24 },
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
      }}
    >
      {/* Main Camera Controls Button */}
      <Paper
        sx={{
          p: { xs: 0.5, sm: 1 },
          bgcolor: 'rgba(0,0,0,0.8)',
          color: 'white',
          borderRadius: 2,
          cursor: 'pointer',
          '&:hover': {
            bgcolor: 'rgba(0,0,0,0.9)',
          },
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <CameraAlt sx={{ fontSize: isMobile ? 18 : 20 }} />
        <Typography 
          variant="body2" 
          sx={{ 
            fontSize: isMobile ? '0.7rem' : '0.8rem',
            fontWeight: 500,
            display: { xs: 'none', sm: 'block' }
          }}
        >
          Camera
        </Typography>
        <Gesture sx={{ fontSize: isMobile ? 16 : 18 }} />
      </Paper>

      {/* Expanded Controls */}
      <Fade in={isExpanded}>
        <Box sx={{ display: isExpanded ? 'flex' : 'none', flexDirection: 'column', gap: 1 }}>
          
          {/* Quick Controls */}
          {showQuickControls && (
            <Paper
              sx={{
                p: { xs: 0.5, sm: 1 },
                bgcolor: 'rgba(0,0,0,0.8)',
                color: 'white',
                borderRadius: 2,
                display: 'flex',
                gap: 0.5,
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              {renderQuickControl(
                <ZoomIn sx={{ fontSize: isMobile ? 16 : 18 }} />,
                () => handlePresetClick('banner-close'),
                'Zoom In'
              )}
              {renderQuickControl(
                <ZoomOut sx={{ fontSize: isMobile ? 16 : 18 }} />,
                () => handlePresetClick('banner-wide'),
                'Zoom Out'
              )}
              {renderQuickControl(
                <RotateLeft sx={{ fontSize: isMobile ? 16 : 18 }} />,
                () => handlePresetClick('banner-angle'),
                'Rotate Left'
              )}
              {renderQuickControl(
                <RotateRight sx={{ fontSize: isMobile ? 16 : 18 }} />,
                () => handlePresetClick('banner-angle'),
                'Rotate Right'
              )}
              {renderQuickControl(
                <CenterFocusStrong sx={{ fontSize: isMobile ? 16 : 18 }} />,
                handleReset,
                'Reset Camera'
              )}
            </Paper>
          )}

          {/* Camera Presets */}
          {showPresets && presets.length > 0 && (
            <Paper
              sx={{
                p: { xs: 1, sm: 1.5 },
                bgcolor: 'rgba(0,0,0,0.8)',
                color: 'white',
                borderRadius: 2,
                maxWidth: { xs: 280, sm: 320 },
              }}
            >
              <Typography 
                variant="body2" 
                sx={{ 
                  mb: 1, 
                  fontWeight: 600,
                  fontSize: isMobile ? '0.7rem' : '0.8rem',
                  textAlign: 'center'
                }}
              >
                Camera Presets
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.5,
                }}
              >
                {presets.map(renderPresetButton)}
              </Box>
            </Paper>
          )}

          {/* Mobile Gesture Instructions */}
          {isMobile && is4x3Banner && (
            <Paper
              sx={{
                p: { xs: 0.5, sm: 1 },
                bgcolor: 'rgba(0,0,0,0.8)',
                color: 'white',
                borderRadius: 2,
                maxWidth: 200,
              }}
            >
              <Typography 
                variant="body2" 
                sx={{ 
                  fontSize: '0.7rem',
                  textAlign: 'center',
                  lineHeight: 1.3
                }}
              >
                <TouchApp sx={{ fontSize: 14, verticalAlign: 'middle', mr: 0.5 }} />
                Pinch to zoom • Drag to rotate • Tap to focus
              </Typography>
            </Paper>
          )}
        </Box>
      </Fade>
    </Box>
  );
};
