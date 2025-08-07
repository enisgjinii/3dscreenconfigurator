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
import { AdminLogin } from './AdminLogin';
import { UserLogin } from './UserLogin';
import { UserRegister } from './UserRegister';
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
import { MeshList } from './MeshList';
import { checkGLBFileExists } from '@/services/firebaseFirestore';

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
    setHighlightedMesh,
    highlightedMesh,
    hiddenMeshes,
    toggleMeshVisibility,
    isLoading,
  } = useStore();

  const {
    models,
    staticModels,
    settings,
    isAdminPanelOpen,
    closeAdminPanel,
    addModel,
    updateModel,
    deleteModel,
    toggleModelActive,
    toggleStaticModelActive,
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

  // Get combined active models from store
  const activeModels = useStore.getState().getActiveModels();
  const inactiveModels = models.filter(model => !model.isActive);
  const activeStaticModels = staticModels.filter(model => model.isActive);
  const inactiveStaticModels = staticModels.filter(model => !model.isActive);

  // Debug logging
  console.log('All models:', models);
  console.log('Static models:', staticModels);
  console.log('Active static models:', activeStaticModels);
  console.log('Combined active models:', activeModels);
  console.log('Selected model:', selectedModel);

  // Ensure selectedModel is valid
  useEffect(() => {
    if (activeModels.length > 0 && (!selectedModel || !activeModels.find(m => m.value === selectedModel.value))) {
      // If no model is selected or selected model is not in active models, select the first one
      setSelectedModel(activeModels[0].value);
    }
  }, [activeModels, selectedModel, setSelectedModel]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [showUserRegister, setShowUserRegister] = useState(false);
  const [pdfQuality, setPdfQuality] = useState<'low' | 'medium' | 'high' | 'ultra'>('high');
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);
  const [currentFileSize, setCurrentFileSize] = useState<number | null>(null);
  const [showPDFGuide, setShowPDFGuide] = useState(false);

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
                {activeModels.map((model) => (
                  <MenuItem key={model.id} value={model.value}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="body2">{model.name}</Typography>
                      {model.category && (
                        <Chip label={model.category} size="small" variant="outlined" />
                      )}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardContent>
        </Card>

        {/* Debug Information - Admin Only */}
        {isAdminAuthenticated && (
          <Card sx={{ mb: 2, bgcolor: 'grey.50' }}>
            <CardContent sx={{ pb: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Debug Info
              </Typography>
              <Box sx={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>
                <div>Firebase Connected: {isFirebaseConnected ? '✅' : '❌'}</div>
                {firebaseError && <div>Error: {firebaseError}</div>}
                <div>Total Models: {models.length}</div>
                <div>Active Models: {activeModels.length}</div>
                <div>Selected Model: {selectedModel?.name || 'None'}</div>
                {selectedModel?.modelPath?.startsWith('firestore://') && (
                  <div>Model Path: {selectedModel.modelPath}</div>
                )}
                {models.length === 0 && (
                  <div style={{ color: 'red', marginTop: 8 }}>
                    ⚠️ No models found. Check Firebase connection and data.
                  </div>
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                <Button 
                  size="small" 
                  variant="outlined" 
                  onClick={() => {
                    useAdminStore.getState().refreshData();
                    enqueueSnackbar('Data refreshed', { variant: 'info' });
                  }}
                >
                  Refresh Data
                </Button>
                {selectedModel?.modelPath?.startsWith('firestore://') && (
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
                    Check Model
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        )}

        {/* Mesh Selection - Admin Only */}
        {selectedModel && isAdminAuthenticated && !selectedModel.modelPath.startsWith('firestore://') && (
          <Card sx={{ mb: 2 }}>
            <CardContent sx={{ pb: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Model Meshes
              </Typography>
              <Box sx={{ maxHeight: 200, overflow: 'auto' }}>
                <MeshList 
                  modelPath={selectedModel.modelPath} 
                  highlightedMesh={highlightedMesh}
                  onMeshSelect={setHighlightedMesh}
                  hiddenMeshes={hiddenMeshes}
                  onToggleVisibility={toggleMeshVisibility}
                />
              </Box>
            </CardContent>
          </Card>
        )}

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
        <PDFProcessingStatus 
          fileName={currentFileName || undefined}
          fileSize={currentFileSize || undefined}
        />

        {/* PDF Quality Settings - Show only when PDF is uploaded or being processed */}
        {(currentFileName?.toLowerCase().endsWith('.pdf') || pdfTotalPages > 1) && (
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

        {/* PDF Help & Troubleshooting */}
        {(currentFileName?.toLowerCase().endsWith('.pdf') || pdfTotalPages > 1 || showPDFGuide) && (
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
            onAdminLogin={() => setShowAdminLogin(true)}
            onUserLogin={() => setShowUserLogin(true)}
            onUserRegister={() => setShowUserRegister(true)}
            onLogout={handleLogout}
            onGuestLogin={handleGuestLogin}
            selectedModel={selectedModel}
            texture={texture}
            isUploading={isLoading}
          />
        )}
      </Paper>

      {/* Dialogs */}
      {showAdminLogin && (
        <AdminLogin
          open={showAdminLogin}
          onClose={() => setShowAdminLogin(false)}
        />
      )}

      {showUserLogin && (
        <UserLogin
          open={showUserLogin}
          onClose={() => setShowUserLogin(false)}
        />
      )}

      {showUserRegister && (
        <UserRegister
          open={showUserRegister}
          onClose={() => setShowUserRegister(false)}
        />
      )}

      {isAdminPanelOpen && <AdminPanel />}
    </>
  );
}; 