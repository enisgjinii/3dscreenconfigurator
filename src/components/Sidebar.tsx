import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Paper,
  IconButton,
  Avatar,
  ListItemIcon,
  ListItemText,
  Chip,
  Alert,
  Card,
  CardContent,
  Tooltip,
  FormControlLabel,
  Switch,
  useTheme,
  useMediaQuery,
  Collapse,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  CircularProgress,
} from '@mui/material';
import {
  Download,
  Delete,
  CloudUpload,
  AdminPanelSettings,
  Person,
  Login,
  Logout,
  AccountCircle,
  Settings,
  CheckCircle,
  Visibility,
  VisibilityOff,
  ExpandMore,
  ExpandLess,
  Help,
  Info,
  PlayArrow,
  Pause,
  RotateRight,
  Videocam,
  Movie,
  Dashboard,
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
import { UserExperience } from './UserExperience';
import { AdminExperience } from './AdminExperience';
import { responsiveStyles } from '../utils/responsiveStyles';
import { videoExportService } from '../services/videoExport';

import {
  getCanvasPadding,
  getCanvasBackground,
  getCanvasElevation,
} from '@/lib/authUtils';
import { enqueueSnackbar } from 'notistack';

// Sidebar Container
const SidebarContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  return (
    <Paper
      elevation={0}
      sx={{
        width: { xs: '100%', lg: 320 },
        height: { xs: '100%', lg: '100vh' },
        overflow: 'hidden',
        backgroundColor: 'var(--sidebar)',
        borderRight: '1px solid',
        borderColor: 'var(--sidebar-border)',
        borderRadius: 0,
        display: 'flex',
        flexDirection: 'column',
        // Enhanced mobile support
        ...responsiveStyles.mobile.safeArea,
        ...responsiveStyles.mobile.sidebar,
        // Mobile-specific enhancements
        ...(isMobile && {
          maxHeight: '40vh',
          overflowY: 'auto',
          scrollSnapType: 'y mandatory',
          '& > *': {
            scrollSnapAlign: 'start',
          },
        }),
      }}
    >
      {children}
    </Paper>
  );
};

// Sidebar Header
const SidebarHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  return (
    <Box
      sx={{
        p: { xs: 1.5, sm: 2 },
        borderBottom: '1px solid',
        borderColor: 'var(--sidebar-border)',
        minHeight: { xs: 56, sm: 64 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        // Mobile-specific enhancements
        ...(isMobile && {
          position: 'sticky',
          top: 0,
          zIndex: 1,
          bgcolor: 'var(--sidebar)',
        }),
      }}
    >
      {children}
    </Box>
  );
};

// Sidebar Content
const SidebarContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  return (
    <Box
      sx={{
        flex: 1,
        overflow: 'auto',
        p: { xs: 1.5, sm: 2 },
        // Enhanced mobile support
        ...responsiveStyles.mobile.sidebar,
        // Mobile-specific enhancements
        ...(isMobile && {
          scrollSnapType: 'y mandatory',
          '& > *': {
            scrollSnapAlign: 'start',
            mb: 2,
          },
        }),
      }}
    >
      {children}
    </Box>
  );
};

// Sidebar Group
const SidebarGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box sx={{ mb: 3 }}>
      {children}
    </Box>
  );
};

// Sidebar Group Label
const SidebarGroupLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Typography
      variant="overline"
      sx={{
        color: 'var(--sidebar-foreground)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        mb: 1.5,
        display: 'block',
      }}
    >
      {children}
    </Typography>
  );
};

// Sidebar Group Content
const SidebarGroupContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box sx={{ space: 1 }}>
      {children}
    </Box>
  );
};

// Sidebar Menu
const SidebarMenu: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      {children}
    </Box>
  );
};

// Sidebar Menu Item
const SidebarMenuItem: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box>
      {children}
    </Box>
  );
};

