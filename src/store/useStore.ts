import { create } from 'zustand';
import * as THREE from 'three';
import { useAdminStore } from './adminStore';
import { SmartImageProcessor, ImageAnalysis, ImageOptimization } from '@/services/imageProcessor';
import { AdvancedCameraController, CameraPreset } from '@/services/cameraController';
import { SmartValidationService, ValidationResult } from '@/services/validationService';
import { enqueueSnackbar } from 'notistack';
import PDFRenderer from '@/services/pdfRenderer';
import AdvancedPDFProcessor from '@/services/advancedPDFProcessor';
import PDFTextureOptimizer from '@/services/pdfTextureOptimizer';

interface HistoryState {
  image: string | null;
  rotation: number;
  scale: number;
  brightness: number;
  contrast: number;
  saturation: number;
}

interface AppState {
  // Core state
  uploadedImage: string | null;
  setUploadedImage: (image: string | null) => void;
  selectedModel: any;
  setSelectedModel: (modelValue: string) => void;
  texture: THREE.Texture | null;
  setTexture: (texture: THREE.Texture | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  dragActive: boolean;
  setDragActive: (active: boolean) => void;
  isDark: boolean;
  toggleTheme: () => void;

  // Advanced features state
  imageAnalysis: ImageAnalysis | null;
  validationResult: ValidationResult | null;
  cameraPresets: CameraPreset[];
  currentCameraPreset: string;
  isImageOptimizing: boolean;
  optimizationResult: ImageOptimization | null;
  
  // PDF state
  pdfPageNumber: number;
  setPdfPageNumber: (pageNumber: number) => void;
  pdfTotalPages: number;
  setPdfTotalPages: (totalPages: number) => void;

  // Image processing state
  imageRotation: number;
  setImageRotation: (rotation: number) => void;
  imageScale: number;
  setImageScale: (scale: number) => void;
  brightness: number;
  setBrightness: (brightness: number) => void;
  contrast: number;
  setContrast: (contrast: number) => void;
  saturation: number;
  setSaturation: (saturation: number) => void;
  
  // Self-illumination state
  selfIllumination: number;
  setSelfIllumination: (intensity: number) => void;

  // Camera and lighting state
  cameraPosition: [number, number, number];
  lightingPreset: any;
  setLightingPreset: (presetValue: string) => void;
  showControls: boolean;
  setShowControls: (show: boolean) => void;
  exportFormat: any;
  setExportFormat: (formatValue: string) => void;
  exportQuality: number;
  setExportQuality: (quality: number) => void;
  
  // Model size state for camera positioning
  modelSize: THREE.Vector3 | null;
  setModelSize: (size: THREE.Vector3) => void;
  
  // Mesh highlighting state
  highlightedMesh: string | null;
  setHighlightedMesh: (meshName: string | null) => void;
  
  // Mesh visibility state
  hiddenMeshes: string[];
  setHiddenMeshes: (meshes: string[]) => void;
  toggleMeshVisibility: (meshName: string) => void;

  // History state
  history: HistoryState[];
  historyIndex: number;
  saveToHistory: (newState: Partial<HistoryState>) => void;
  handleUndo: () => void;
  handleRedo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  applyHistoryState: (state: HistoryState) => void;

  // Advanced Actions
  handleImageUpload: (file: File) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleDownload: (canvas: HTMLCanvasElement | null) => void;
  handleClearTexture: () => void;
  analyzeImage: (file: File) => Promise<void>;
  validateImage: (file: File) => Promise<void>;
  optimizeImage: (file: File) => Promise<void>;
  switchCameraPreset: (presetId: string) => Promise<void>;
  autoOptimizeImage: (file: File) => Promise<void>;
  handlePDFUpload: (file: File, pageNumber?: number, quality?: 'low' | 'medium' | 'high' | 'ultra') => Promise<void>;

  // Synced admin data
  getActiveModels: () => any[];
  getSettings: () => any;
  getAllowCameraControls: (modelValue: string) => boolean;
}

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

const useStore = create<AppState>((set, get) => {
  // Get models from admin store (static/active concept removed)
  const getActiveModels = () => {
    const adminStore = useAdminStore.getState();
    const allModels = [...adminStore.models];
    console.log('getModels called:', {
      modelsCount: allModels.length,
    });
    return allModels;
  };

  const activeModels = getActiveModels();
  const defaultModel = activeModels.length > 0 ? activeModels[0] : null;

  return {
    // Core state initialization
    uploadedImage: null,
    selectedModel: defaultModel,
    texture: null,
    isLoading: false,
    dragActive: false,
    isDark: false,

    // Advanced features state initialization
    imageAnalysis: null,
    validationResult: null,
    cameraPresets: AdvancedCameraController.getPresets(),
    currentCameraPreset: 'head-height',
    isImageOptimizing: false,
    optimizationResult: null,

    // PDF state initialization
    pdfPageNumber: 1,
    pdfTotalPages: 1,

    // Image processing state initialization
    imageRotation: 0,
    imageScale: 1, // Reset to 1 since we're only centering, not auto-scaling
    brightness: 1,
    contrast: 1,
    saturation: 1,
    selfIllumination: 0.3, // Default self-illumination for brighter, clearer images

    // Camera and lighting state initialization
    cameraPosition: [0, 1, 5], // Head height positioning for better viewing angle
    lightingPreset: LIGHTING_PRESETS[0],
    showControls: true,
    exportFormat: EXPORT_FORMATS[0],
    exportQuality: 0.9,
    modelSize: null,
    highlightedMesh: null,
    hiddenMeshes: [],

    // History state initialization
    history: [],
    historyIndex: -1,

    // Setters and actions
    setUploadedImage: (image) => {
      console.log('setUploadedImage called with:', image ? 'image data' : 'null');
      set({ uploadedImage: image });
      if (image) {
        set({ isLoading: true });
        const loader = new THREE.TextureLoader();
        loader.load(
          image,
          (tex) => {
            console.log('Texture loaded successfully:', tex);
            set({ texture: tex, isLoading: false });
            get().saveToHistory({ image });
            enqueueSnackbar('Texture loaded successfully!', { variant: 'success' });
          },
          undefined,
          () => {
            console.error('Failed to load texture');
            set({ isLoading: false });
            enqueueSnackbar('Failed to load texture.', { variant: 'error' });
          }
        );
      } else {
        console.log('Clearing texture');
        set({ texture: null });
      }
    },
    setSelectedModel: (modelValue) => {
      const activeModels = getActiveModels();
      const model = activeModels.find((m: { value: string; }) => m.value === modelValue);
      if (model) set({ selectedModel: model });
    },
    setTexture: (texture) => set({ texture }),
    setIsLoading: (loading) => set({ isLoading: loading }),
    setDragActive: (active) => set({ dragActive: active }),
    toggleTheme: () => set((state) => ({ isDark: !state.isDark })),

    setImageRotation: (rotation) => {
      set({ imageRotation: rotation });
      get().saveToHistory({ rotation });
    },
    setImageScale: (scale) => {
      set({ imageScale: scale });
      get().saveToHistory({ scale });
    },
    setBrightness: (brightness) => {
      set({ brightness });
      get().saveToHistory({ brightness });
    },
    setContrast: (contrast) => {
      set({ contrast });
      get().saveToHistory({ contrast });
    },
    setSaturation: (saturation) => {
      set({ saturation });
      get().saveToHistory({ saturation });
    },

    setSelfIllumination: (intensity) => {
      set({ selfIllumination: intensity });
    },

    setPdfPageNumber: (pageNumber) => {
      set({ pdfPageNumber: pageNumber });
    },

    setPdfTotalPages: (totalPages) => {
      set({ pdfTotalPages: totalPages });
    },

    setLightingPreset: (presetValue) => {
      const preset = LIGHTING_PRESETS.find((p: { value: string; }) => p.value === presetValue);
      if (preset) set({ lightingPreset: preset });
    },
    setShowControls: (show) => set({ showControls: show }),
    setExportFormat: (formatValue) => {
      const format = EXPORT_FORMATS.find((f: { value: string; }) => f.value === formatValue);
      if (format) set({ exportFormat: format });
    },
    setExportQuality: (quality) => set({ exportQuality: quality }),
    setModelSize: (size) => set({ modelSize: size }),
    setHighlightedMesh: (meshName) => set({ highlightedMesh: meshName }),
    setHiddenMeshes: (meshes) => set({ hiddenMeshes: meshes }),
    toggleMeshVisibility: (meshName) => set((state) => ({
      hiddenMeshes: state.hiddenMeshes.includes(meshName)
        ? state.hiddenMeshes.filter(name => name !== meshName)
        : [...state.hiddenMeshes, meshName]
    })),
    
    saveToHistory: (newState) => {
      const { uploadedImage, imageRotation, imageScale, brightness, contrast, saturation, history, historyIndex } = get();
      const currentState: HistoryState = {
        image: uploadedImage,
        rotation: imageRotation,
        scale: imageScale,
        brightness,
        contrast,
        saturation,
        ...newState,
      };

      set((state) => {
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        newHistory.push(currentState);
        const finalHistory = newHistory.slice(-20); // Keep last 20 states
        return { 
          history: finalHistory, 
          historyIndex: finalHistory.length - 1 
        };
      });
    },

    applyHistoryState: (state: HistoryState) => {
      set({
        uploadedImage: state.image,
        imageRotation: state.rotation,
        imageScale: state.scale,
        brightness: state.brightness,
        contrast: state.contrast,
        saturation: state.saturation,
      });
      // Re-create texture from image URL
      if (state.image) {
        set({ isLoading: true });
        const loader = new THREE.TextureLoader();
        loader.load(state.image, 
          (tex) => set({ texture: tex, isLoading: false }),
          undefined,
          () => set({ isLoading: false })
        );
      } else {
        set({ texture: null });
      }
    },

    handleUndo: () => {
      const { history, historyIndex } = get();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        const prevState = history[newIndex];
        get().applyHistoryState(prevState);
        set({ historyIndex: newIndex });
      }
    },

    handleRedo: () => {
      const { history, historyIndex } = get();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        const nextState = history[newIndex];
        get().applyHistoryState(nextState);
        set({ historyIndex: newIndex });
      }
    },

    canUndo: () => get().historyIndex > 0,
    canRedo: () => get().historyIndex < get().history.length - 1,
    
    handleImageUpload: async (file) => {
      console.log('handleImageUpload called with file:', file);
      if (file) {
        if (file.type.startsWith('image/')) {
          console.log('Processing image file:', file.type);
          const reader = new FileReader();
          reader.onload = (event) => {
            console.log('FileReader onload triggered');
            const dataUrl = event.target?.result as string;
            const img = new Image();
            img.onload = () => {
              const selectedModel = get().selectedModel;
              if (selectedModel?.requiredDimensions) {
                const reqW = selectedModel.requiredDimensions.width;
                const reqH = selectedModel.requiredDimensions.height;
                const actualW = img.width;
                const actualH = img.height;
                const reqRatio = reqW / reqH;
                const actualRatio = actualW / actualH;

                // Enforce exact size and ratio from administrator settings
                if (actualW !== reqW || actualH !== reqH) {
                  enqueueSnackbar(`Image must be exactly ${reqW}×${reqH}px to fit this model.`, { variant: 'error', autoHideDuration: 5000 });
                  return;
                }

                if (Math.abs(actualRatio - reqRatio) > 0.001) {
                  enqueueSnackbar(`Invalid aspect ratio. Expected ${(reqRatio).toFixed(2)}.`, { variant: 'error' });
                  return;
                }
              }

              get().setUploadedImage(dataUrl);
            };
            img.onerror = () => {
              enqueueSnackbar('Failed to load image for validation.', { variant: 'error' });
              get().setUploadedImage(dataUrl);
            };
            img.src = dataUrl;
          };
          reader.onerror = (error) => {
            console.error('FileReader error:', error);
          };
          reader.readAsDataURL(file);
        } else if (file.type === 'application/pdf') {
          console.log('Processing PDF file');
          // Use the new PDF handler
          await get().handlePDFUpload(file);
        } else {
          console.log('Unsupported file type:', file.type);
          enqueueSnackbar('Please upload an image or PDF file.', { variant: 'error' });
        }
      }
    },

    handleDrop: (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      set({ dragActive: false });
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (file.type.startsWith('image/') || file.type === 'application/pdf') {
          get().handleImageUpload(file);
        }
      }
    },

