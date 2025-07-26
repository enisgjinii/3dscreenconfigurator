import React, { useRef, useState, Suspense, useCallback, useEffect } from 'react';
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

// Advanced Screen Model Component
function ScreenModel({ 
  texture, 
  rotation, 
  scale = 1, 
  brightness = 1,
  contrast = 1,
  saturation = 1 
}: { 
  texture: THREE.Texture | null; 
  rotation: number;
  scale?: number;
  brightness?: number;
  contrast?: number;
  saturation?: number;
}) {
  const { scene } = useGLTF('/Screen.glb');
  const clonedScene = scene.clone();

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach(mat => {
            if (mat instanceof THREE.MeshStandardMaterial) {
              if (texture) {
                mat.map = texture;
                // Apply rotation to the texture itself
                mat.map.rotation = rotation * (Math.PI / 180);
                mat.map.flipY = false;
              } else {
                mat.map = null;
              }
              mat.needsUpdate = true;
            }
          });
        } else if (child.material instanceof THREE.MeshStandardMaterial) {
          if (texture) {
            child.material.map = texture;
            // Apply rotation to the texture itself
            child.material.map.rotation = rotation * (Math.PI / 180);
            child.material.map.flipY = false;
          } else {
            child.material.map = null;
          }
          child.material.needsUpdate = true;
        }
      }
    });
  }, [texture, rotation, clonedScene]);

  return (
    <primitive 
      object={clonedScene} 
      scale={[scale, scale, scale]} 
      position={[0, 0, 0]} 
      rotation={[0, 0, 0]}
    />
  );
}

// History management for undo/redo
interface HistoryState {
  image: string | null;
  rotation: number;
  scale: number;
  brightness: number;
  contrast: number;
  saturation: number;
}

const MODEL_OPTIONS = [
  { label: 'Screen Display', value: 'screen' },
];

const LIGHTING_PRESETS = [
  { label: 'Studio', value: 'studio' },
  { label: 'Sunset', value: 'sunset' },
  { label: 'Night', value: 'night' },
  { label: 'Dramatic', value: 'dramatic' },
];

const EXPORT_FORMATS = [
  { label: 'PNG', value: 'png' },
  { label: 'JPEG', value: 'jpeg' },
  { label: 'WebP', value: 'webp' },
];

