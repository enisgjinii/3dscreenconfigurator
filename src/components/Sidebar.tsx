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
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
import { UserExperience } from './UserExperience';
import { AdminExperience } from './AdminExperience';
import { responsiveStyles } from '../utils/responsiveStyles';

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
export const Sidebar: React.FC = () => {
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
        enqueueSnackbar(`Image removed: Required ${req.width}×${req.height}px, got ${img.width}×${img.height}px`, { 
          variant: 'warning',
          autoHideDuration: 4000
        });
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

        <SidebarGroup>
          <SidebarGroupLabel>Tools</SidebarGroupLabel>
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
                  <span>Export</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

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