    handleDownload: (canvas) => {
      if (canvas) {
        const { exportFormat, exportQuality } = get();
        const link = document.createElement('a');
        link.download = `screen-render.${exportFormat.value}`;
        link.href = canvas.toDataURL(`image/${exportFormat.value}`, exportQuality);
        link.click();
        enqueueSnackbar('Render downloaded!', { variant: 'success' });
      } else {
        enqueueSnackbar('Could not find canvas to download.', { variant: 'error' });
      }
    },

    handleClearTexture: () => {
      set({
        uploadedImage: null,
        texture: null,
        imageRotation: 0,
        imageScale: 1,
        brightness: 1,
        contrast: 1,
        saturation: 1,
        imageAnalysis: null,
        validationResult: null,
        optimizationResult: null,
      });
      get().saveToHistory({
        image: null,
        rotation: 0,
        scale: 1,
        brightness: 1,
        contrast: 1,
        saturation: 1,
      });
      enqueueSnackbar('Image cleared.', { variant: 'info' });
    },

    // Advanced Actions
    analyzeImage: async (file: File) => {
      try {
        set({ isLoading: true });
        const analysis = await SmartImageProcessor.analyzeImage(file);
        set({ imageAnalysis: analysis });
        enqueueSnackbar('Image analysis completed!', { variant: 'success' });
      } catch (error) {
        enqueueSnackbar('Image analysis failed.', { variant: 'error' });
      } finally {
        set({ isLoading: false });
      }
    },

