import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  IconButton,
  Divider,
  Chip,
  Stack,
  Grid
} from '@mui/material';
import {
  CloudUpload,
  Settings,
  Camera,
  Download,
  Undo,
  Redo,
  Delete,
  Image as ImageIcon,
  RotateLeft,
  RotateRight,
  ZoomIn,
  Palette,
  Brightness6,
  Contrast,
  Saturation
} from '@mui/icons-material';

interface SidebarProps {
  uploadedImage: string | null;
  selectedModel: any;
  imageRotation: number;
  imageScale: number;
  brightness: number;
  contrast: number;
  saturation: number;
  lightingPreset: any;
  exportFormat: any;
  exportQuality: number;
  isLoading: boolean;
  canUndo: boolean;
  canRedo: boolean;
  dragActive: boolean;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDrag: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onClearTexture: () => void;
  onRotationChange: (rotation: number) => void;
  onScaleChange: (scale: number) => void;
  onBrightnessChange: (brightness: number) => void;
  onContrastChange: (contrast: number) => void;
  onSaturationChange: (saturation: number) => void;
  onModelChange: (value: string) => void;
  onLightingChange: (value: string) => void;
  onExportFormatChange: (value: string) => void;
  onExportQualityChange: (quality: number) => void;
  onUndo: () => void;
  onRedo: () => void;
  onDownload: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  MODEL_OPTIONS: any[];
  LIGHTING_PRESETS: any[];
  EXPORT_FORMATS: any[];
}

