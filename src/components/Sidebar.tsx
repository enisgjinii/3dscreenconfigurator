import React, { useRef, useState, useEffect } from 'react';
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
    isAdminAuthenticated,
    isUserAuthenticated,
    currentUser,
    models,
    settings,
    isAdminPanelOpen,
    openAdminPanel,
    closeAdminPanel,
    logout,
    logoutUser,
    createGuestUser,
  } = useAdminStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [showUserRegister, setShowUserRegister] = useState(false);
  const [pdfQuality, setPdfQuality] = useState<'low' | 'medium' | 'high' | 'ultra'>('high');
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);
  const [currentFileSize, setCurrentFileSize] = useState<number | null>(null);
  const [showPDFGuide, setShowPDFGuide] = useState(false);

  const activeModels = models.filter(model => model.isActive);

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
              Select Model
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

        {/* Mesh Selection - Admin Only */}
        {selectedModel && isAdminAuthenticated && (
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