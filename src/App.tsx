import React, { useRef, useEffect, useState } from 'react';
import { ACESFilmicToneMapping, ReinhardToneMapping, SRGBColorSpace, PCFSoftShadowMap } from 'three';
import { Box, Paper, CssBaseline, ThemeProvider, createTheme, IconButton, Typography } from '@mui/material';
import { Info } from '@mui/icons-material';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { Suspense, lazy } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ScreenModel } from './components/ScreenModel';
import { FirebaseProvider } from './components/FirebaseProvider';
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
  getSidebarWidth,
  getUserCameraPosition,
  getAdminCameraPosition,
} from './lib/authUtils';

// Camera adjustment component
function CameraAdjuster() {
  const { camera, size: viewportSize } = useThree();
  const { modelSize } = useStore();
  const { isAdminAuthenticated } = useAdminStore();

  useEffect(() => {
    if (!modelSize) return;

    const fovRadians = (camera.fov * Math.PI) / 180;
    const aspect = camera.aspect || viewportSize.width / viewportSize.height || 1;

    const halfHeight = modelSize.y / 2;
    const halfWidth = modelSize.x / 2;

    const distanceForHeight = halfHeight / Math.tan(fovRadians / 2);
    const distanceForWidth = halfWidth / (Math.tan(fovRadians / 2) * aspect);
    const baseDistance = Math.max(distanceForHeight, distanceForWidth);

    // Smart clamp: keep close but avoid clipping and excessive perspective distortion
    const minDistance = Math.max(0.8, Math.min(1.2, Math.max(modelSize.x, modelSize.y) * 0.18));
    const maxDistance = Math.max(modelSize.x, modelSize.y) * 1.2;

    // Target the model's center height (we ground at y=0 in ScreenModel)
    const targetY = halfHeight;

    if (isAdminAuthenticated) {
      const distance = Math.min(Math.max(baseDistance * 0.50, minDistance), maxDistance);
      camera.position.set(0, targetY, distance);
    } else {
      const distance = Math.min(Math.max(baseDistance * 0.16, minDistance), maxDistance);
      camera.position.set(0, targetY, distance);
    }

    camera.lookAt(0, targetY, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }, [camera, viewportSize.width, viewportSize.height, modelSize, isAdminAuthenticated]);

  return null;
}

function isAdminView() {
  if (typeof window === 'undefined') return false;
  // Hidden admin URL: either use query ?admin=1 or path /admin
  const params = new URLSearchParams(window.location.search);
  if (params.get('admin') === '1') return true;
  return window.location.pathname.toLowerCase().startsWith('/admin');
}

function AppContent() {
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

  // Mobile swipe gesture handling
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null);
  const [performanceMode, setPerformanceMode] = useState(false);

  const minSwipeDistance = 50;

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

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);

    if (isHorizontalSwipe && Math.abs(distanceX) > minSwipeDistance) {
      if (distanceX > 0) {
        // Swipe left - could be used for next model
        console.log('Swipe left detected');
      } else {
        // Swipe right - could be used for previous model
        console.log('Swipe right detected');
      }
    }
  };

  const { 
    settings, 
    previewAsUser, 
    isAdminAuthenticated,
    isUserAuthenticated
  } = useAdminStore();

  // Elevate to admin when accessed via hidden URL (?admin=1 or /admin)
  useEffect(() => {
    if (isAdminView() && !isAdminAuthenticated) {
      // Only auto-elevate on admin URL if we are in the same tab/session
      useAdminStore.setState({ isAdminAuthenticated: true, isUserAuthenticated: false });
    }
  }, [isAdminAuthenticated]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = createTheme({
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: { main: '#1976d2' },
      secondary: { main: '#dc004e' },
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
      },
      h2: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 600,
      },
      h3: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 600,
      },
      h4: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
      },
      h5: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
      },
      h6: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
      },
      body1: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 400,
      },
      body2: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 400,
      },
      button: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
        textTransform: 'none',
      },
      caption: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 400,
      },
      overline: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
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
          },
        },
      },
    },
  });
  
  const isAdminMode = isAdminView() || isAdminAuthenticated;
  const isUserMode = isUserAuthenticated && !isAdminAuthenticated;

  // Camera controls logic using simplified auth utilities
  const allowCameraControls = selectedModel && getAllowCameraControls(selectedModel.value);
  const canUseControls = canUseCameraControls(isAdminAuthenticated, isUserAuthenticated);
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
  const BRIGHTNESS_BOOST = 1.0;
  const AMBIENT_SCALE = 0.30; // keep ambient low to avoid wash-out

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      <Box sx={{ 
        display: 'flex', 
        height: '100vh', 
        bgcolor: 'background.default',
        flexDirection: { xs: 'column', md: 'row' } // Stack vertically on mobile
      }}>
        {/* Sidebar - Responsive layout */}
        <Box sx={{ 
          width: { xs: '100%', md: getSidebarWidth(isAdminAuthenticated, isUserAuthenticated) },
          height: { xs: 'auto', md: '100vh' },
          order: { xs: 2, md: 1 } // Show sidebar after canvas on mobile
        }}>
          <Sidebar />
        </Box>
        
        {/* Main Content Area */}
        <Box sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          order: { xs: 1, md: 2 } // Show canvas first on mobile
        }}>
          {/* Header - Only show for admin users */}
          {shouldShowHeader(isAdminAuthenticated, isUserAuthenticated) && (
            <Header onToggleTheme={toggleTheme} isDark={isDark} />
          )}
          
          {/* 3D Canvas Area */}
          <Box sx={{ 
            flex: 1, 
            p: { xs: 1, sm: getCanvasPadding(isAdminAuthenticated, isUserAuthenticated) }, 
            position: 'relative',
            bgcolor: getCanvasBackground(isAdminAuthenticated, isUserAuthenticated),
            minHeight: { xs: '60vh', md: 'auto' } // Ensure minimum height on mobile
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
                gl={{ 
                   alpha: false,
                  preserveDrawingBuffer: true,
                  toneMapping: ACESFilmicToneMapping,
                  outputColorSpace: SRGBColorSpace,
                }}
                 onCreated={({ gl }) => {
                   gl.toneMapping = ReinhardToneMapping;
                   gl.toneMappingExposure = 1.0;
                  gl.shadowMap.enabled = true;
                  gl.shadowMap.type = PCFSoftShadowMap;
                  // @ts-ignore - property exists at runtime
                  gl.physicallyCorrectLights = true;
                   gl.setClearColor('#ffffff', 1);
                }}
                camera={{ 
                  position: isAdminAuthenticated ? getAdminCameraPosition() : getUserCameraPosition(), 
                  fov: 45,
                  near: 0.1,
                  far: 1000
                }}
                style={{ width: '100%', height: '100%' }}
                ref={canvasRef}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                <Suspense fallback={null}>
                  {/* Camera adjustment for optimal framing */}
                  <CameraAdjuster />
                  {/* Force white background for renders */}
                  <color attach="background" args={["#ffffff"]} />
                  
                  {/* Custom lighting setup instead of Environment */}
                  <ambientLight 
                    intensity={lighting.ambient.intensity * AMBIENT_SCALE} 
                    color={lighting.ambient.color} 
                  />
                  <directionalLight 
                    castShadow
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
                  {selectedModel && <ScreenModel />}

                  <ContactShadows
                    position={[0, 0.001, 0]}
                    opacity={0.25}
                    scale={20}
                    blur={1.6}
                    far={6}
                    resolution={1024}
                    color="#000000"
                  />
                  
                  {/* Camera controls - Only for admins */}
                  {showCameraControls && (
                    <OrbitControls
                      enablePan={true}
                      enableZoom={true}
                      enableRotate={true}
                      {...getCameraConstraints(isAdminAuthenticated, isUserAuthenticated)}
                      maxPolarAngle={Math.PI * 0.8}
                      minPolarAngle={Math.PI * 0.2}
                      enableDamping={true}
                      dampingFactor={0.05}
                      rotateSpeed={window.innerWidth < 768 ? 0.5 : 1}
                      zoomSpeed={window.innerWidth < 768 ? 0.5 : 1}
                      panSpeed={window.innerWidth < 768 ? 0.5 : 1}
                      minDistance={0.5}
                      maxDistance={20}
                      target={[0, 0, 0]}
                    />
                  )}
                </Suspense>
              </Canvas>
              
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
                      borderRadius: 1,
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
                  
                  {/* Camera Controls Toggle for Admin */}
                  <Paper
                    sx={{
                      p: { xs: 0.5, sm: 1 },
                      bgcolor: 'rgba(0,0,0,0.7)',
                      color: 'white',
                      borderRadius: 1,
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                    }}
                    onClick={() => setShowControls(!showControls)}
                  >
                    <Box sx={{ 
                      fontSize: { xs: '0.6rem', sm: '0.75rem' }, 
                      textAlign: 'center' 
                    }}>
                      {showControls ? 'Hide' : 'Show'} {window.innerWidth < 600 ? '' : 'Controls'}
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
                      borderRadius: 2,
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
  return (
    <FirebaseProvider>
      <AppContent />
    </FirebaseProvider>
  );
}

export default App;
