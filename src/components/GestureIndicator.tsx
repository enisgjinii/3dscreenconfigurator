import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, Fade } from '@mui/material';
import { TouchApp, Gesture, ZoomIn, RotateLeft } from '@mui/icons-material';

interface GestureIndicatorProps {
  isVisible: boolean;
  onDismiss?: () => void;
  isMobile?: boolean;
}

export const GestureIndicator: React.FC<GestureIndicatorProps> = ({
  isVisible,
  onDismiss,
  isMobile = false
}) => {
  const [showIndicator, setShowIndicator] = useState(isVisible);

  useEffect(() => {
    setShowIndicator(isVisible);
    
    // Auto-dismiss after 5 seconds
    if (isVisible) {
      const timer = setTimeout(() => {
        setShowIndicator(false);
        if (onDismiss) onDismiss();
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, onDismiss]);

  if (!showIndicator || !isMobile) return null;

  return (
    <Fade in={showIndicator}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000,
          pointerEvents: 'none',
        }}
      >
        <Paper
          sx={{
            p: { xs: 1.5, sm: 2 },
            bgcolor: 'rgba(0,0,0,0.9)',
            color: 'white',
            borderRadius: 3,
            textAlign: 'center',
            maxWidth: 280,
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <TouchApp sx={{ fontSize: 24, color: 'primary.light' }} />
              <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                Interactive Controls
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, width: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.8rem' }}>
                <Gesture sx={{ fontSize: 16, color: 'primary.light' }} />
                <Typography variant="body2">
                  Drag to rotate the view
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.8rem' }}>
                <ZoomIn sx={{ fontSize: 16, color: 'primary.light' }} />
                <Typography variant="body2">
                  Pinch to zoom in/out
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.8rem' }}>
                <RotateLeft sx={{ fontSize: 16, color: 'primary.light' }} />
                <Typography variant="body2">
                  Double tap to reset camera
                </Typography>
              </Box>
            </Box>
            
            <Typography 
              variant="caption" 
              sx={{ 
                mt: 1, 
                opacity: 0.7,
                fontSize: '0.7rem'
              }}
            >
              Tap anywhere to dismiss
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Fade>
  );
};