export function Sidebar({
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
  canUndo,
  canRedo,
  dragActive,
  onImageUpload,
  onDrag,
  onDrop,
  onClearTexture,
  onRotationChange,
  onScaleChange,
  onBrightnessChange,
  onContrastChange,
  onSaturationChange,
  onModelChange,
  onLightingChange,
  onExportFormatChange,
  onExportQualityChange,
  onUndo,
  onRedo,
  onDownload,
  fileInputRef,
  MODEL_OPTIONS,
  LIGHTING_PRESETS,
  EXPORT_FORMATS
}: SidebarProps) {
  return (
    <Box
      sx={{
        width: 320,
        height: '100vh',
        borderRight: 1,
        borderColor: 'divider',
        overflow: 'auto',
        bgcolor: 'background.paper'
      }}
    >
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {/* File Upload Section */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <ImageIcon />
            <Typography variant="h6">Upload Image</Typography>
          </Box>
          
          <Box
            onClick={() => fileInputRef.current?.click()}
            onDragEnter={onDrag}
            onDragLeave={onDrag}
            onDragOver={onDrag}
            onDrop={onDrop}
            sx={{
              border: 2,
              borderStyle: 'dashed',
              borderColor: dragActive ? 'primary.main' : 'divider',
              borderRadius: 1,
              p: 3,
              textAlign: 'center',
              cursor: 'pointer',
              bgcolor: dragActive ? 'primary.50' : 'transparent',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'primary.50'
              }
            }}
          >
            <CloudUpload sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              {dragActive ? 'Drop your image here' : 'Click or drag & drop'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              JPG, PNG, WebP
            </Typography>
          </Box>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={onImageUpload}
            style={{ display: 'none' }}
          />
          
          {uploadedImage && (
            <Box sx={{ mt: 2, p: 1, bgcolor: 'success.50', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ImageIcon sx={{ fontSize: 16 }} />
                <Typography variant="body2" color="success.main">
                  Image loaded
                </Typography>
              </Box>
              <IconButton size="small" onClick={onClearTexture} color="error">
                <Delete />
              </IconButton>
            </Box>
          )}
        </Paper>

        {/* Model Settings */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Settings />
            <Typography variant="h6">Model</Typography>
          </Box>
          
          <FormControl fullWidth size="small">
            <InputLabel>Select Model</InputLabel>
            <Select
              value={selectedModel.value}
              label="Select Model"
              onChange={(e) => onModelChange(e.target.value)}
            >
              {MODEL_OPTIONS.map((model) => (
                <MenuItem key={model.value} value={model.value}>
                  {model.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>

        {/* Image Controls */}
        {uploadedImage && (
          <>
            {/* Rotation Controls */}
            <Paper elevation={1} sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <RotateRight />
                <Typography variant="h6">Rotation</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <IconButton onClick={() => onRotationChange(imageRotation - 90)}>
                  <RotateLeft />
                </IconButton>
                <Box sx={{ flex: 1, textAlign: 'center', p: 1, border: 1, borderColor: 'divider', borderRadius: 1 }}>
                  <Typography variant="body2" fontWeight="medium">
                    {imageRotation}°
                  </Typography>
                </Box>
                <IconButton onClick={() => onRotationChange(imageRotation + 90)}>
                  <RotateRight />
                </IconButton>
              </Box>
              
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    onClick={() => onRotationChange(0)}
                  >
                    Reset
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    onClick={() => onRotationChange(180)}
                  >
                    Flip
                  </Button>
                </Grid>
              </Grid>
              
              {/* Fine Rotation Control */}
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" fontWeight="medium">Fine Rotation</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {imageRotation}°
                  </Typography>
                </Box>
                <Slider
                  min={-180}
                  max={180}
                  step={1}
                  value={imageRotation}
                  onChange={(_, value) => onRotationChange(value as number)}
                  size="small"
                />
              </Box>
            </Paper>

            {/* Transform Controls */}
            <Paper elevation={1} sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <ZoomIn />
                <Typography variant="h6">Transform</Typography>
              </Box>
              
              <Stack spacing={2}>
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" fontWeight="medium">Scale</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {imageScale.toFixed(1)}x
                    </Typography>
                  </Box>
                  <Slider
                    min={0.1}
                    max={3}
                    step={0.1}
                    value={imageScale}
                    onChange={(_, value) => onScaleChange(value as number)}
                    size="small"
                  />
                </Box>
                
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" fontWeight="medium">Brightness</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {brightness.toFixed(1)}
                    </Typography>
                  </Box>
                  <Slider
                    min={0}
                    max={2}
                    step={0.1}
                    value={brightness}
                    onChange={(_, value) => onBrightnessChange(value as number)}
                    size="small"
                  />
                </Box>
                
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" fontWeight="medium">Contrast</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {contrast.toFixed(1)}
                    </Typography>
                  </Box>
                  <Slider
                    min={0}
                    max={2}
                    step={0.1}
                    value={contrast}
                    onChange={(_, value) => onContrastChange(value as number)}
                    size="small"
                  />
                </Box>
                
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" fontWeight="medium">Saturation</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {saturation.toFixed(1)}
                    </Typography>
                  </Box>
                  <Slider
                    min={0}
                    max={2}
                    step={0.1}
                    value={saturation}
                    onChange={(_, value) => onSaturationChange(value as number)}
                    size="small"
                  />
                </Box>
              </Stack>
            </Paper>
          </>
        )}

        {/* Scene Settings */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Camera />
            <Typography variant="h6">Scene</Typography>
          </Box>
          
          <FormControl fullWidth size="small">
            <InputLabel>Lighting</InputLabel>
            <Select
              value={lightingPreset.value}
              label="Lighting"
              onChange={(e) => onLightingChange(e.target.value)}
            >
              {LIGHTING_PRESETS.map((preset) => (
                <MenuItem key={preset.value} value={preset.value}>
                  {preset.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>

        {/* Export Settings */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Download />
            <Typography variant="h6">Export</Typography>
          </Box>
          
          <Stack spacing={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Format</InputLabel>
              <Select
                value={exportFormat.value}
                label="Format"
                onChange={(e) => onExportFormatChange(e.target.value)}
              >
                {EXPORT_FORMATS.map((format) => (
                  <MenuItem key={format.value} value={format.value}>
                    {format.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="medium">Quality</Typography>
                <Typography variant="caption" color="text.secondary">
                  {Math.round(exportQuality * 100)}%
                </Typography>
              </Box>
              <Slider
                min={0.1}
                max={1}
                step={0.1}
                value={exportQuality}
                onChange={(_, value) => onExportQualityChange(value as number)}
                size="small"
              />
            </Box>
          </Stack>
        </Paper>

        {/* Action Buttons */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Palette />
            <Typography variant="h6">Actions</Typography>
          </Box>
          
          <Stack spacing={2}>
            <Grid container spacing={1}>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  size="small"
                  fullWidth
                  onClick={onUndo}
                  disabled={!canUndo}
                  startIcon={<Undo />}
                >
                  Undo
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  size="small"
                  fullWidth
                  onClick={onRedo}
                  disabled={!canRedo}
                  startIcon={<Redo />}
                >
                  Redo
                </Button>
              </Grid>
            </Grid>
            
            <Button
              variant="contained"
              fullWidth
              onClick={onDownload}
              disabled={!uploadedImage || isLoading}
              startIcon={<Download />}
            >
              {isLoading ? 'Loading...' : 'Export Render'}
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
} 