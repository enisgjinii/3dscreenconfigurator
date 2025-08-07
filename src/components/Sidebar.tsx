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
  Info,
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
// Admin login modal removed; admin enters via hidden URL
// import { UserLogin } from './UserLogin';
// Register removed
import { PDFPageSelector } from './PDFPageSelector';
import { PDFQualitySelector } from './PDFQualitySelector';
import { PDFProcessingStatus } from './PDFProcessingStatus';
import { PDFTroubleshootingGuide } from './PDFTroubleshootingGuide';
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
    handlePDFUpload,
    pdfPageNumber,
    pdfTotalPages,
    isLoading,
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
    isFirebaseConnected,
    firebaseError,
  } = useAdminStore();

  // Compute selectable models reactively from admin store
  const selectableModels = (isAdminAuthenticated ? models : models.filter(m => m.visibleToUsers));

  //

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
  const [pdfQuality, setPdfQuality] = useState<'low' | 'medium' | 'high' | 'ultra'>('high');
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);
  const [currentFileSize, setCurrentFileSize] = useState<number | null>(null);
  const [showPDFGuide, setShowPDFGuide] = useState(false);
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
      
      // Track file info for status display
      setCurrentFileName(file.name);
      setCurrentFileSize(file.size);
      
      // Handle PDF files with quality setting
      if (file.type === 'application/pdf') {
        // Use advanced PDF processor with quality setting
        handlePDFUpload(file, 1, pdfQuality); // Start with page 1
      } else {
        // Handle regular image files
        handleImageUpload(file);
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
          width: 320,
          height: '100vh',
          overflow: 'auto',
          backgroundColor: getCanvasBackground(isAdminAuthenticated, isUserAuthenticated),
          p: getCanvasPadding(isAdminAuthenticated, isUserAuthenticated),
        }}
      >
        {/* Quick Start Header */}
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              3D Texturing
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Choose a model, upload an image (exact size), then generate.
            </Typography>
          </CardContent>
        </Card>
        
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,application/pdf"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />

        {/* Model Selection */}
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Model Selection
            </Typography>
            <FormControl fullWidth size="small">
              <InputLabel>Model</InputLabel>
              <Select
                value={selectedModel?.value || ''}
                onChange={(e) => setSelectedModel(e.target.value)}
                label="Model"
              >
                {selectableModels.map((model) => (
                  <MenuItem key={model.id} value={model.value}>
                    <Tooltip title={`Requires ${model.requiredDimensions.width}×${model.requiredDimensions.height}px`} placement="right" arrow>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body2">{model.name}</Typography>
                        {model.category && (
                          <Chip label={model.category} size="small" variant="outlined" />
                        )}
                      </Box>
                    </Tooltip>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {selectedModel && (
              <Box mt={1} display="flex" alignItems="center" gap={1} flexWrap="wrap">
                <Tooltip title={`Required image size`} placement="top" arrow>
                  <Chip size="small" label={`${selectedModel.requiredDimensions.width}×${selectedModel.requiredDimensions.height}px`} />
                </Tooltip>
                {!isAdminAuthenticated && (
                  <Tooltip title="Users have a fixed camera angle" placement="top" arrow>
                    <Chip size="small" label="Fixed camera" variant="outlined" />
                  </Tooltip>
                )}
                {isAdminAuthenticated && (
                  <Tooltip title="Admin camera controls enabled" placement="top" arrow>
                    <Chip size="small" label="Controls on" color="success" variant="outlined" />
                  </Tooltip>
                )}
                {settings?.showValidationChipsForUsers !== false && imageValid && (
                  imageValid.valid ? (
                    <Tooltip title={`Image matches required size`} placement="top" arrow>
                      <Chip size="small" label="Image OK" color="success" />
                    </Tooltip>
                  ) : (
                    <Tooltip title={`Current: ${imageValid.actual?.w}×${imageValid.actual?.h}px`} placement="top" arrow>
                      <Chip size="small" label="Wrong size" color="warning" />
                    </Tooltip>
                  )
                )}
              </Box>
            )}
          </CardContent>
        </Card>

        

        {/* Debug Info removed per request */}

        {/* Model Meshes removed per request */}

        {/* Firestore Model Info - Admin Only */}
        {selectedModel && isAdminAuthenticated && selectedModel.modelPath.startsWith('firestore://') && (
          <Card sx={{ mb: 2, bgcolor: 'info.50' }}>
            <CardContent sx={{ pb: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Firestore Model
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                This model is stored in Firestore. Mesh selection is not available for Firestore models.
              </Typography>
              <Button 
                size="small" 
                variant="outlined" 
                onClick={async () => {
                  const docId = selectedModel.modelPath.replace('firestore://', '');
                  const exists = await checkGLBFileExists(docId);
                  enqueueSnackbar(
                    `Model ${exists ? 'exists' : 'does not exist'} in Firestore`, 
                    { variant: exists ? 'success' : 'error' }
                  );
                }}
              >
                Check Model Status
              </Button>
            </CardContent>
          </Card>
        )}

        {/* PDF Processing Status */}
        {settings?.showPDFToolsForUsers !== false && (currentFileName || currentFileSize || pdfTotalPages > 1) && (
          <Card sx={{ mb: 2 }}>
            <CardContent sx={{ pb: 1 }}>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Info fontSize="small" color="action" />
                <Typography variant="subtitle2" fontWeight="bold">
                  PDF Status
                </Typography>
              </Box>
              <Tooltip title="PDF processing progress" placement="top" arrow>
                <Box>
                  <PDFProcessingStatus 
                    fileName={currentFileName || undefined}
                    fileSize={currentFileSize || undefined}
                  />
                </Box>
              </Tooltip>
            </CardContent>
          </Card>
        )}

        {/* PDF Quality Settings - Show only when PDF is uploaded or being processed */}
        {settings?.showPDFToolsForUsers !== false && (currentFileName?.toLowerCase().endsWith('.pdf') || pdfTotalPages > 1) && (
          <PDFQualitySelector
            quality={pdfQuality}
            onQualityChange={(quality) => {
              setPdfQuality(quality);
              // Re-process current PDF with new quality if available
              const fileInput = fileInputRef.current;
              if (fileInput?.files?.[0] && fileInput.files[0].type === 'application/pdf') {
                handlePDFUpload(fileInput.files[0], pdfPageNumber, quality);
              }
            }}
            disabled={isLoading}
          />
        )}

        {/* PDF Page Navigation */}
        {settings?.showPDFToolsForUsers !== false && (
        <PDFPageSelector 
          onPageChange={(pageNumber) => {
            // Re-upload the current file with the new page number
            const fileInput = fileInputRef.current;
            if (fileInput?.files?.[0]) {
              handlePDFUpload(fileInput.files[0], pageNumber, pdfQuality);
            }
          }}
          disabled={isLoading}
        />
        )}

        {/* PDF Help & Troubleshooting */}
        {settings?.showHelpForUsers !== false && (currentFileName?.toLowerCase().endsWith('.pdf') || pdfTotalPages > 1 || showPDFGuide) && (
          <Card sx={{ mb: 2 }}>
            <CardContent sx={{ pb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold">
                  PDF Help & Tips
                </Typography>
                <Button
                  size="small"
                  variant={showPDFGuide ? 'contained' : 'outlined'}
                  onClick={() => setShowPDFGuide(!showPDFGuide)}
                  sx={{ minWidth: 'auto', px: 1 }}
                >
                  {showPDFGuide ? 'Hide' : 'Help'}
                </Button>
              </Box>
              
              {showPDFGuide && (
                <PDFTroubleshootingGuide 
                  show={showPDFGuide}
                  onClose={() => setShowPDFGuide(false)}
                />
              )}
              
              {!showPDFGuide && (
                <Typography variant="caption" color="text.secondary">
                  Having issues with PDF processing? Click "Help" for troubleshooting tips and best practices.
                </Typography>
              )}
            </CardContent>
          </Card>
        )}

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