    validateImage: async (file: File) => {
      try {
        set({ isLoading: true });
        const validation = await SmartValidationService.validateFile(file);
        set({ validationResult: validation });
        
        if (validation.isValid) {
          enqueueSnackbar('Image validation passed!', { variant: 'success' });
        } else {
          enqueueSnackbar(`Validation failed: ${validation.errors[0]}`, { variant: 'error' });
        }
      } catch (error) {
        enqueueSnackbar('Image validation failed.', { variant: 'error' });
      } finally {
        set({ isLoading: false });
      }
    },

    optimizeImage: async (file: File) => {
      try {
        set({ isImageOptimizing: true });
        const optimization = await SmartImageProcessor.optimizeForRendering(file);
        set({ optimizationResult: optimization });
        
        if (optimization.optimizationApplied) {
          enqueueSnackbar(`Image optimized! Size reduced by ${((1 - optimization.compressionRatio) * 100).toFixed(1)}%`, { variant: 'success' });
        } else {
          enqueueSnackbar('Image is already optimized.', { variant: 'info' });
        }
      } catch (error) {
        enqueueSnackbar('Image optimization failed.', { variant: 'error' });
      } finally {
        set({ isImageOptimizing: false });
      }
    },

    switchCameraPreset: async (presetId: string) => {
      try {
        await AdvancedCameraController.switchToPreset(presetId);
        set({ currentCameraPreset: presetId });
        enqueueSnackbar('Camera preset switched!', { variant: 'success' });
      } catch (error) {
        enqueueSnackbar('Failed to switch camera preset.', { variant: 'error' });
      }
    },