function App() {
  // Core state
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState(MODEL_OPTIONS[0]);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [isDark, setIsDark] = useState(false);
  
  // Image processing state
  const [imageRotation, setImageRotation] = useState(0);
  const [imageScale, setImageScale] = useState(1);
  const [brightness, setBrightness] = useState(1);
  const [contrast, setContrast] = useState(1);
  const [saturation, setSaturation] = useState(1);
  
  // Camera and lighting state
  const [cameraPosition] = useState<[number, number, number]>([0, 0, 8]);
  const [lightingPreset, setLightingPreset] = useState(LIGHTING_PRESETS[0]);
  const [showControls, setShowControls] = useState(true);
  const [exportFormat, setExportFormat] = useState(EXPORT_FORMATS[0]);
  const [exportQuality, setExportQuality] = useState(0.9);
  
  // History state
  const [history, setHistory] = useState<HistoryState[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Create theme based on dark mode
  const theme = createTheme({
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  });

  // Toggle theme
  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  // Save state to history
  const saveToHistory = useCallback((newState: Partial<HistoryState>) => {
    const currentState = {
      image: uploadedImage,
      rotation: imageRotation,
      scale: imageScale,
      brightness,
      contrast,
      saturation,
      ...newState
    };
    
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(currentState);
      return newHistory.slice(-20); // Keep last 20 states
    });
    setHistoryIndex(prev => Math.min(prev + 1, 19));
  }, [uploadedImage, imageRotation, imageScale, brightness, contrast, saturation, historyIndex]);

  // Load texture when image is uploaded
  useEffect(() => {
    if (uploadedImage) {
      setIsLoading(true);
      const loader = new THREE.TextureLoader();
      loader.load(uploadedImage, (tex) => {
        setTexture(tex);
        setIsLoading(false);
        saveToHistory({ image: uploadedImage });
      }, undefined, () => {
        setIsLoading(false);
      });
    }
  }, [uploadedImage, saveToHistory]);

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle drag and drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setUploadedImage(event.target?.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  // Undo/Redo functions
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleUndo = () => {
    if (canUndo) {
      const prevState = history[historyIndex - 1];
      setHistoryIndex(prev => prev - 1);
      applyHistoryState(prevState);
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      const nextState = history[historyIndex + 1];
      setHistoryIndex(prev => prev + 1);
      applyHistoryState(nextState);
    }
  };

  const applyHistoryState = (state: HistoryState) => {
    setUploadedImage(state.image);
    setImageRotation(state.rotation);
    setImageScale(state.scale);
    setBrightness(state.brightness);
    setContrast(state.contrast);
    setSaturation(state.saturation);
  };

  // Download rendered image
  const handleDownload = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = `screen-render.${exportFormat.value}`;
      link.href = canvas.toDataURL(`image/${exportFormat.value}`, exportQuality);
      link.click();
    }
  };

  // Clear texture
  const handleClearTexture = () => {
    setUploadedImage(null);
    setTexture(null);
    setImageRotation(0);
    setImageScale(1);
    setBrightness(1);
    setContrast(1);
    setSaturation(1);
    
    saveToHistory({
      image: null,
      rotation: 0,
      scale: 1,
      brightness: 1,
      contrast: 1,
      saturation: 1
    });
  };

  // Handle rotation changes
  const handleRotationChange = (newRotation: number) => {
    setImageRotation(newRotation);
    saveToHistory({ rotation: newRotation });
  };

  // Handle scale changes
  const handleScaleChange = (newScale: number) => {
    setImageScale(newScale);
    saveToHistory({ scale: newScale });
  };

  // Handle brightness changes
  const handleBrightnessChange = (newBrightness: number) => {
    setBrightness(newBrightness);
    saveToHistory({ brightness: newBrightness });
  };

  // Handle contrast changes
  const handleContrastChange = (newContrast: number) => {
    setContrast(newContrast);
    saveToHistory({ contrast: newContrast });
  };

  // Handle saturation changes
  const handleSaturationChange = (newSaturation: number) => {
    setSaturation(newSaturation);
    saveToHistory({ saturation: newSaturation });
  };

  // Handle model changes
  const handleModelChange = (value: string) => {
    const model = MODEL_OPTIONS.find(m => m.value === value);
    if (model) setSelectedModel(model);
  };

  // Handle lighting changes
  const handleLightingChange = (value: string) => {
    const preset = LIGHTING_PRESETS.find(p => p.value === value);
    if (preset) setLightingPreset(preset);
  };

  // Handle export format changes
  const handleExportFormatChange = (value: string) => {
    const format = EXPORT_FORMATS.find(f => f.value === value);
    if (format) setExportFormat(format);
  };

  // Handle export quality changes
  const handleExportQualityChange = (quality: number) => {
    setExportQuality(quality);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default' }}>
        <Sidebar
          uploadedImage={uploadedImage}
          selectedModel={selectedModel}
          imageRotation={imageRotation}
          imageScale={imageScale}
          brightness={brightness}
          contrast={contrast}
          saturation={saturation}
          lightingPreset={lightingPreset}
          exportFormat={exportFormat}
          exportQuality={exportQuality}
          isLoading={isLoading}
          canUndo={canUndo}
          canRedo={canRedo}
          dragActive={dragActive}
          onImageUpload={handleImageUpload}
          onDrag={handleDrag}
          onDrop={handleDrop}
          onClearTexture={handleClearTexture}
          onRotationChange={handleRotationChange}
          onScaleChange={handleScaleChange}
          onBrightnessChange={handleBrightnessChange}
          onContrastChange={handleContrastChange}
          onSaturationChange={handleSaturationChange}
          onModelChange={handleModelChange}
          onLightingChange={handleLightingChange}
          onExportFormatChange={handleExportFormatChange}
          onExportQualityChange={handleExportQualityChange}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onDownload={handleDownload}
          fileInputRef={fileInputRef}
          MODEL_OPTIONS={MODEL_OPTIONS}
          LIGHTING_PRESETS={LIGHTING_PRESETS}
          EXPORT_FORMATS={EXPORT_FORMATS}
        />
        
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
                camera={{ position: cameraPosition as [number, number, number], fov: 45 }} 
                style={{ width: '100%', height: '100%' }}
                ref={canvasRef}
              >
                <Suspense fallback={null}>
                  <Environment preset={lightingPreset.value as any} />
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[5, 5, 5]} intensity={1.2} />
                  <pointLight position={[-5, -5, -5]} intensity={0.8} />
                  <ScreenModel 
                    texture={texture} 
                    rotation={imageRotation}
                    scale={imageScale}
                    brightness={brightness}
                    contrast={contrast}
                    saturation={saturation}
                  />
                  {showControls && (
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

              {/* Camera Controls Toggle */}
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

              {/* Info Panel */}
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
