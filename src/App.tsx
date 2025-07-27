import React, { useRef, useEffect } from 'react';
import { Box, Paper, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ScreenModel } from './components/ScreenModel';
import useStore from './store/useStore';
import { useAdminStore } from './store/adminStore';
import { AdvancedCameraController } from '@/services/cameraController';
import {
  shouldShowHeader,
  canUseCameraControls,
  getCanvasPadding,
  getCanvasBackground,
  getCanvasElevation,
  getCameraConstraints,
} from './lib/authUtils';

function isAdminView() {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('admin') === '1';
}

function App() {
  const {
    isDark,
    toggleTheme,
    isLoading,
    uploadedImage,
    cameraPosition,
    lightingPreset,
    showControls,
    setShowControls,
    selectedModel,
    setUploadedImage,
    getAllowCameraControls,
  } = useStore();

  const { 
    settings, 
    previewAsUser, 
    isAdminAuthenticated,
    isUserAuthenticated 
  } = useAdminStore();
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = createTheme({
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: { main: '#1976d2' },
      secondary: { main: '#dc004e' },
    },
  });
  
  const isAdminMode = isAdminView() || isAdminAuthenticated;
  const isUserMode = isUserAuthenticated && !isAdminAuthenticated;

  // Camera controls logic using new auth utilities
  const allowCameraControls = selectedModel && getAllowCameraControls(selectedModel.value);
  const canUseControls = canUseCameraControls(
    isAdminAuthenticated,
    isUserAuthenticated,
    allowCameraControls,
    settings.allowUserCameraControls
  );
  const showCameraControls = canUseControls && showControls;
  const showCameraToggle = canUseControls;

  // Validate image dimensions on upload
  useEffect(() => {
    if (!uploadedImage || !selectedModel) return;
    const img = new window.Image();
    img.onload = () => {
      const { width, height } = img;
      const { requiredDimensions } = selectedModel;
      if (
        width !== requiredDimensions.width ||
        height !== requiredDimensions.height
      ) {
        setUploadedImage(null);
        // Note: This validation is now handled by the SmartValidationService
        // The dynamic import is kept for backward compatibility
        // import('notistack').then(({ enqueueSnackbar }) => {
        //   enqueueSnackbar(
        //     `Image must be ${requiredDimensions.width}x${requiredDimensions.height} pixels for this model.`,
        //     { variant: 'error' }
        //   );
        // });
      }
    };
    img.src = uploadedImage;
  }, [uploadedImage, selectedModel, setUploadedImage]);

  // Lighting setup based on preset - Enhanced for brighter, more even illumination
  const getLightingSetup = () => {
    switch (lightingPreset.value) {
      case 'studio':
        return {
          ambient: { intensity: 0.8, color: '#ffffff' },
          directional: { intensity: 1.5, color: '#ffffff', position: [3, 3, 3] as [number, number, number] },
          point: { intensity: 1.0, color: '#ffffff', position: [-3, 2, -3] as [number, number, number] }
        };
      case 'sunset':
        return {
          ambient: { intensity: 0.6, color: '#ff7f50' },
          directional: { intensity: 1.3, color: '#ff6b35', position: [2, 2, 4] as [number, number, number] },
          point: { intensity: 0.8, color: '#ff8c42', position: [-2, 1, -2] as [number, number, number] }
        };
      case 'night':
        return {
          ambient: { intensity: 0.4, color: '#1a1a2e' },
          directional: { intensity: 1.0, color: '#4a90e2', position: [1, 1, 2] as [number, number, number] },
          point: { intensity: 0.6, color: '#7b68ee', position: [-1, 0, -1] as [number, number, number] }
        };
      case 'dramatic':
        return {
          ambient: { intensity: 0.5, color: '#2c2c2c' },
          directional: { intensity: 1.8, color: '#ffffff', position: [6, 6, 6] as [number, number, number] },
          point: { intensity: 0.7, color: '#ff4444', position: [-6, -6, -6] as [number, number, number] }
        };
      default:
        return {
          ambient: { intensity: 0.8, color: '#ffffff' },
          directional: { intensity: 1.5, color: '#ffffff', position: [3, 3, 3] as [number, number, number] },
          point: { intensity: 1.0, color: '#ffffff', position: [-3, 2, -3] as [number, number, number] }
        };
    }
  };

  const lighting = getLightingSetup();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default' }}>
        {/* Sidebar - Always visible for users, enhanced for admins */}
        <Sidebar />
        
        {/* Main Content Area */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Header - Only show for authenticated users */}
          {shouldShowHeader(isAdminAuthenticated, isUserAuthenticated) && (
            <Header onToggleTheme={toggleTheme} isDark={isDark} />
          )}
          
          {/* 3D Canvas Area */}
          <Box sx={{ 
            flex: 1, 
            p: getCanvasPadding(isAdminAuthenticated, isUserAuthenticated), 
            position: 'relative',
            bgcolor: getCanvasBackground(isAdminAuthenticated, isUserAuthenticated)
          }}>
            <Paper 
              elevation={getCanvasElevation(isAdminAuthenticated, isUserAuthenticated)} 
              sx={{ 
                width: '100%', 
                height: '100%', 
                position: 'relative',
                overflow: 'hidden',
                borderRadius: isAdminMode ? 2 : 0,
                border: isAdminMode ? '1px solid' : 'none',
                borderColor: 'divider'
              }}
            >
              <Canvas 
                gl={{ preserveDrawingBuffer: true }}
                camera={{ position: cameraPosition, fov: 45 }} 
                style={{ width: '100%', height: '100%' }}
                ref={canvasRef}
              >
                <Suspense fallback={null}>
                  {/* Custom lighting setup instead of Environment */}
                  <ambientLight 
                    intensity={lighting.ambient.intensity} 
                    color={lighting.ambient.color} 
                  />
                  <directionalLight 
                    position={lighting.directional.position} 
                    intensity={lighting.directional.intensity}
                    color={lighting.directional.color}
                  />
                  <pointLight 
                    position={lighting.point.position} 
                    intensity={lighting.point.intensity}
                    color={lighting.point.color}
                  />
                  
                  {/* 3D Model will be rendered here */}
                  {selectedModel && <ScreenModel />}
                  
                  {/* Camera controls - Enhanced for different user types */}
                  {showCameraControls && (
                    <OrbitControls
                      enablePan={true}
                      enableZoom={true}
                      enableRotate={true}
                      {...getCameraConstraints(isAdminAuthenticated, isUserAuthenticated)}
                      maxPolarAngle={Math.PI * 0.8}
                      minPolarAngle={Math.PI * 0.2}
                    />
                  )}
                </Suspense>
              </Canvas>
              
              {/* Admin Mode Overlay */}
              {isAdminMode && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    zIndex: 1000,
                  }}
                >
                  {/* Admin Status Indicator */}
                  <Paper
                    sx={{
                      p: 1,
                      bgcolor: 'error.main',
                      color: 'white',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: 'success.main',
                        animation: 'pulse 2s infinite',
                      }}
                    />
                    <Box sx={{ fontSize: '0.75rem', fontWeight: 'bold' }}>
                      ADMIN MODE
                    </Box>
                  </Paper>
                  
                  {/* Camera Controls Toggle for Admin */}
                  <Paper
                    sx={{
                      p: 1,
                      bgcolor: 'rgba(0,0,0,0.7)',
                      color: 'white',
                      borderRadius: 1,
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                    }}
                    onClick={() => setShowControls(!showControls)}
                  >
                    <Box sx={{ fontSize: '0.75rem', textAlign: 'center' }}>
                      {showControls ? 'Hide' : 'Show'} Controls
                    </Box>
                  </Paper>
                </Box>
              )}
              
              {/* Loading Overlay */}
              {isLoading && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                  }}
                >
                  <Box
                    sx={{
                      p: 3,
                      bgcolor: 'background.paper',
                      borderRadius: 2,
                      boxShadow: 3,
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        border: '3px solid',
                        borderColor: 'primary.main',
                        borderTopColor: 'transparent',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                      }}
                    />
                  </Box>
                </Box>
              )}
            </Paper>
          </Box>
        </Box>
      </Box>
      
      {/* Global Styles for Animations */}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </ThemeProvider>
  );
}

export default App;
