import React, { useRef, useEffect, useState } from 'react';
import { ACESFilmicToneMapping, ReinhardToneMapping, SRGBColorSpace, PCFSoftShadowMap } from 'three';
import { Box, Paper, CssBaseline, ThemeProvider, createTheme, IconButton, Typography } from '@mui/material';
import { Info } from '@mui/icons-material';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { CameraCoordinates } from './components/CameraCoordinates';
import { CameraTracker } from './components/CameraTracker';
import { Suspense, lazy } from 'react';
import { Sidebar } from './components/Sidebar';
import { ScreenModel } from './components/ScreenModel';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminAuthPage } from './components/AdminAuthPage';
import { useResponsive } from './hooks/useResponsive';
import { useTouchGestures } from './hooks/useTouchGestures';
import { responsiveStyles } from './utils/responsiveStyles';

import useStore from './store/useStore';
import { useAdminStore } from './store/adminStore';
import { AdvancedCameraController } from '@/services/cameraController';
import {
  canUseCameraControls,
  getCanvasPadding,
  getCanvasBackground,
  getCanvasElevation,
  getCameraConstraints,
  getSidebarWidth,
  getUserCameraPosition,
} from './lib/authUtils';

// Camera adjustment component
function CameraAdjuster({ cameraFOVRef }: { cameraFOVRef: React.MutableRefObject<number> }) {
  const { camera, size: viewportSize } = useThree();
  const { modelSize, selectedModel } = useStore();
  const { isAdminAuthenticated } = useAdminStore();

  useEffect(() => {
    if (!modelSize || !selectedModel) return;

    // Use advanced dynamic camera positioning
    const modelUrl = selectedModel.modelPath;
    const autoCamera = AdvancedCameraController.getAutoCenteredCamera(modelUrl, modelSize, isAdminAuthenticated);

    // Apply dynamic camera positioning with perfect centering
    const [targetX, targetY, targetZ] = autoCamera.target;
    const [posX, posY, posZ] = autoCamera.position;

    // Set camera position and target for perfect centering
    camera.position.set(posX, posY, posZ);
    camera.lookAt(targetX, targetY, targetZ);

    // Set specific rotation for each model to match debug info requirements
    if (modelUrl.includes('4 x 3 Banner.glb')) {
      // 4x3 Banner: Rotation: X:-2° Y:1° Z:0°
      camera.rotation.set(
        -2 * Math.PI / 180, // X: -2 degrees to radians
        1 * Math.PI / 180,  // Y: 1 degree to radians
        0                  // Z: 0 degrees
      );
    } else if (modelUrl.includes('Pop-up Banner.glb')) {
      // Pop-up Banner: Rotation: X:0° Y:0° Z:0°
      camera.rotation.set(0, 0, 0);
    } else if (modelUrl.includes('Table.glb')) {
      // Table: Rotation: X:-12° Y:1° Z:0°
      camera.rotation.set(
        -12 * Math.PI / 180, // X: -12 degrees to radians
        1 * Math.PI / 180,   // Y: 1 degree to radians
        0                   // Z: 0 degrees
      );
    }

    // Update camera FOV if needed (only for PerspectiveCamera)
    if ('fov' in camera && camera.fov !== autoCamera.fov) {
      camera.fov = autoCamera.fov;
      camera.updateProjectionMatrix();
    }

    // Update FOV ref for debug display
    cameraFOVRef.current = 'fov' in camera ? camera.fov : 45;

    // Ensure camera matrix is updated for perfect centering
    camera.updateMatrixWorld();
    camera.updateMatrix();

    console.log('Camera centered for model:', selectedModel.name, {
      position: [posX, posY, posZ],
      target: [targetX, targetY, targetZ],
      fov: autoCamera.fov,
      modelSize: modelSize.toArray()
    });
  }, [camera, modelSize, selectedModel, isAdminAuthenticated]);

  return null;
}

function isAdminView() {
  if (typeof window === 'undefined') return false;
  // Hidden admin URL: either use query ?admin=1 or path /admin
  const params = new URLSearchParams(window.location.search);
  const adminParam = params.get('admin');
  const isAdminPath = window.location.pathname.toLowerCase().startsWith('/admin');

  if (adminParam === '1') {
    return true;
  }
  if (isAdminPath) {
    return true;
  }
  return false;
}