// Sidebar Menu Button
const SidebarMenuButton: React.FC<{
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  asChild?: boolean;
}> = ({ children, active = false, onClick, asChild = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const buttonSx = {
    width: '100%',
    minHeight: { xs: 48, sm: 40 }, // Larger touch target on mobile
    px: { xs: 1.5, sm: 2 },
    py: { xs: 1.25, sm: 1 },
    borderRadius: 1,
    border: '1px solid',
    borderColor: active ? 'var(--sidebar-border)' : 'transparent',
    backgroundColor: active ? 'var(--sidebar-accent)' : 'transparent',
    color: active ? 'var(--sidebar-accent-foreground)' : 'var(--sidebar-foreground)',
    display: 'flex',
    alignItems: 'center',
    gap: { xs: 1.5, sm: 2 },
    justifyContent: 'flex-start',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
    textDecoration: 'none',
    fontSize: { xs: '0.9375rem', sm: '0.875rem' },
    fontWeight: active ? 600 : 400,
    // Enhanced mobile touch targets
    ...(isMobile && {
      touchAction: 'manipulation',
      WebkitTapHighlightColor: 'transparent',
      '&:active': {
        transform: 'scale(0.98)',
      },
    }),
    '&:hover': {
      backgroundColor: 'var(--sidebar-accent)',
      color: 'var(--sidebar-accent-foreground)',
      borderColor: 'var(--sidebar-border)',
    },
    '&:active': {
      backgroundColor: 'var(--sidebar-primary)',
      color: 'var(--sidebar-primary-foreground)',
    },
  };

  if (asChild) {
    return (
      <Box component="a" sx={buttonSx} onClick={onClick}>
        {children}
      </Box>
    );
  }

  return (
    <Button
      variant="text"
      sx={buttonSx}
      onClick={onClick}
    >
      {children}
    </Button>
  );
};

// Main Sidebar Component
export const Sidebar: React.FC<{
  isAnimating?: boolean;
  setIsAnimating?: (animating: boolean) => void;
  animationSpeed?: number;
  setAnimationSpeed?: (speed: number) => void;
  webGLCanvas?: HTMLCanvasElement | null;
  isCanvasReady?: boolean;
  onBackToDashboard?: () => void;
}> = ({
  isAnimating = false,
  setIsAnimating = () => {},
  animationSpeed = 1,
  setAnimationSpeed = () => {},
  webGLCanvas = null,
  isCanvasReady = false,
  onBackToDashboard
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const {
    selectedModel,
    setSelectedModel,
    texture,
    setTexture,
    uploadedImage,
    setUploadedImage,
    imageRotation,
    setImageRotation,
    imageScale,
    setImageScale,
    brightness,
    setBrightness,
    contrast,
    setContrast,
    saturation,
    setSaturation,
    selfIllumination,
    setSelfIllumination,
    lightingPreset,
    setLightingPreset,
    showControls,
    setShowControls,
    exportFormat,
    setExportFormat,
    exportQuality,
    setExportQuality,
    saveToHistory,
    handleUndo,
    handleRedo,
    canUndo,
    canRedo,
    handleDownload,
    handleImageUpload,
    handleClearTexture,
    isLoading,
    cameraPresets,
    currentCameraPreset,
    switchCameraPreset,
  } = useStore();

  const {
    models,
    settings,
    isAdminPanelOpen,
    closeAdminPanel,
    addModel,
    updateModel,
    deleteModel,
    toggleModelActive,
    updateSettings,
    isAdminAuthenticated,
    isUserAuthenticated,
    currentUser,
    openAdminPanel,
    logout,
    logoutUser,
    createGuestUser,
    initializeData,
  } = useAdminStore();

  // Initialize data on component mount
  useEffect(() => {
    if (models.length === 0) {
      initializeData();
    }
  }, [models.length, initializeData]);

  // Compute selectable models reactively from admin store
  // Show same models for both admins and users (only visibleToUsers models)
  const selectableModels = models.filter(m => m.visibleToUsers);

  // Ensure selectedModel is valid
  useEffect(() => {
    if (selectableModels.length > 0 && (!selectedModel || !selectableModels.find(m => m.value === selectedModel.value))) {
      setSelectedModel(selectableModels[0].value);
    }
  }, [selectableModels, selectedModel, setSelectedModel]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageValid, setImageValid] = useState<null | { valid: boolean; actual?: { w: number; h: number } }>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        handleImageUpload(file);
      } else {
        enqueueSnackbar('Please upload an image file.', { variant: 'error' });
      }
    }
  };

  // Live image requirement status
  useEffect(() => {
    if (!uploadedImage || !selectedModel) {
      setImageValid(null);
      return;
    }
    const img = new window.Image();
    img.onload = () => {
      const req = selectedModel.requiredDimensions;
      const valid = img.width === req.width && img.height === req.height;
      setImageValid({ valid, actual: { w: img.width, h: img.height } });
      
      // Automatically remove image if dimensions don't match
      if (!valid) {
        handleClearTexture();
      }
    };
    img.onerror = () => setImageValid(null);
    img.src = uploadedImage;
  }, [uploadedImage, selectedModel, handleClearTexture]);

  const handleExport = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      handleDownload(canvas);
    }
  };

  const handleClearImage = () => {
    handleClearTexture();
    setUploadedImage(null);
  };

  const handleGuestLogin = () => {
    createGuestUser();
    enqueueSnackbar('Logged in as guest!', { variant: 'success' });
  };

  const handleLogout = () => {
    if (isAdminAuthenticated) {
      logout();
    } else {
      logoutUser();
    }
  };

  const handleFileUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Help and About dialog states
  const [helpOpen, setHelpOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  // Video export progress state
  const [videoExportProgress, setVideoExportProgress] = useState<{
    isExporting: boolean;
    percentage: number;
    status: string;
  }>({
    isExporting: false,
    percentage: 0,
    status: ''
  });

  // Video export quality state
  const [videoQuality, setVideoQuality] = useState<'high' | 'medium' | 'low'>('high');
  const [videoDuration, setVideoDuration] = useState<number>(10);



  const handleHelpClick = () => {
    setHelpOpen(true);
  };

  const handleAboutClick = () => {
    setAboutOpen(true);
  };

  const handleCloseHelp = () => {
    setHelpOpen(false);
  };

  const handleCloseAbout = () => {
    setAboutOpen(false);
  };

  // Animation handlers for admin
  const handleToggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  const handleSpeedChange = (speed: number) => {
    setAnimationSpeed(speed);
  };

  // Video export handlers
  const handleVideoExport = async (format: 'mp4' | 'webm') => {
    try {
      // Check if canvas is ready
      if (!isCanvasReady) {
        throw new Error('3D scene is still loading. Please wait a moment for the scene to finish loading before exporting video.');
      }

      // Get the canvas element
      const canvas = webGLCanvas;
      if (!canvas) {
        throw new Error('WebGL canvas not available. Please wait for the 3D scene to load completely before exporting video.');
      }

      // Additional check: ensure canvas has proper dimensions
      if (canvas.width === 0 || canvas.height === 0) {
        throw new Error('Canvas dimensions are not set. The 3D scene may still be loading. Please try again in a moment.');
      }

      // Check if animation is running
      if (!isAnimating) {
        enqueueSnackbar('Please start the animation first before exporting video.', { 
          variant: 'warning',
          autoHideDuration: 3000
        });
        return;
      }

      // Validate canvas first
      const canvasValidation = videoExportService.validateCanvas(canvas);
      if (!canvasValidation.isValid) {
        throw new Error(`Canvas validation failed: ${canvasValidation.error}`);
      }
      console.log('Canvas validation passed');

      // Test video export capabilities first
      console.log('Testing video export capabilities...');
      const testResult = await videoExportService.testVideoExport(canvas);
      if (!testResult) {
        throw new Error('Video export test failed. Your browser may not support video recording.');
      }
      console.log('Video export test passed');

      // Get canvas dimensions
      const rect = canvas.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);

      console.log('Canvas dimensions for video export:', { width, height, canvasWidth: canvas.width, canvasHeight: canvas.height });

      // Video export options
      const options = {
        format,
        quality: videoQuality,
        fps: 60,
        duration: videoDuration, // Use selected duration
        width,
        height
      };

      console.log(`Starting video export as ${format.toUpperCase()}`);
      enqueueSnackbar(`Starting video export... This may take a few moments.`, { 
        variant: 'info',
        autoHideDuration: 2000
      });

      // Set export progress state
      setVideoExportProgress({
        isExporting: true,
        percentage: 0,
        status: 'Preparing...'
      });

      // Small delay to ensure canvas is ready
      await new Promise(resolve => setTimeout(resolve, 100));

  // Start recording and wait for the final Blob result
  const blob = await videoExportService.startRecording(canvas, options, (progress) => {
        console.log(`Video export progress: ${progress.percentage}% - ${progress.status}`);
        
        setVideoExportProgress({
          isExporting: true,
          percentage: progress.percentage,
          status: progress.status === 'capturing' ? 'Recording...' : 
                 progress.status === 'encoding' ? 'Encoding...' : 
                 progress.status === 'complete' ? 'Complete!' : 
                 progress.status === 'error' ? 'Error!' : 'Preparing...'
        });
        
        if (progress.status === 'complete') {
          enqueueSnackbar('Video export completed! Downloading...', { 
            variant: 'success',
            autoHideDuration: 2000
          });
        } else if (progress.status === 'error') {
          enqueueSnackbar('Video export failed. Please try again.', { 
            variant: 'error',
            autoHideDuration: 4000
          });
        }
  });

  if (blob) {
              // Generate filename (always WebM for better compatibility)
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `3d-animation-${timestamp}.webm`;
        
        // Download the video
        await videoExportService.downloadVideo(blob, filename);
        
        enqueueSnackbar(`Video exported successfully as ${filename} (WebM format)`, { 
          variant: 'success',
          autoHideDuration: 4000
        });
      } else {
        throw new Error('No video data recorded');
      }

      // Reset export progress
      setVideoExportProgress({
        isExporting: false,
        percentage: 0,
        status: ''
      });

    } catch (error) {
      console.error('Video export error:', error);
      enqueueSnackbar(`Video export failed: ${error instanceof Error ? error.message : 'Unknown error'}`, { 
        variant: 'error',
        autoHideDuration: 4000
      });

      // Reset export progress on error
      setVideoExportProgress({
        isExporting: false,
        percentage: 0,
        status: ''
      });
    }
  };

  return (
    <SidebarContainer>
      <SidebarHeader>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: 1,
              backgroundColor: 'primary.main',
              border: '1px solid',
              borderColor: 'primary.dark',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'primary.contrastText',
              fontSize: '1.25rem',
              fontWeight: 600,
            }}
          >
            3D
          </Box>
          <Typography variant="h6" fontWeight={600}>
            3D Studio
          </Typography>
        </Box>


      </SidebarHeader>

      <SidebarContent>
        {/* Admin Welcome Section */}
        {isAdminAuthenticated && (
          <SidebarGroup>
            <Alert
              severity="info"
              icon={<AdminPanelSettings />}
              sx={{
                bgcolor: 'primary.light',
                color: 'primary.contrastText',
                '& .MuiAlert-icon': {
                  color: 'primary.contrastText',
                },
                borderRadius: 2,
                mb: 0
              }}
            >
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Welcome, Administrator! 🎉
              </Typography>
              <Typography variant="body2">
                You have full access to manage models, settings, and advanced features.
              </Typography>
            </Alert>
          </SidebarGroup>
        )}

        {/* Model Selection Section */}
        <SidebarGroup>
          <SidebarGroupLabel>Model</SidebarGroupLabel>
          <SidebarGroupContent>
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Choose Model</InputLabel>
              <Select
                value={selectedModel?.value || ''}
                onChange={(e) => setSelectedModel(e.target.value)}
                label="Choose Model"
                sx={{
                  // Enhanced mobile styling
                  fontSize: { xs: '0.875rem', sm: '0.8125rem' },
                  '& .MuiOutlinedInput-root': {
                    border: '1px solid',
                    borderColor: 'var(--sidebar-border)',
                    minHeight: { xs: 48, sm: 40 }, // Larger touch target on mobile
                    '&:hover': {
                      borderColor: 'var(--sidebar-border)',
                    },
                    '&.Mui-focused': {
                      borderColor: 'primary.main',
                    },
                  },
                  '& .MuiSelect-select': {
                    fontSize: { xs: '0.875rem', sm: '0.8125rem' },
                    padding: { xs: '12px 14px', sm: '10px 12px' },
                  },
                }}
              >
                {selectableModels.map((model) => (
                  <MenuItem key={model.id} value={model.value}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="body2">
                        {model.name}
                      </Typography>
                      {model.category && (
                        <Chip
                          label={model.category}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Admin Model Stats */}
            {isAdminAuthenticated && (
              <Box sx={{
                mb: 2,
                p: 1.5,
                borderRadius: 1,
                bgcolor: 'var(--sidebar-accent)',
                border: '1px solid',
                borderColor: 'var(--sidebar-border)'
              }}>
                <Typography variant="caption" sx={{ fontWeight: 600, color: 'primary.main', mb: 1, display: 'block' }}>
                  📊 Model Overview
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      Total: {models.length}
                    </Typography>
                  </Box>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      Visible: {models.filter(m => m.visibleToUsers).length}
                    </Typography>
                  </Box>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      Hidden: {models.filter(m => !m.visibleToUsers).length}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}

            {selectedModel && (
              <Box display="flex" alignItems="center" gap={0.75} flexWrap="wrap" mb={2}>
                <Chip
                  size="small"
                  label={`${selectedModel.requiredDimensions.width}×${selectedModel.requiredDimensions.height}px`}
                  sx={{
                    bgcolor: 'black',
                    color: 'white',
                    borderColor: 'black',
                    border: '1px solid',
                  }}
                />
                {!isAdminAuthenticated && (
                  <Chip
                    size="small"
                    label="Fixed camera"
                    variant="outlined"
                    sx={{
                      border: '1px solid',
                      borderColor: 'var(--sidebar-border)',
                    }}
                  />
                )}
              </Box>
            )}
          </SidebarGroupContent>
        </SidebarGroup>

        {/* File Upload Section */}
        <SidebarGroup>
          <SidebarGroupLabel>Upload</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleFileUploadClick}>
                  <CloudUpload sx={{ fontSize: 20 }} />
                  <span>Upload Image</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {uploadedImage && (
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={handleClearImage}>
                    <Delete sx={{ fontSize: 20 }} />
                    <span>Remove Image</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
            {isLoading && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  Processing image...
                </Typography>
              </Box>
            )}
            
            {/* Image Preview */}
            {uploadedImage && !isLoading && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                  Preview:
                </Typography>
                <Box
                  sx={{
                    width: '100%',
                    height: { xs: 100, sm: 120 }, // Smaller on mobile
                    borderRadius: 1,
                    overflow: 'hidden',
                    border: '2px solid',
                    borderColor: 'var(--sidebar-border)',
                    backgroundColor: 'var(--sidebar-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // Enhanced mobile styling
                    ...responsiveStyles.mobile.gestureArea,
                  }}
                >
                  <img
                    src={uploadedImage}
                    alt="Uploaded preview"
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </Box>
              </Box>
            )}
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Back to Dashboard Button - Admin Only */}
        {isAdminAuthenticated && onBackToDashboard && (
          <SidebarGroup>
            <Paper
              sx={{
                p: 2,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  bgcolor: 'primary.dark',
                  transform: 'translateY(-2px)',
                  boxShadow: theme.shadows[4],
                },
              }}
              onClick={onBackToDashboard}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Dashboard sx={{ fontSize: 24 }} />
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    Back to Dashboard
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Return to admin overview
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Settings sx={{ fontSize: 18 }} />
              Tools
            </Box>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {isAdminAuthenticated && (
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={openAdminPanel}>
                    <AdminPanelSettings sx={{ fontSize: 20 }} />
                    <span>Admin Panel</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleExport}>
                  <Download sx={{ fontSize: 20 }} />
                  <span>Export Image</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Admin Quick Actions */}
              {isAdminAuthenticated && (
                <>
                  <Divider sx={{ my: 1, borderColor: 'var(--sidebar-border)' }} />
                  <Typography variant="overline" sx={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'primary.main',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    mb: 1
                  }}>
                    ⚡ Quick Actions
                  </Typography>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => {
                      const url = `${window.location.origin}${window.location.pathname}?admin=1`;
                      navigator.clipboard.writeText(url).then(() => {
                        enqueueSnackbar('Admin URL copied to clipboard!', { variant: 'success' });
                      });
                    }}>
                      <AccountCircle sx={{ fontSize: 20 }} />
                      <span>Copy Admin URL</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Animation Controls - Admin Only */}
        {isAdminAuthenticated && (
          <SidebarGroup>
            <SidebarGroupLabel>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PlayArrow sx={{ fontSize: 18 }} />
                Animation
              </Box>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {/* Play/Pause Button */}
                <SidebarMenuItem>
                  <Button
                    fullWidth
                    variant={isAnimating ? 'outlined' : 'contained'}
                    startIcon={isAnimating ? <Pause /> : <PlayArrow />}
                    onClick={handleToggleAnimation}
                    sx={{
                      py: 1.5,
                      px: 2,
                      borderRadius: 2,
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '0.9rem',
                      minHeight: 48,
                      ...(isAnimating && {
                        borderColor: 'error.main',
                        color: 'error.main',
                        '&:hover': {
                          borderColor: 'error.dark',
                          bgcolor: 'error.light',
                          color: 'error.dark',
                        }
                      }),
                      ...(!isAnimating && {
                        bgcolor: 'success.main',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'success.dark',
                          transform: 'translateY(-1px)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                        }
                      }),
                      transition: 'all 0.2s ease-in-out',
                    }}
                  >
                    {isAnimating ? 'Stop Animation' : 'Start Animation'}
                  </Button>
                </SidebarMenuItem>
                
                {/* Speed Controls */}
                <SidebarMenuItem>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%', mb: 1.5 }}>
                    <RotateRight sx={{ fontSize: 18, color: 'primary.main' }} />
                    <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
                      Animation Speed
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {[0.5, 1, 2, 3].map((speed) => (
                      <Button
                        key={speed}
                        size="small"
                        variant={animationSpeed === speed ? 'contained' : 'outlined'}
                        onClick={() => handleSpeedChange(speed)}
                        sx={{
                          flex: 1,
                          fontSize: '0.75rem',
                          py: 0.75,
                          px: 1,
                          borderRadius: 1.5,
                          fontWeight: 500,
                          textTransform: 'none',
                          minHeight: 32,
                          ...(animationSpeed === speed && {
                            bgcolor: 'primary.main',
                            color: 'white',
                            '&:hover': {
                              bgcolor: 'primary.dark',
                            }
                          }),
                          ...(animationSpeed !== speed && {
                            borderColor: 'var(--sidebar-border)',
                            color: 'var(--sidebar-foreground)',
                            '&:hover': {
                              borderColor: 'primary.main',
                              bgcolor: 'var(--sidebar-accent)',
                            }
                          })
                        }}
                      >
                        {speed}x
                      </Button>
                    ))}
                  </Box>
                </SidebarMenuItem>

                {/* Animation Status */}
                <SidebarMenuItem>
                  <Box sx={{ 
                    p: 1.5, 
                    borderRadius: 2, 
                    bgcolor: isAnimating ? 'success.light' : 'var(--sidebar-accent)', 
                    border: '1px solid',
                    borderColor: isAnimating ? 'success.main' : 'var(--sidebar-border)',
                    mt: 1
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {isAnimating ? (
                        <PlayArrow sx={{ fontSize: 16, color: 'success.main' }} />
                      ) : (
                        <Pause sx={{ fontSize: 16, color: 'text.secondary' }} />
                      )}
                      <Typography variant="caption" sx={{ 
                        fontWeight: 500, 
                        color: isAnimating ? 'success.main' : 'text.secondary'
                      }}>
                        {isAnimating ? 'Animation Active' : 'Animation Stopped'}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ 
                      display: 'block', 
                      opacity: 0.8, 
                      fontSize: '0.75rem',
                      lineHeight: 1.4
                    }}>
                      Current Speed: {animationSpeed}x
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      display: 'block', 
                      opacity: 0.8, 
                      fontSize: '0.75rem',
                      lineHeight: 1.4
                    }}>
                      Rotation: Y-axis
                    </Typography>
                  </Box>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Video Export Controls - Admin Only */}
        {isAdminAuthenticated && (
          <SidebarGroup>
            <SidebarGroupLabel>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Videocam sx={{ fontSize: 18 }} />
                Video Export
              </Box>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {/* Quality Selection */}
                <SidebarMenuItem>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%', mb: 1.5 }}>
                    <Settings sx={{ fontSize: 18, color: 'primary.main' }} />
                    <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
                      Video Quality
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5, mb: 1.5 }}>
                    {(['high', 'medium', 'low'] as const).map((quality) => (
                      <Button
                        key={quality}
                        size="small"
                        variant={videoQuality === quality ? 'contained' : 'outlined'}
                        onClick={() => setVideoQuality(quality)}
                        sx={{
                          flex: 1,
                          fontSize: '0.75rem',
                          py: 0.75,
                          px: 1,
                          borderRadius: 1.5,
                          fontWeight: 500,
                          textTransform: 'none',
                          minHeight: 32,
                          ...(videoQuality === quality && {
                            bgcolor: 'primary.main',
                            color: 'white',
                            '&:hover': {
                              bgcolor: 'primary.dark',
                            }
                          }),
                          ...(videoQuality !== quality && {
                            borderColor: 'var(--sidebar-border)',
                            color: 'var(--sidebar-foreground)',
                            '&:hover': {
                              borderColor: 'primary.main',
                              bgcolor: 'var(--sidebar-accent)',
                            }
                          })
                        }}
                      >
                        {quality.charAt(0).toUpperCase() + quality.slice(1)}
                      </Button>
                    ))}
                  </Box>
                </SidebarMenuItem>

                {/* Duration Selection */}
                <SidebarMenuItem>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%', mb: 1.5 }}>
                    <PlayArrow sx={{ fontSize: 18, color: 'primary.main' }} />
                    <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
                      Video Duration
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {[5, 10, 15, 30].map((duration) => (
                      <Button
                        key={duration}
                        size="small"
                        variant={videoDuration === duration ? 'contained' : 'outlined'}
                        onClick={() => setVideoDuration(duration)}
                        sx={{
                          flex: 1,
                          fontSize: '0.75rem',
                          py: 0.75,
                          px: 1,
                          borderRadius: 1.5,
                          fontWeight: 500,
                          textTransform: 'none',
                          minHeight: 32,
                          ...(videoDuration === duration && {
                            bgcolor: 'primary.main',
                            color: 'white',
                            '&:hover': {
                              bgcolor: 'primary.dark',
                            }
                          }),
                          ...(videoDuration !== duration && {
                            borderColor: 'var(--sidebar-border)',
                            color: 'var(--sidebar-foreground)',
                            '&:hover': {
                              borderColor: 'primary.main',
                              bgcolor: 'var(--sidebar-accent)',
                            }
                          })
                        }}
                      >
                        {duration}s
                      </Button>
                    ))}
                  </Box>
                </SidebarMenuItem>

                {/* Export Buttons */}
                <SidebarMenuItem>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%', mb: 1.5 }}>
                    <Movie sx={{ fontSize: 18, color: 'primary.main' }} />
                    <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
                      Export Format
                    </Typography>
                    {!isCanvasReady && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CircularProgress size={14} />
                        <Typography variant="caption" color="text.secondary">
                          Loading...
                        </Typography>
                      </Box>
                    )}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.75 }}>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={
                        videoExportProgress.isExporting ? <CircularProgress size={16} /> :
                        !isCanvasReady ? <CircularProgress size={16} /> :
                        <Movie />
                      }
                      onClick={() => handleVideoExport('webm')}
                      disabled={!isAnimating || videoExportProgress.isExporting || !isCanvasReady}
                      title={
                        !isCanvasReady ? 'Waiting for 3D scene to load...' :
                        !isAnimating ? 'Start animation first' :
                        videoExportProgress.isExporting ? 'Recording in progress...' :
                        'Export video as WebM'
                      }
                      sx={{
                        flex: 1,
                        fontSize: '0.8rem',
                        py: 1,
                        px: 1.5,
                        borderRadius: 2,
                        fontWeight: 600,
                        textTransform: 'none',
                        minHeight: 40,
                        bgcolor: 'primary.main',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                          transform: 'translateY(-1px)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                        },
                        '&:disabled': {
                          bgcolor: 'var(--sidebar-accent)',
                          color: 'var(--sidebar-foreground)',
                          opacity: 0.6,
                        },
                        transition: 'all 0.2s ease-in-out',
                      }}
                    >
                      Export Video
                    </Button>
                  </Box>
                </SidebarMenuItem>
                
                {/* Info Section */}
                <SidebarMenuItem>
                  <Box sx={{ 
                    p: 1.5, 
                    borderRadius: 2, 
                    bgcolor: 'var(--sidebar-accent)', 
                    border: '1px solid',
                    borderColor: 'var(--sidebar-border)',
                    mt: 1
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                      <Typography variant="caption" sx={{ fontWeight: 500, color: 'success.main' }}>
                        Export Settings
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ 
                      display: 'block', 
                      opacity: 0.8, 
                      fontSize: '0.75rem',
                      lineHeight: 1.4
                    }}>
                      • {videoQuality.charAt(0).toUpperCase() + videoQuality.slice(1)} Quality
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      display: 'block', 
                      opacity: 0.8, 
                      fontSize: '0.75rem',
                      lineHeight: 1.4
                    }}>
                      • 60fps • {videoDuration}s Duration • WebM Format
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      display: 'block', 
                      opacity: 0.8, 
                      fontSize: '0.75rem',
                      lineHeight: 1.4,
                      mt: 0.5,
                      fontStyle: 'italic'
                    }}>
                      Start animation first, then export
                    </Typography>
                  </Box>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Support</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleHelpClick}>
                  <Help sx={{ fontSize: 20 }} />
                  <span>Help</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleAboutClick}>
                  <Info sx={{ fontSize: 20 }} />
                  <span>About</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Admin Tips */}
              {isAdminAuthenticated && (
                <>
                  <Divider sx={{ my: 1, borderColor: 'var(--sidebar-border)' }} />
                  <Typography variant="overline" sx={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'primary.main',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    mb: 1
                  }}>
                    💡 Admin Tips
                  </Typography>
                  <Box sx={{
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: 'var(--sidebar-accent)',
                    border: '1px solid',
                    borderColor: 'var(--sidebar-border)',
                    mb: 2
                  }}>
                    <Typography variant="caption" sx={{
                      display: 'block',
                      opacity: 0.8,
                      fontSize: '0.75rem',
                      lineHeight: 1.4,
                      mb: 1
                    }}>
                      • Use "Export Database" to save changes
                    </Typography>
                    <Typography variant="caption" sx={{
                      display: 'block',
                      opacity: 0.8,
                      fontSize: '0.75rem',
                      lineHeight: 1.4,
                      mb: 1
                    }}>
                      • Animation controls for video export
                    </Typography>
                    <Typography variant="caption" sx={{
                      display: 'block',
                      opacity: 0.8,
                      fontSize: '0.75rem',
                      lineHeight: 1.4
                    }}>
                      • Check coordinates in canvas overlay
                    </Typography>
                  </Box>
                </>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        style={{ display: 'none' }}
      />

      {isAdminPanelOpen && <AdminPanel />}

      {/* Video Export Progress Dialog */}
      <Dialog 
        open={videoExportProgress.isExporting} 
        maxWidth="sm" 
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            margin: { xs: 1, sm: 2 },
            width: { xs: 'calc(100% - 16px)', sm: 'auto' },
            maxWidth: { xs: '100%', sm: 400 },
          },
        }}
      >
        <DialogTitle sx={{ 
          borderBottom: '1px solid', 
          borderColor: 'var(--sidebar-border)',
          fontSize: { xs: '1.125rem', sm: '1.25rem' },
          p: { xs: 1.5, sm: 2 },
        }}>
          Video Export Progress
        </DialogTitle>
        <DialogContent sx={{ 
          p: { xs: 1.5, sm: 2 },
        }}>
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {videoExportProgress.status}
            </Typography>
            <Box sx={{ width: '100%', mb: 2 }}>
              <LinearProgress 
                variant="determinate" 
                value={videoExportProgress.percentage} 
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  bgcolor: 'var(--sidebar-accent)',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: 'primary.main',
                  }
                }}
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              {Math.round(videoExportProgress.percentage)}% Complete
            </Typography>
          </Box>
        </DialogContent>
      </Dialog>

      {/* Help Dialog */}
      <Dialog 
        open={helpOpen} 
        onClose={handleCloseHelp} 
        maxWidth="sm" 
        fullWidth
        sx={{
          // Enhanced mobile styling
          '& .MuiDialog-paper': {
            margin: { xs: 1, sm: 2 },
            width: { xs: 'calc(100% - 16px)', sm: 'auto' },
            maxWidth: { xs: '100%', sm: 600 },
          },
        }}
      >
        <DialogTitle sx={{ 
          borderBottom: '1px solid', 
          borderColor: 'var(--sidebar-border)',
          fontSize: { xs: '1.125rem', sm: '1.25rem' },
          p: { xs: 1.5, sm: 2 },
        }}>
          Help
        </DialogTitle>
        <DialogContent sx={{ 
          border: '1px solid', 
          borderColor: 'var(--sidebar-border)', 
          borderRadius: 1, 
          m: { xs: 0.5, sm: 1 },
          p: { xs: 1.5, sm: 2 },
          fontSize: { xs: '0.875rem', sm: '1rem' },
        }}>
          <Typography>
            This is a 3D Studio application. Use the controls on the right to manipulate the 3D model.
            You can upload images to use as textures or backgrounds.
          </Typography>
          <Typography sx={{ mt: 2 }}>
            Key Features:
            <ul>
              <li>3D Model Selection</li>
              <li>Image Upload and Texture/Background</li>
              <li>Camera Controls</li>
              <li>Lighting and Material Settings</li>
              <li>Export Options</li>
            </ul>
          </Typography>
        </DialogContent>
        <DialogActions sx={{ 
          borderTop: '1px solid', 
          borderColor: 'var(--sidebar-border)', 
          p: { xs: 1.5, sm: 2 },
        }}>
          <Button 
            onClick={handleCloseHelp} 
            color="primary" 
            variant="outlined" 
            sx={{ 
              border: '1px solid', 
              borderColor: 'primary.main',
              minHeight: { xs: 40, sm: 36 },
              fontSize: { xs: '0.875rem', sm: '0.8125rem' },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* About Dialog */}
      <Dialog 
        open={aboutOpen} 
        onClose={handleCloseAbout} 
        maxWidth="sm" 
        fullWidth
        sx={{
          // Enhanced mobile styling
          '& .MuiDialog-paper': {
            margin: { xs: 1, sm: 2 },
            width: { xs: 'calc(100% - 16px)', sm: 'auto' },
            maxWidth: { xs: '100%', sm: 600 },
          },
        }}
      >
        <DialogTitle sx={{ 
          borderBottom: '1px solid', 
          borderColor: 'var(--sidebar-border)',
          fontSize: { xs: '1.125rem', sm: '1.25rem' },
          p: { xs: 1.5, sm: 2 },
        }}>
          About
        </DialogTitle>
        <DialogContent sx={{ 
          border: '1px solid', 
          borderColor: 'var(--sidebar-border)', 
          borderRadius: 1, 
          m: { xs: 0.5, sm: 1 },
          p: { xs: 1.5, sm: 2 },
          fontSize: { xs: '0.875rem', sm: '1rem' },
        }}>
          <Typography variant="h6">3D Studio</Typography>
          <Typography sx={{ mt: 1 }}>Version 1.0.0</Typography>
          <Typography sx={{ mt: 2 }}>
            This application is a web-based 3D modeling and rendering tool.
            It allows users to select 3D models, upload images, and manipulate
            them in a 3D space.
          </Typography>
          <Typography sx={{ mt: 2 }}>
            Built with React, Three.js, and Material-UI.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ 
          borderTop: '1px solid', 
          borderColor: 'var(--sidebar-border)', 
          p: { xs: 1.5, sm: 2 },
        }}>
          <Button 
            onClick={handleCloseAbout} 
            color="primary" 
            variant="outlined" 
            sx={{ 
              border: '1px solid', 
              borderColor: 'primary.main',
              minHeight: { xs: 40, sm: 36 },
              fontSize: { xs: '0.875rem', sm: '0.8125rem' },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>


    </SidebarContainer>
  );
}; 