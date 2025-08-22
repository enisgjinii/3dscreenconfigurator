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
  Menu,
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
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
import { UserExperience } from './UserExperience';
import { AdminExperience } from './AdminExperience';
import { responsiveStyles } from '@/utils/responsiveStyles';

import {
  getCanvasPadding,
  getCanvasBackground,
  getCanvasElevation,
} from '@/lib/authUtils';
import { enqueueSnackbar } from 'notistack';

export const Sidebar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('md', 'lg'));
  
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
  const selectableModels = (isAdminAuthenticated ? models : models.filter(m => m.visibleToUsers));

  // Ensure selectedModel is valid
  useEffect(() => {
    if (selectableModels.length > 0 && (!selectedModel || !selectableModels.find(m => m.value === selectedModel.value))) {
      setSelectedModel(selectableModels[0].value);
    }
  }, [selectableModels, selectedModel, setSelectedModel]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageValid, setImageValid] = useState<null | { valid: boolean; actual?: { w: number; h: number } }>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['model', 'upload']));

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    console.log('File upload triggered:', file);
    if (file) {
      console.log('File details:', {
        name: file.name,
        type: file.type,
        size: file.size
      });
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
    const img = new Image();
    img.onload = () => {
      const req = selectedModel.requiredDimensions;
      const valid = img.width === req.width && img.height === req.height;
      setImageValid({ valid, actual: { w: img.width, h: img.height } });
    };
    img.onerror = () => setImageValid(null);
    img.src = uploadedImage;
  }, [uploadedImage, selectedModel]);

  const handleExport = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      handleDownload(canvas);
    }
  };

  const handleClearImage = () => {
    handleClearTexture();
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

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const isSectionExpanded = (section: string) => expandedSections.has(section);

  return (
    <>
      <Paper
        elevation={getCanvasElevation(isAdminAuthenticated, isUserAuthenticated)}
        sx={{
          width: { xs: '100%', lg: 320 },
          height: { xs: '100%', lg: '100vh' },
          overflow: 'auto',
          backgroundColor: getCanvasBackground(isAdminAuthenticated, isUserAuthenticated),
          p: { xs: 1.5, sm: 2, lg: getCanvasPadding(isAdminAuthenticated, isUserAuthenticated) },
          borderRadius: 0,
          borderTop: { xs: '1px solid', lg: 'none' },
          borderColor: 'divider',
          ...responsiveStyles.mobile.gestureArea,
          ...responsiveStyles.mobile.safeArea,
          ...responsiveStyles.mobile.sidebar,
        }}
      >
        {/* Quick Start Header */}
        <Card sx={{ 
          mb: responsiveStyles.spacing.md,
          ...responsiveStyles.components.card,
          ...responsiveStyles.animations.fadeIn,
          bgcolor: 'grey.50',
          border: '1px solid',
          borderColor: 'grey.200',
        }}>
          <CardContent sx={responsiveStyles.components.cardContent}>
            <Typography 
              variant="h6" 
              fontWeight="600" 
              gutterBottom
              sx={{ ...responsiveStyles.components.typography.h6, mb: 1 }}
            >
              3D Texturing Studio
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                color: 'grey.600', 
                fontSize: '0.875rem',
                lineHeight: 1.5,
              }}
            >
              Transform your images into stunning 3D renders. Follow the steps below to get started.
            </Typography>
          </CardContent>
        </Card>
        
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />

        {/* Model Selection */}
        <Card sx={{ 
          mb: responsiveStyles.spacing.md,
          ...responsiveStyles.components.card,
          ...responsiveStyles.animations.slideUp,
          border: '1px solid',
          borderColor: selectedModel ? 'black' : 'grey.200',
          bgcolor: selectedModel ? 'grey.50' : 'white',
        }}>
          <CardContent sx={responsiveStyles.components.cardContent}>
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                cursor: 'pointer',
                mb: 1.5,
              }}
              onClick={() => toggleSection('model')}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: selectedModel ? 'black' : 'grey.200',
                    color: selectedModel ? 'white' : 'grey.600',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                  }}
                >
                  {selectedModel ? <CheckCircle sx={{ fontSize: 16 }} /> : '1'}
                </Box>
                <Typography 
                  variant="h6" 
                  fontWeight="600"
                  sx={responsiveStyles.components.typography.h6}
                >
                  Model Selection
                </Typography>
              </Box>
              {isMobile && (
                <IconButton size="small">
                  {isSectionExpanded('model') ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              )}
            </Box>
            
            <Box sx={{ 
              display: { xs: isSectionExpanded('model') ? 'block' : 'none', md: 'block' },
              ...responsiveStyles.animations.scaleIn,
            }}>
              <FormControl fullWidth size="small" sx={responsiveStyles.components.formControl}>
                <InputLabel sx={responsiveStyles.components.typography.body2}>Choose Model</InputLabel>
                <Select
                  value={selectedModel?.value || ''}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  label="Choose Model"
                  sx={responsiveStyles.components.typography.body2}
                >
                  {selectableModels.map((model) => (
                    <MenuItem key={model.id} value={model.value}>
                      <Tooltip title={`Requires ${model.requiredDimensions.width}×${model.requiredDimensions.height}px`} placement="right" arrow>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography 
                            variant="body2"
                            sx={responsiveStyles.components.typography.body2}
                          >
                            {model.name}
                          </Typography>
                          {model.category && (
                            <Chip 
                              label={model.category} 
                              size="small" 
                              variant="outlined"
                              sx={responsiveStyles.components.chip}
                            />
                          )}
                        </Box>
                      </Tooltip>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {selectedModel && (
                <Box mt={1.5} display="flex" alignItems="center" gap={0.75} flexWrap="wrap">
                  <Tooltip title={`Required image size`} placement="top" arrow>
                    <Chip 
                      size="small" 
                      label={`${selectedModel.requiredDimensions.width}×${selectedModel.requiredDimensions.height}px`}
                      sx={{ 
                        ...responsiveStyles.components.chip,
                        bgcolor: 'black',
                        color: 'white',
                        borderColor: 'black',
                      }}
                    />
                  </Tooltip>
                  {!isAdminAuthenticated && (
                    <Tooltip title="Users have a fixed camera angle" placement="top" arrow>
                      <Chip 
                        size="small" 
                        label="Fixed camera" 
                        variant="outlined"
                        sx={responsiveStyles.components.chip}
                      />
                    </Tooltip>
                  )}
                  {isAdminAuthenticated && (
                    <Tooltip title="Camera controls enabled" placement="top" arrow>
                      <Chip 
                        size="small" 
                        label="Controls on" 
                        color="success" 
                        variant="outlined"
                        sx={responsiveStyles.components.chip}
                      />
                    </Tooltip>
                  )}
                  {settings?.showValidationChipsForUsers !== false && imageValid && (
                    imageValid.valid ? (
                      <Tooltip title={`Image matches required size`} placement="top" arrow>
                        <Chip 
                          size="small" 
                          label="Image OK" 
                          color="success"
                          sx={responsiveStyles.components.chip}
                        />
                      </Tooltip>
                    ) : (
                      <Tooltip title={`Current: ${imageValid.actual?.w}×${imageValid.actual?.h}px`} placement="top" arrow>
                        <Chip 
                          size="small" 
                          label="Wrong size" 
                          color="warning"
                          sx={responsiveStyles.components.chip}
                        />
                      </Tooltip>
                    )
                  )}
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Render appropriate experience based on user type */}
        {isAdminAuthenticated ? (
          <AdminExperience
            onFileUpload={handleFileUploadClick}
            onExport={handleExport}
            onClearImage={handleClearImage}
            onOpenAdminPanel={openAdminPanel}
            onLogout={handleLogout}
            selectedModel={selectedModel}
            texture={texture}
            isUploading={isLoading}
            showControls={showControls}
            onToggleControls={setShowControls}
            expandedSections={expandedSections}
            onToggleSection={toggleSection}
            isSectionExpanded={isSectionExpanded}
          />
        ) : (
          <UserExperience
            onFileUpload={handleFileUploadClick}
            onExport={handleExport}
            onClearImage={handleClearImage}
            onAdminLogin={() => openAdminPanel()}
            onUserLogin={() => { /* removed */ }}
            onUserRegister={() => { /* removed */ }}
            onLogout={handleLogout}
            onGuestLogin={handleGuestLogin}
            selectedModel={selectedModel}
            texture={texture}
            isUploading={isLoading}
            showControls={showControls}
            onToggleControls={setShowControls}
            expandedSections={expandedSections}
            onToggleSection={toggleSection}
            isSectionExpanded={isSectionExpanded}
          />
        )}
      </Paper>

      {isAdminPanelOpen && <AdminPanel />}
    </>
  );
}; 