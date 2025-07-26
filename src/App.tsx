import { useRef, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { 
  Box, 
  Paper, 
  IconButton, 
  Typography,
  CircularProgress,
  Chip,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff,
  CheckCircle
} from '@mui/icons-material';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';


// Advanced Screen Model Component
function ScreenModel() {
  const { selectedModel, texture, imageRotation, imageScale, brightness, contrast, saturation } = useStore();
  const { modelPath } = selectedModel;
  const { scene } = useGLTF(modelPath);
  const clonedScene = scene.clone();

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach(mat => {
            if (mat instanceof THREE.MeshStandardMaterial) {
              if (texture) {
                mat.map = texture;
                mat.map.rotation = imageRotation * (Math.PI / 180);
                mat.map.flipY = false;
                mat.onBeforeCompile = (shader) => {
                  shader.uniforms.brightness = { value: brightness };
                  shader.uniforms.contrast = { value: contrast };
                  shader.uniforms.saturation = { value: saturation };
                  shader.fragmentShader = `
                    uniform float brightness;
                    uniform float contrast;
                    uniform float saturation;
                    ${shader.fragmentShader}
                  `.replace(
                    'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
                    `
                    vec3 finalColor = outgoingLight;
                    finalColor = (finalColor - 0.5) * contrast + 0.5;
                    finalColor += brightness - 1.0;
                    vec3 gray = vec3(dot(finalColor, vec3(0.299, 0.587, 0.114)));
                    finalColor = mix(gray, finalColor, saturation);
                    gl_FragColor = vec4(finalColor, diffuseColor.a);
                    `
                  );
                };
              } else {
                mat.map = null;
              }
              mat.needsUpdate = true;
            }
          });
        } else if (child.material instanceof THREE.MeshStandardMaterial) {
          if (texture) {
            child.material.map = texture;
            child.material.map.rotation = imageRotation * (Math.PI / 180);
            child.material.map.flipY = false;
            child.material.onBeforeCompile = (shader) => {
              shader.uniforms.brightness = { value: brightness };
              shader.uniforms.contrast = { value: contrast };
              shader.uniforms.saturation = { value: saturation };
              shader.fragmentShader = `
                uniform float brightness;
                uniform float contrast;
                uniform float saturation;
                ${shader.fragmentShader}
              `.replace(
                'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
                `
                vec3 finalColor = outgoingLight;
                finalColor = (finalColor - 0.5) * contrast + 0.5;
                finalColor += brightness - 1.0;
                vec3 gray = vec3(dot(finalColor, vec3(0.299, 0.587, 0.114)));
                finalColor = mix(gray, finalColor, saturation);
                gl_FragColor = vec4(finalColor, diffuseColor.a);
                `
              );
            };
          } else {
            child.material.map = null;
          }
          child.material.needsUpdate = true;
        }
      }
    });
  }, [texture, imageRotation, clonedScene, brightness, contrast, saturation]);

  return (
    <primitive 
      object={clonedScene} 
      scale={[imageScale, imageScale, imageScale]} 
      position={[0, 0, 0]} 
      rotation={[0, 0, 0]}
    />
  );
}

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

  const { settings, previewAsUser } = useAdminStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = createTheme({
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: { main: '#1976d2' },
      secondary: { main: '#dc004e' },
    },
  });
  const admin = isAdminView();

  // Camera controls logic
  const allowCameraControls = selectedModel && getAllowCameraControls(selectedModel.value);
  const showCameraControls = (!admin && allowCameraControls && showControls) || (admin && previewAsUser && allowCameraControls && showControls);
  const showCameraToggle = (!admin && allowCameraControls) || (admin && previewAsUser && allowCameraControls);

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
        import('notistack').then(({ enqueueSnackbar }) => {
          enqueueSnackbar(
            `Image must be ${requiredDimensions.width}x${requiredDimensions.height} pixels for this model.`,
            { variant: 'error' }
          );
        });
      }
    };
    img.src = uploadedImage;
  }, [uploadedImage, selectedModel, setUploadedImage]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default' }}>
        <Sidebar />
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Header onToggleTheme={toggleTheme} isDark={isDark} />
          <Box sx={{ flex: 1, p: 2, position: 'relative' }}>
            <Paper 
              elevation={3} 
              sx={{ 
                width: '100%', 
                height: '100%', 
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 2
              }}
            >
              <Canvas 
                gl={{ preserveDrawingBuffer: true }}
                camera={{ position: cameraPosition, fov: 45 }} 
                style={{ width: '100%', height: '100%' }}
                ref={canvasRef}
              >
                <Suspense fallback={null}>
                  <Environment preset={lightingPreset.value as any} />
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[5, 5, 5]} intensity={1.2} />
                  <pointLight position={[-5, -5, -5]} intensity={0.8} />
                  <ScreenModel />
                  {/* Camera controls based on admin settings, per-model, and preview-as-user */}
                  {showCameraControls && (
                    <OrbitControls
                      enablePan={true}
                      enableZoom={true}
                      enableRotate={true}
                      minDistance={3}
                      maxDistance={15}
                      maxPolarAngle={Math.PI * 0.8}
                      minPolarAngle={Math.PI * 0.2}
                    />
                  )}
                </Suspense>
              </Canvas>
              {isLoading && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'rgba(0, 0, 0, 0.7)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 10
                  }}
                >
                  <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <CircularProgress size={24} />
                    <Typography>Loading texture...</Typography>
                  </Paper>
                </Box>
              )}
              {/* Camera Controls Toggle (users and preview-as-user only, if allowed) */}
              {showCameraToggle && (
              <IconButton
                onClick={() => setShowControls(!showControls)}
                sx={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  bgcolor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(4px)',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 1)'
                  }
                }}
              >
                {showControls ? <VisibilityOff /> : <Visibility />}
              </IconButton>
              )}
              {uploadedImage && (
                <Chip
                  icon={<CheckCircle />}
                  label="Texture Loaded"
                  color="success"
                  sx={{
                    position: 'absolute',
                    bottom: 16,
                    left: 16,
                    bgcolor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(4px)'
                  }}
                />
              )}
            </Paper>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
