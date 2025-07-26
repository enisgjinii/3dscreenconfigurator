import React, { useRef, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Slider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Paper,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Undo,
  Redo,
  Download,
  Delete,
  CloudUpload,
  AdminPanelSettings,
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
import { AdminLogin } from './AdminLogin';

export const Sidebar: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    uploadedImage,
    selectedModel,
    imageRotation,
    imageScale,
    brightness,
    contrast,
    saturation,
    lightingPreset,
    exportFormat,
    exportQuality,
    isLoading,
    dragActive,
    setDragActive,
    handleImageUpload,
    handleDrop,
    handleClearTexture,
    setImageRotation,
    setImageScale,
    setBrightness,
    setContrast,
    setSaturation,
    setSelectedModel,
    setLightingPreset,
    setExportFormat,
    setExportQuality,
    handleUndo,
    handleRedo,
    canUndo,
    canRedo,
    handleDownload,
  } = useStore();

  const {
    models,
    settings,
    isAdminAuthenticated,
    isAdminPanelOpen,
    openAdminPanel,
    closeAdminPanel,
  } = useAdminStore();

  const [showAdminLogin, setShowAdminLogin] = useState(false);

  const activeModels = models.filter(model => model.isActive);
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

  const handleFileUploadClick = () => {
    fileInputRef.current?.click();
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  return (
    <>
      <Paper
        elevation={4}
        sx={{
          width: 360,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          overflowY: 'auto',
          bgcolor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Controls
          </Typography>
          {isAdminAuthenticated && (
            <Tooltip title="Admin Panel">
              <IconButton onClick={openAdminPanel} color="primary">
                <AdminPanelSettings />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* Show required image dimensions for the selected model */}
        {selectedModel && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Required image size: {selectedModel.requiredDimensions.width} x {selectedModel.requiredDimensions.height} px
          </Typography>
        )}

        {/* History */}
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <Tooltip title="Undo">
            <span>
              <IconButton onClick={handleUndo} disabled={!canUndo()}>
                <Undo />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Redo">
            <span>
              <IconButton onClick={handleRedo} disabled={!canRedo()}>
                <Redo />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
        <Divider sx={{ my: 2 }} />

        {/* Image Upload */}
        <Box
          onDragEnter={onDrag}
          onDragLeave={onDrag}
          onDragOver={onDrag}
          onDrop={handleDrop}
          onClick={handleFileUploadClick}
          sx={{
            border: `2px dashed ${dragActive ? 'primary.main' : 'grey.500'}`,
            borderRadius: 2,
            p: 3,
            textAlign: 'center',
            cursor: 'pointer',
            bgcolor: dragActive ? 'action.hover' : 'transparent',
            mb: 2,
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => e.target.files && handleImageUpload(e.target.files[0])}
          />
          <CloudUpload sx={{ fontSize: 48, color: 'grey.500' }} />
          <Typography>Drag & drop or click to upload</Typography>
        </Box>

        {uploadedImage && (
          <Button
            startIcon={<Delete />}
            onClick={handleClearTexture}
            color="error"
            variant="outlined"
            sx={{ mb: 2 }}
          >
            Clear Image
          </Button>
        )}

        {/* Image Adjustments */}
        <Box sx={{ mb: 2 }}>
          <Typography gutterBottom>Rotation</Typography>
          <Slider
            value={imageRotation}
            onChange={(_, v) => setImageRotation(v as number)}
            min={0}
            max={360}
            step={1}
            valueLabelDisplay="auto"
            disabled={!uploadedImage || isLoading}
          />
          <Typography gutterBottom>Scale</Typography>
          <Slider
            value={imageScale}
            onChange={(_, v) => setImageScale(v as number)}
            min={0.1}
            max={3}
            step={0.01}
            valueLabelDisplay="auto"
            disabled={!uploadedImage || isLoading}
          />
          <Typography gutterBottom>Brightness</Typography>
          <Slider
            value={brightness}
            onChange={(_, v) => setBrightness(v as number)}
            min={0}
            max={2}
            step={0.01}
            valueLabelDisplay="auto"
            disabled={!uploadedImage || isLoading}
          />
          <Typography gutterBottom>Contrast</Typography>
          <Slider
            value={contrast}
            onChange={(_, v) => setContrast(v as number)}
            min={0}
            max={2}
            step={0.01}
            valueLabelDisplay="auto"
            disabled={!uploadedImage || isLoading}
          />
          <Typography gutterBottom>Saturation</Typography>
          <Slider
            value={saturation}
            onChange={(_, v) => setSaturation(v as number)}
            min={0}
            max={2}
            step={0.01}
            valueLabelDisplay="auto"
            disabled={!uploadedImage || isLoading}
          />
        </Box>
        <Divider sx={{ my: 2 }} />

        {/* Scene Settings */}
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Model</InputLabel>
          <Select
            value={selectedModel?.value || ''}
            label="Model"
            onChange={(e) => setSelectedModel(e.target.value)}
          >
            {activeModels.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Lighting</InputLabel>
          <Select
            value={lightingPreset.value}
            label="Lighting"
            onChange={(e) => setLightingPreset(e.target.value)}
          >
            {LIGHTING_PRESETS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Divider sx={{ my: 2 }} />

        {/* Export Settings */}
        <Typography variant="h6" gutterBottom>Export</Typography>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Format</InputLabel>
          <Select
            value={exportFormat.value}
            label="Format"
            onChange={(e) => setExportFormat(e.target.value)}
          >
            {EXPORT_FORMATS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Typography gutterBottom>Quality</Typography>
        <Slider
          value={exportQuality}
          onChange={(_, v) => setExportQuality(v as number)}
          min={0.1}
          max={1}
          step={0.1}
          valueLabelDisplay="auto"
          disabled={exportFormat.value === 'png'}
        />

        <Button
          startIcon={<Download />}
          variant="contained"
          color="primary"
          onClick={() => handleDownload(document.querySelector('canvas'))}
          disabled={isLoading}
          sx={{ mt: 'auto' }}
        >
          Download Render
        </Button>

        {/* Admin Login Button (if not authenticated) */}
        {!isAdminAuthenticated && (
          <Button
            startIcon={<AdminPanelSettings />}
            variant="outlined"
            onClick={() => setShowAdminLogin(true)}
            sx={{ mt: 2 }}
          >
            Admin Login
          </Button>
        )}
      </Paper>

      {/* Admin Components */}
      <AdminPanel />
      <AdminLogin open={showAdminLogin} onClose={() => setShowAdminLogin(false)} />
    </>
  );
}; 