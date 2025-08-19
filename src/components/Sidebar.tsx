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
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
// Admin login modal removed; admin enters via hidden URL
// import { UserLogin } from './UserLogin';
// Register removed
import { UserExperience } from './UserExperience';
import { AdminExperience } from './AdminExperience';

import {
  getCanvasPadding,
  getCanvasBackground,
  getCanvasElevation,
} from '@/lib/authUtils';
import { enqueueSnackbar } from 'notistack';
// Firebase removed. No Firestore checks.

export const Sidebar: React.FC = () => {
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
      // If no model is selected or selected model is not in selectable models, select the first one
      setSelectedModel(selectableModels[0].value);
    }
  }, [selectableModels, selectedModel, setSelectedModel]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  // Admin login modal removed
  // const [showUserLogin, setShowUserLogin] = useState(false);
  // const [showUserRegister, setShowUserRegister] = useState(false);
  
  const [imageValid, setImageValid] = useState<null | { valid: boolean; actual?: { w: number; h: number } }>(null);

  // Auto-open admin login for hidden admin URL (/admin or ?admin=1)
  // With no modal, admin reaches panel via hidden URL; login handled inline in Admin Panel.

  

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
    setUploadedImage(null);
    setTexture(null);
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

  return (
    <>
      <Paper
        elevation={getCanvasElevation(isAdminAuthenticated, isUserAuthenticated)}
        sx={{
          width: { xs: '100%', lg: 320 },
          height: { xs: '100%', lg: '100vh' },
          overflow: 'auto',
          backgroundColor: getCanvasBackground(isAdminAuthenticated, isUserAuthenticated),
          p: { xs: 1, sm: 1.5, lg: getCanvasPadding(isAdminAuthenticated, isUserAuthenticated) },
          borderRadius: { xs: 0, lg: 2 },
          borderTop: { xs: '1px solid', lg: 'none' },
          borderColor: 'divider',
        }}
      >
        {/* Quick Start Header */}
        <Card sx={{ mb: { xs: 1, sm: 2 } }}>
          <CardContent sx={{ pb: 1, px: { xs: 1, sm: 2 } }}>
            <Typography 
              variant="subtitle2" 
              fontWeight="bold" 
              gutterBottom
              sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
            >
              3D Texturing
            </Typography>
            <Typography 
              variant="caption" 
              color="text.secondary"
              sx={{ fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
            >
              Choose a model, upload an image (exact size), then generate.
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
        <Card sx={{ mb: { xs: 1, sm: 2 } }}>
          <CardContent sx={{ pb: 1, px: { xs: 1, sm: 2 } }}>
            <Typography 
              variant="subtitle2" 
              fontWeight="bold" 
              gutterBottom
              sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
            >
              Model Selection
            </Typography>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Model</InputLabel>
              <Select
                value={selectedModel?.value || ''}
                onChange={(e) => setSelectedModel(e.target.value)}
                label="Model"
                sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
              >
                {selectableModels.map((model) => (
                  <MenuItem key={model.id} value={model.value}>
                    <Tooltip title={`Requires ${model.requiredDimensions.width}×${model.requiredDimensions.height}px`} placement="right" arrow>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography 
                          variant="body2"
                          sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                        >
                          {model.name}
                        </Typography>
                        {model.category && (
                          <Chip 
                            label={model.category} 
                            size="small" 
                            variant="outlined"
                            sx={{ fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
                          />
                        )}
                      </Box>
                    </Tooltip>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {selectedModel && (
              <Box mt={1} display="flex" alignItems="center" gap={0.5} flexWrap="wrap">
                <Tooltip title={`Required image size`} placement="top" arrow>
                  <Chip 
                    size="small" 
                    label={`${selectedModel.requiredDimensions.width}×${selectedModel.requiredDimensions.height}px`}
                    sx={{ fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
                  />
                </Tooltip>
                {!isAdminAuthenticated && (
                  <Tooltip title="Users have a fixed camera angle" placement="top" arrow>
                    <Chip 
                      size="small" 
                      label="Fixed camera" 
                      variant="outlined"
                      sx={{ fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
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
                      sx={{ fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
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
                        sx={{ fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
                      />
                    </Tooltip>
                  ) : (
                    <Tooltip title={`Current: ${imageValid.actual?.w}×${imageValid.actual?.h}px`} placement="top" arrow>
                      <Chip 
                        size="small" 
                        label="Wrong size" 
                        color="warning"
                        sx={{ fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
                      />
                    </Tooltip>
                  )
                )}
              </Box>
            )}
          </CardContent>
        </Card>

        

        {/* Debug Info removed per request */}

        {/* Model Meshes removed per request */}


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
          />
        )}

        
      </Paper>

      {/* Dialogs */}
      {/* AdminLogin modal removed */}

      {/* User login modal removed */}

      {/* Register modal removed */}

      {isAdminPanelOpen && <AdminPanel />}
    </>
  );
}; 