    autoOptimizeImage: async (file: File) => {
      try {
        set({ isImageOptimizing: true });
        
        // Analyze, validate, and optimize in sequence
        await get().analyzeImage(file);
        await get().validateImage(file);
        await get().optimizeImage(file);
        
        enqueueSnackbar('Auto-optimization completed!', { variant: 'success' });
      } catch (error) {
        enqueueSnackbar('Auto-optimization failed.', { variant: 'error' });
      } finally {
        set({ isImageOptimizing: false });
      }
    },

    handlePDFUpload: async (file: File, pageNumber: number = 1, quality?: 'low' | 'medium' | 'high' | 'ultra') => {
      try {
        set({ isLoading: true });
        
        // Get total pages first
        const totalPages = await PDFRenderer.getPDFPages(file);
        set({ pdfTotalPages: totalPages });
        
        // Validate page number
        if (pageNumber < 1 || pageNumber > totalPages) {
          pageNumber = 1;
        }
        set({ pdfPageNumber: pageNumber });
        
        // Get current selected model for optimal processing
        const { selectedModel } = get();
        const modelType = selectedModel?.value || 'screen';
        
        // Use advanced PDF texture optimizer for best results
        const PDFTextureOptimizer = (await import('@/services/pdfTextureOptimizer')).default;
        const AdvancedPDFProcessor = (await import('@/services/advancedPDFProcessor')).default;
        
        // Get optimal processing options for the selected model
        const processingOptions = AdvancedPDFProcessor.getOptimalOptionsForModel(modelType);
        const textureOptions = PDFTextureOptimizer.getOptimalTextureSettings(modelType);
        
        // Allow quality override if provided
        const finalProcessingOptions = {
          ...processingOptions,
          ...(quality && { quality }), // Override quality if provided
        };
        
        // Create optimized texture using the advanced optimizer
        const optimizedResult = await PDFTextureOptimizer.createOptimizedTexture(
          file, 
          pageNumber, 
          finalProcessingOptions,
          textureOptions
        );
        
        // Set the processed image and optimized texture
        set({ 
          uploadedImage: optimizedResult.dataURL,
          texture: optimizedResult.texture,
          isLoading: false 
        });
        
        // Save to history
        get().saveToHistory({ image: optimizedResult.dataURL });
        
        // Show detailed success message
        const { metadata } = optimizedResult;
        const processingTimeMs = metadata.processingTime.toFixed(0);
        const memoryUsageMB = (metadata.processedWidth * metadata.processedHeight * 4 / (1024 * 1024)).toFixed(1);
        
        enqueueSnackbar(
          `PDF page ${pageNumber}/${totalPages} optimized! (${processingTimeMs}ms, ${memoryUsageMB}MB)`, 
          { variant: 'success', autoHideDuration: 5000 }
        );
        
        // Log detailed processing info
        console.log('PDF Processing Complete:', {
          metadata,
          textureInfo: PDFTextureOptimizer.getTextureInfo(optimizedResult.texture),
          compressionRatio: `${(metadata.compressionRatio * 100).toFixed(1)}%`,
          qualityUsed: metadata.quality,
        });
        
      } catch (error) {
        set({ isLoading: false });
        console.error('PDF processing error:', error);
        
        // Show detailed error message based on error type
        if (error instanceof Error) {
          if (error.message.includes('Invalid page number')) {
            enqueueSnackbar(`Invalid page number. PDF has ${get().pdfTotalPages} pages.`, { 
              variant: 'error',
              autoHideDuration: 5000
            });
          } else if (error.message.includes('worker') || error.message.includes('Worker')) {
            enqueueSnackbar('PDF processing is having network issues. The system will use a fallback method.', { 
              variant: 'warning',
              autoHideDuration: 6000
            });
          } else if (error.message.includes('PDF processing failed')) {
            enqueueSnackbar('PDF processing failed. The file may be corrupted or use unsupported features.', { 
              variant: 'warning',
              autoHideDuration: 6000
            });
          } else if (error.message.includes('Network') || error.message.includes('fetch')) {
            enqueueSnackbar('Network error while processing PDF. Please check your connection.', { 
              variant: 'error',
              autoHideDuration: 5000
            });
          } else {
            enqueueSnackbar(`PDF processing error: ${error.message}`, { 
              variant: 'error',
              autoHideDuration: 5000
            });
          }
        } else {
          enqueueSnackbar('Unknown error occurred while processing PDF.', { 
            variant: 'error',
            autoHideDuration: 5000
          });
        }
        
        // Suggest alternatives
        setTimeout(() => {
          enqueueSnackbar('Try converting the PDF to an image (JPG/PNG) for better compatibility.', { 
            variant: 'info',
            autoHideDuration: 6000
          });
        }, 1000);
      }
    },

    // Synced admin data
    getActiveModels,
    getSettings: () => useAdminStore.getState().settings,
    getAllowCameraControls: (modelValue: string) => {
      const adminStore = useAdminStore.getState();
      const model = adminStore.models.find(m => m.value === modelValue);
      if (!model) return false;
      
      // Admin always has access
      if (adminStore.isAdminAuthenticated) return true;
      
      // For users and guests, check model and global settings
      const settings = adminStore.settings;
      return !!model.allowCameraControls && !!settings?.allowUserCameraControls;
    },
  };
});

export default useStore; 