function AppContent() {
  // Admin view mode: 'dashboard' or 'viewer'
  const [adminViewMode, setAdminViewMode] = useState<'dashboard' | 'viewer'>('dashboard');

  const {
    isLoading,
    uploadedImage,
    cameraPosition,
    lightingPreset,
    showControls,
    setShowControls,
    selectedModel,
    setUploadedImage,
    getAllowCameraControls,
    modelSize,
  } = useStore();

  // Enhanced responsive and touch handling
  const responsive = useResponsive();
  const [performanceMode, setPerformanceMode] = useState(false);

  // Enhanced touch gestures
  const touchGestures = useTouchGestures({
    minSwipeDistance: 50,
    onSwipeLeft: () => {
      console.log('Swipe left detected - could be used for next model');
    },
    onSwipeRight: () => {
      console.log('Swipe right detected - could be used for previous model');
    },
    onDoubleTap: () => {
      console.log('Double tap detected - could be used for reset camera');
    },
    onPinch: (scale) => {
      console.log('Pinch detected with scale:', scale);
    },
  });

  // Mobile performance optimization
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // App is in background, reduce performance
        setPerformanceMode(true);
      } else {
        // App is visible, restore performance
        setPerformanceMode(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Cleanup touch gestures on unmount
  useEffect(() => {
    return () => {
      touchGestures.cleanup();
    };
  }, [touchGestures]);

  const { 
    settings, 
    previewAsUser, 
    isAdminAuthenticated,
    isUserAuthenticated
  } = useAdminStore();

  const [showCoordinates, setShowCoordinates] = useState(false);
  const [cameraCoords, setCameraCoords] = useState({
    position: [-0.05, -0.31, 1.84] as [number, number, number],
    rotation: [1, 0, 0] as [number, number, number],
    target: [0, 0, 0] as [number, number, number],
    fov: 45
  });

  // Animation state
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [modelRotation, setModelRotation] = useState(0);

  // Camera FOV reference for debug display
  const cameraFOVRef = useRef(45);

  // Show admin login when visiting admin URL but not authenticated
  useEffect(() => {
    if (isAdminView() && !isAdminAuthenticated) {
      console.log('Admin URL detected, showing login form');
      // Don't auto-authenticate, show login form instead
    }
  }, [isAdminAuthenticated]);

  // Auto-authenticate as guest user for non-admin users
  useEffect(() => {
    if (!isAdminAuthenticated && !isUserAuthenticated) {
      // Automatically create guest user for regular users
      useAdminStore.getState().createGuestUser();
    }
  }, [isAdminAuthenticated, isUserAuthenticated]);


  // Animation loop
  useEffect(() => {
    if (!isAnimating) return;

    const animate = () => {
      setModelRotation(prev => (prev + (0.01 * animationSpeed)) % (2 * Math.PI));
    };

    const interval = setInterval(animate, 16); // ~60fps
    return () => clearInterval(interval);
  }, [isAnimating, animationSpeed]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webGLCanvas, setWebGLCanvas] = useState<HTMLCanvasElement | null>(null);
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  // Monitor canvas readiness
  useEffect(() => {
    if (webGLCanvas && !isCanvasReady) {
      // Double check canvas is properly initialized
      const checkCanvasReady = () => {
        if (webGLCanvas.width > 0 && webGLCanvas.height > 0) {
          setIsCanvasReady(true);
          console.log('Canvas is ready for video export');
        } else {
          // Canvas not ready yet, try again in a moment
          setTimeout(checkCanvasReady, 100);
        }
      };
      checkCanvasReady();
    } else if (!webGLCanvas && isCanvasReady) {
      // Canvas became unavailable, reset ready state
      setIsCanvasReady(false);
      console.log('Canvas became unavailable');
    }
  }, [webGLCanvas, isCanvasReady]);

  const theme = createTheme({
    palette: {
      mode: 'light', // Default to light theme
      primary: { main: '#1976d2' },
      secondary: { main: '#dc004e' },
    },
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 960,
        lg: 1280,
        xl: 1920,
      },
    },
          typography: {
        fontFamily: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif'
        ].join(','),
        h1: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: '1.5rem',
        },
        h2: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: '1.25rem',
        },
        h3: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: '1.125rem',
        },
        h4: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          fontSize: '1rem',
        },
        h5: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          fontSize: '0.875rem',
        },
        h6: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          fontSize: '0.75rem',
        },
        body1: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: '0.875rem',
        },
        body2: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: '0.75rem',
        },
        button: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          textTransform: 'none',
          fontSize: '0.75rem',
        },
        caption: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: '0.625rem',
        },
        overline: {
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          fontSize: '0.625rem',
        },
      },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontFamily: 'Inter, sans-serif',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            textRendering: 'optimizeLegibility',
            margin: 0,
            padding: 0,
            overflowX: 'hidden',
          },
          '*': {
            boxSizing: 'border-box',
          },
        },
      },
              MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: 8,
              textTransform: 'none',
              fontWeight: 500,
              minHeight: 36,
              padding: '6px 12px',
            },
          },
        },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  });
  
  const isAdminMode = isAdminView() || isAdminAuthenticated;
  const isUserMode = isUserAuthenticated && !isAdminAuthenticated;

  // Camera controls logic using simplified auth utilities
  const allowCameraControls = selectedModel && getAllowCameraControls(selectedModel.value);
  const canUseControls = canUseCameraControls(isAdminAuthenticated, isUserAuthenticated, selectedModel);
  const showCameraControls = canUseControls && showControls;
  const showCameraToggle = canUseControls;

  // Validate image dimensions on upload
  useEffect(() => {
    if (!uploadedImage || !selectedModel) return;
    const img = new window.Image();
    img.onload = () => {
      const { width, height } = img;
      const { requiredDimensions } = selectedModel;
      console.log('Image dimensions:', width, 'x', height);
      console.log('Required dimensions:', requiredDimensions.width, 'x', requiredDimensions.height);
      // Temporarily disable dimension validation to test texture application
      // if (
      //   width !== requiredDimensions.width ||
      //   height !== requiredDimensions.height
      // ) {
      //   setUploadedImage(null);
      //   // Note: This validation is now handled by the SmartValidationService
      //   // The dynamic import is kept for backward compatibility
      //   // import('notistack').then(({ enqueueSnackbar }) => {
      //   //   enqueueSnackbar(
      //   //     `Image must be ${requiredDimensions.width}x${requiredDimensions.height} pixels for this model.`,
      //   //     { variant: 'error' }
      //   //   );
      //   // });
      // }
    };
    img.src = uploadedImage;
  }, [uploadedImage, selectedModel, setUploadedImage]);

  // Enhanced lighting setup for bright, even illumination facing the 3D object
  const getLightingSetup = () => {
    switch (lightingPreset.value) {
      case 'studio':
        return {
          ambient: { intensity: 2.5, color: '#ffffff' },
          directional: { intensity: 4.0, color: '#ffffff', position: [0, 2, 4] as [number, number, number] },
          point: { intensity: 3.0, color: '#ffffff', position: [-3, 1, 3] as [number, number, number] },
          fill: { intensity: 2.8, color: '#ffffff', position: [3, 1, 3] as [number, number, number] },
          backlight: { intensity: 2.0, color: '#ffffff', position: [0, 0, -2] as [number, number, number] },
          frontFill: { intensity: 3.5, color: '#ffffff', position: [0, 0, 5] as [number, number, number] }
        };
      case 'sunset':
        return {
          ambient: { intensity: 2.0, color: '#ff7f50' },
          directional: { intensity: 3.5, color: '#ff6b35', position: [0, 2, 4] as [number, number, number] },
          point: { intensity: 2.5, color: '#ff8c42', position: [-3, 1, 3] as [number, number, number] },
          fill: { intensity: 2.3, color: '#ffd700', position: [3, 1, 3] as [number, number, number] },
          backlight: { intensity: 1.5, color: '#ffd700', position: [0, 0, -2] as [number, number, number] },
          frontFill: { intensity: 3.0, color: '#ffd700', position: [0, 0, 5] as [number, number, number] }
        };
      case 'night':
        return {
          ambient: { intensity: 1.8, color: '#1a1a2e' },
          directional: { intensity: 3.2, color: '#4a90e2', position: [0, 2, 4] as [number, number, number] },
          point: { intensity: 2.2, color: '#7b68ee', position: [-3, 1, 3] as [number, number, number] },
          fill: { intensity: 2.0, color: '#4a90e2', position: [3, 1, 3] as [number, number, number] },
          backlight: { intensity: 1.3, color: '#4a90e2', position: [0, 0, -2] as [number, number, number] },
          frontFill: { intensity: 2.8, color: '#4a90e2', position: [0, 0, 5] as [number, number, number] }
        };
      case 'dramatic':
        return {
          ambient: { intensity: 2.0, color: '#2c2c2c' },
          directional: { intensity: 4.5, color: '#ffffff', position: [0, 2, 5] as [number, number, number] },
          point: { intensity: 3.0, color: '#ff4444', position: [-4, 1, 4] as [number, number, number] },
          fill: { intensity: 2.5, color: '#ffffff', position: [4, 1, 4] as [number, number, number] },
          backlight: { intensity: 2.0, color: '#ffffff', position: [0, 0, -3] as [number, number, number] },
          frontFill: { intensity: 3.5, color: '#ffffff', position: [0, 0, 6] as [number, number, number] }
        };
      default:
        return {
          ambient: { intensity: 2.5, color: '#ffffff' },
          directional: { intensity: 4.0, color: '#ffffff', position: [0, 2, 4] as [number, number, number] },
          point: { intensity: 3.0, color: '#ffffff', position: [-3, 1, 3] as [number, number, number] },
          fill: { intensity: 2.8, color: '#ffffff', position: [3, 1, 3] as [number, number, number] },
          backlight: { intensity: 2.0, color: '#ffffff', position: [0, 0, -2] as [number, number, number] },
          frontFill: { intensity: 3.5, color: '#ffffff', position: [0, 0, 5] as [number, number, number] }
        };
    }
  };

  const lighting = getLightingSetup();
  const BRIGHTNESS_BOOST = 0.5;
  const AMBIENT_SCALE = 0.30; // keep ambient low to avoid wash-out

  // Show AdminAuthPage for admin URLs when not authenticated
  if (isAdminView() && !isAdminAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AdminAuthPage />
      </ThemeProvider>
    );
  }

  // Show AdminDashboard for authenticated admins
  if (isAdminAuthenticated && adminViewMode === 'dashboard') {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AdminDashboard
          onView3D={() => setAdminViewMode('viewer')}
        />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box sx={{
        display: 'flex',
        height: '100vh',
        bgcolor: 'background.default',
        flexDirection: { xs: 'column', lg: 'row' }, // Stack vertically on mobile and tablet
        overflow: 'hidden',
        // Enhanced mobile support
        ...responsiveStyles.mobile.safeArea,
        ...responsiveStyles.mobile.gestureArea,
      }}>
        {/* Sidebar - Enhanced mobile responsive */}
        <Box sx={{
          width: { xs: '100%', lg: 320 },
          height: { xs: 'auto', lg: '100vh' },
          maxHeight: { xs: '40vh', sm: '45vh', md: '50vh', lg: '100vh' },
          order: { xs: 2, lg: 1 }, // Show sidebar after canvas on mobile/tablet
          flexShrink: 0,
          zIndex: 10,
          display: { xs: 'block', lg: 'block' }, // Always show sidebar
          // Enhanced mobile styling
          borderBottom: { xs: '1px solid', lg: 'none' },
          borderColor: { xs: 'var(--sidebar-border)', lg: 'transparent' },
          ...responsiveStyles.mobile.sidebar,
        }}>
          <Sidebar
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            animationSpeed={animationSpeed}
            setAnimationSpeed={setAnimationSpeed}
            webGLCanvas={webGLCanvas}
            isCanvasReady={isCanvasReady}
            onBackToDashboard={isAdminAuthenticated ? () => setAdminViewMode('dashboard') : undefined}
          />
        </Box>
        
        {/* Main Content Area - Enhanced mobile layout */}
        <Box sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          order: { xs: 1, lg: 2 }, // Show canvas first on mobile/tablet
          minHeight: 0, // Allow flex shrinking
          // Enhanced mobile support
          ...responsiveStyles.mobile.gestureArea,
        }}>

          
          {/* 3D Canvas Area - Enhanced mobile experience */}
          <Box sx={{ 
            flex: 1, 
            p: { xs: 0.25, sm: 0.5, md: getCanvasPadding(isAdminAuthenticated, isUserAuthenticated) }, 
            position: 'relative',
            bgcolor: getCanvasBackground(isAdminAuthenticated, isUserAuthenticated),
            minHeight: { xs: '50vh', sm: '45vh', md: 'auto' }, // Better mobile height
            display: 'flex',
            flexDirection: 'column',
            // Enhanced mobile support
            ...responsiveStyles.mobile.gestureArea,
          }}>
            <Paper
              elevation={getCanvasElevation(isAdminAuthenticated, isUserAuthenticated)}
              sx={{
                width: '100%',
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: { xs: 1, sm: 2, md: 3 }, // More rounded corners
                border: '2px solid',
                borderColor: 'var(--sidebar-border)',
                // Enhanced mobile styling
                ...responsiveStyles.mobile.gestureArea,
              }}
            >
              <Canvas
                gl={{
                   alpha: false,
                  preserveDrawingBuffer: true,
                  toneMapping: ACESFilmicToneMapping,
                  outputColorSpace: SRGBColorSpace,
                }}
                 onCreated={({ gl }) => {
                   gl.toneMapping = ReinhardToneMapping;
                   gl.toneMappingExposure = 1.0;
                  gl.shadowMap.enabled = !isAdminAuthenticated; // Disable shadows for admin
                  gl.shadowMap.type = PCFSoftShadowMap;
                  // @ts-ignore - property exists at runtime
                  gl.physicallyCorrectLights = true;
                   gl.setClearColor('#ffffff', 1);

                   // Capture the WebGL canvas for video export
                   setWebGLCanvas(gl.domElement);
                }}
                camera={{ 
                  position: getUserCameraPosition(selectedModel), // Same position for both admin and users
                  fov: selectedModel?.value === 'banner-4x3' ? 40 : 45,
                  near: 0.1,
                  far: 1000
                }}
                style={{ width: '100%', height: '100%' }}
                ref={canvasRef}
                onTouchStart={touchGestures.handleTouchStart}
                onTouchMove={touchGestures.handleTouchMove}
                onTouchEnd={touchGestures.handleTouchEnd}
                onTouchCancel={touchGestures.handleTouchCancel}
              >
                <Suspense fallback={null}>
                  {/* Camera adjustment for optimal framing */}
                  <CameraAdjuster cameraFOVRef={cameraFOVRef} />
                  {/* Force white background for renders */}
                  <color attach="background" args={["#ffffff"]} />
                  
                  {/* Custom lighting setup instead of Environment */}
                  <ambientLight 
                    intensity={lighting.ambient.intensity * AMBIENT_SCALE} 
                    color={lighting.ambient.color} 
                  />
                  <directionalLight 
                    castShadow={!isAdminAuthenticated} // Disable shadow casting for admin
                    position={lighting.directional.position} 
                    intensity={lighting.directional.intensity * BRIGHTNESS_BOOST}
                    color={lighting.directional.color}
                    shadow-bias={-0.0001}
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                  />
                  <pointLight 
                    position={lighting.point.position} 
                    intensity={lighting.point.intensity * BRIGHTNESS_BOOST}
                    color={lighting.point.color}
                  />
                  <pointLight 
                    position={lighting.fill.position} 
                    intensity={lighting.fill.intensity * BRIGHTNESS_BOOST}
                    color={lighting.fill.color}
                  />
                  <pointLight 
                    position={lighting.backlight.position} 
                    intensity={lighting.backlight.intensity * BRIGHTNESS_BOOST}
                    color={lighting.backlight.color}
                  />
                  <pointLight 
                    position={lighting.frontFill.position} 
                    intensity={lighting.frontFill.intensity * BRIGHTNESS_BOOST}
                    color={lighting.frontFill.color}
                  />
                  
                  {/* 3D Model will be rendered here */}
                  {selectedModel && (
                    <group rotation={[0, modelRotation, 0]}>
                      <ScreenModel />
                    </group>
                  )}

                  {/* ContactShadows removed for 4x3 Banner - no floor shadow */}
                  
                  {/* Camera controls - Only for admins and table stand users */}
                  {showCameraControls && (
                    <OrbitControls
                      {...getCameraConstraints(isAdminAuthenticated, isUserAuthenticated, selectedModel)}
                      maxPolarAngle={Math.PI * 0.8}
                      minPolarAngle={Math.PI * 0.2}
                      enableDamping={true}
                      dampingFactor={0.05}
                      rotateSpeed={window.innerWidth < 768 ? 0.5 : 1}
                      zoomSpeed={window.innerWidth < 768 ? 0.5 : 1}
                      panSpeed={window.innerWidth < 768 ? 0.5 : 1}
                      minDistance={0.5}
                      maxDistance={20}
                      target={selectedModel?.value === 'banner-4x3' ? [0, 0.7, 0] : ['popup-banner', 'table'].includes(selectedModel?.value) ? [0, 0, 0] : (modelSize ? [0, modelSize.y * 0.5, 0] : [0, 0, 0])}
                    />
                  )}
                  
                  {/* Camera Tracker for coordinates */}
                  {showCoordinates && (
                    <CameraTracker
                      onCameraUpdate={(position, rotation, target) => {
                        // Use current FOV from ref (updated when camera changes)
                        setCameraCoords({ position, rotation, target, fov: cameraFOVRef.current });
                      }}
                    />
                  )}
                </Suspense>
              </Canvas>
              
              {/* Camera Coordinates Debug Display */}
              <CameraCoordinates
                isVisible={showCoordinates}
                cameraPosition={cameraCoords.position}
                cameraRotation={cameraCoords.rotation}
                cameraTarget={cameraCoords.target}
                cameraFOV={cameraCoords.fov || 45}
                isAdmin={isAdminAuthenticated}
                selectedModel={selectedModel}
                showControls={showControls}
                modelSize={modelSize?.toArray()}
                onCameraUpdate={(position, rotation, target) => {
                  // Update camera position, rotation, and target
                  // Note: Camera updates are handled by the CameraAdjuster component
                  setCameraCoords({ position, rotation, target, fov: cameraFOVRef.current });
                }}
              />
              

              
              {/* Admin Mode Overlay */}
              {isAdminMode && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: { xs: 8, sm: 16 },
                    right: { xs: 8, sm: 16 },
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    zIndex: 1000,
                  }}
                >
                  {/* Admin Status Indicator */}
                  <Paper
                    sx={{
                      p: { xs: 0.5, sm: 1 },
                      bgcolor: 'error.main',
                      color: 'white',
                      borderRadius: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: { xs: 0.5, sm: 1 },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 6, sm: 8 },
                        height: { xs: 6, sm: 8 },
                        borderRadius: '50%',
                        bgcolor: 'success.main',
                        animation: 'pulse 2s infinite',
                      }}
                    />
                    <Box sx={{ 
                      fontSize: { xs: '0.6rem', sm: '0.75rem' }, 
                      fontWeight: 'bold',
                      display: { xs: 'none', sm: 'block' }
                    }}>
                      ADMIN MODE
                    </Box>
                    <Box sx={{ 
                      fontSize: '0.6rem', 
                      fontWeight: 'bold',
                      display: { xs: 'block', sm: 'none' }
                    }}>
                      ADMIN
                    </Box>
                  </Paper>
                  

                  
                  {/* Coordinates Debug Toggle */}
                  <Paper
                    sx={{
                      p: { xs: 0.5, sm: 1 },
                      bgcolor: 'rgba(0,0,0,0.7)',
                      color: 'white',
                      borderRadius: 0,
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                    }}
                    onClick={() => setShowCoordinates(!showCoordinates)}
                  >
                    <Box sx={{
                      fontSize: { xs: '0.6rem', sm: '0.75rem' },
                      textAlign: 'center'
                    }}>
                      {showCoordinates ? 'Hide' : 'Show'} {window.innerWidth < 600 ? '' : 'Coords'}
                    </Box>
                  </Paper>

                  {/* Logout Button */}
                  <Paper
                    sx={{
                      p: { xs: 0.5, sm: 1 },
                      bgcolor: 'error.main',
                      color: 'white',
                      borderRadius: 0,
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'error.dark' },
                    }}
                    onClick={async () => {
                      try {
                        await useAdminStore.getState().logout();
                        import('notistack').then(({ enqueueSnackbar }) => {
                          enqueueSnackbar('Logged out successfully', { variant: 'success' });
                        });
                        // Redirect to main application
                        window.location.href = '/3d/';
                      } catch (error) {
                        import('notistack').then(({ enqueueSnackbar }) => {
                          enqueueSnackbar('Error logging out', { variant: 'error' });
                        });
                      }
                    }}
                  >
                    <Box sx={{
                      fontSize: { xs: '0.6rem', sm: '0.75rem' },
                      textAlign: 'center',
                      fontWeight: 'bold'
                    }}>
                      LOGOUT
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
                      p: { xs: 2, sm: 3 },
                      bgcolor: 'background.paper',
                      borderRadius: 2,
                      boxShadow: 3,
                      maxWidth: { xs: '90%', sm: 'auto' }
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 32, sm: 40 },
                        height: { xs: 32, sm: 40 },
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

              {/* Mobile Help Button */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: { xs: 16, md: 'auto' },
                  left: { xs: 16, md: 'auto' },
                  top: { xs: 'auto', md: 'auto' },
                  zIndex: 1000,
                  display: { xs: 'block', md: 'none' }
                }}
              >
                <IconButton
                  sx={{
                    bgcolor: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                    width: 48,
                    height: 48,
                  }}
                  onClick={() => {
                    import('notistack').then(({ enqueueSnackbar }) => {
                      enqueueSnackbar('Upload an image and select a model to get started', { 
                        variant: 'info',
                        autoHideDuration: 4000
                      });
                    });
                  }}
                >
                  <Info sx={{ fontSize: 20 }} />
                </IconButton>
              </Box>

              {/* Mobile Gesture Indicator */}
              {!useStore.getState().uploadedImage && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1000,
                    display: { xs: 'block', md: 'none' },
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.7)',
                    pointerEvents: 'none'
                  }}
                >
                  <Box sx={{ 
                    fontSize: '3rem', 
                    mb: 1,
                    opacity: 0.5,
                    animation: 'pulse 2s infinite'
                  }}>
                    👆
                  </Box>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    Upload an image to get started
                  </Typography>
                </Box>
              )}

              {/* Mobile Success Animation */}
              {useStore.getState().uploadedImage && useStore.getState().selectedModel && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: { xs: 16, sm: 24 },
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 1000,
                    display: { xs: 'block', md: 'none' },
                    animation: 'slideDown 0.5s ease-out'
                  }}
                >
                  <Paper
                    sx={{
                      p: { xs: 1, sm: 1.5 },
                      bgcolor: 'success.main',
                      color: 'white',
                      borderRadius: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                    }}
                  >
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        bgcolor: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        animation: 'bounce 0.6s ease-in-out'
                      }}
                    >
                      ✓
                    </Box>
                    <Typography variant="body2" fontWeight="medium">
                      Ready to Generate!
                    </Typography>
                  </Paper>
                </Box>
              )}
            </Paper>
          </Box>
        </Box>
      </Box>
      
      {/* Global Styles for Animations and Mobile Optimizations */}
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
          
          @keyframes slideDown {
            from { 
              transform: translateX(-50%) translateY(-100%);
              opacity: 0;
            }
            to { 
              transform: translateX(-50%) translateY(0);
              opacity: 1;
            }
          }
          
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateY(0);
            }
            40% {
              transform: translateY(-10px);
            }
            60% {
              transform: translateY(-5px);
            }
          }

          @keyframes pulse {
            0%, 100% {
              opacity: 1;
              transform: scale(1);
            }
            50% {
              opacity: 0.8;
              transform: scale(1.02);
            }
          }
          
          @keyframes slideUp {
            from {
              transform: translateY(20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          
          @keyframes progressPulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.7;
            }
          }
          
          @keyframes rotate {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(180deg);
            }
          }
          
          /* Mobile optimizations */
          @media (max-width: 768px) {
            input, select, textarea {
              font-size: 16px !important;
            }
            
            .MuiSlider-root {
              touch-action: pan-x;
            }
            
            .MuiButton-root {
              touch-action: manipulation;
            }
            
            /* Prevent zoom on input focus */
            input:focus, select:focus, textarea:focus {
              font-size: 16px !important;
            }
          }
          
          /* Touch-friendly button hover states */
          @media (hover: none) and (pointer: coarse) {
            .MuiButton-root:hover {
              background-color: inherit !important;
            }
          }
          
          /* Mobile-specific optimizations */
          @media (max-width: 768px) {
            /* Prevent text selection on buttons */
            .MuiButton-root {
              -webkit-touch-callout: none;
              -webkit-user-select: none;
              -khtml-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }
            
            /* Smooth scrolling for mobile */
            * {
              -webkit-overflow-scrolling: touch;
            }
            
            /* Better touch targets */
            .MuiChip-root {
              min-height: 32px;
            }
            
            /* Prevent zoom on double tap */
            .MuiSlider-root {
              touch-action: pan-x;
            }
          }
        `}
      </style>


    </ThemeProvider>
  );
}

function App() {
  return <AppContent />;
}

export default App;
