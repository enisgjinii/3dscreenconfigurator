import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Grid,
  Paper,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Analytics,
  CameraAlt,
  Image,
  CheckCircle,
  Warning,
  Error,
  Info,
  ExpandMore,
  AutoFixHigh,
  Speed,
  Quality,
  Settings,
  PlayArrow,
  Stop,
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdvancedCameraController } from '@/services/cameraController';

export const AdvancedFeatures: React.FC = () => {
  const {
    imageAnalysis,
    validationResult,
    cameraPresets,
    currentCameraPreset,
    isImageOptimizing,
    optimizationResult,
    analyzeImage,
    validateImage,
    optimizeImage,
    switchCameraPreset,
    autoOptimizeImage,
    uploadedImage,
  } = useStore();

  const { isAdminAuthenticated } = useAdminStore();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Only show for admin users
  if (!isAdminAuthenticated) {
    return null;
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      analyzeImage(selectedFile);
    }
  };

  const handleValidate = () => {
    if (selectedFile) {
      validateImage(selectedFile);
    }
  };

  const handleOptimize = () => {
    if (selectedFile) {
      optimizeImage(selectedFile);
    }
  };

  const handleAutoOptimize = () => {
    if (selectedFile) {
      autoOptimizeImage(selectedFile);
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'success';
      case 'good': return 'primary';
      case 'fair': return 'warning';
      case 'poor': return 'error';
      default: return 'default';
    }
  };

  const getValidationSeverity = () => {
    if (!validationResult) return 'info';
    if (validationResult.errors.length > 0) return 'error';
    if (validationResult.warnings.length > 0) return 'warning';
    return 'success';
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Analytics />
        Advanced Features
      </Typography>

      {/* File Selection */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            File Selection
          </Typography>
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
            id="advanced-file-input"
          />
          <label htmlFor="advanced-file-input">
            <Button variant="outlined" component="span" startIcon={<Image />}>
              Select File for Analysis
            </Button>
          </label>
          {selectedFile && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Analysis Actions */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleAnalyze}
            disabled={!selectedFile}
            startIcon={<Analytics />}
          >
            Analyze Image
          </Button>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleValidate}
            disabled={!selectedFile}
            startIcon={<CheckCircle />}
          >
            Validate Image
          </Button>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleOptimize}
            disabled={!selectedFile}
            startIcon={<AutoFixHigh />}
          >
            Optimize Image
          </Button>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Button
            fullWidth
            variant="contained"
            onClick={handleAutoOptimize}
            disabled={!selectedFile || isImageOptimizing}
            startIcon={<Speed />}
          >
            Auto Optimize
          </Button>
        </Grid>
      </Grid>

      {/* Loading State */}
      {isImageOptimizing && (
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Optimizing Image...
            </Typography>
            <LinearProgress />
          </CardContent>
        </Card>
      )}

      {/* Image Analysis Results */}
      {imageAnalysis && (
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Analytics />
              Image Analysis
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2">Basic Information</Typography>
                <List dense>
                  <ListItem>
                    <ListItemText 
                      primary="Dimensions" 
                      secondary={`${imageAnalysis.width} × ${imageAnalysis.height}px`} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Aspect Ratio" 
                      secondary={imageAnalysis.aspectRatio.toFixed(2)} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="File Size" 
                      secondary={`${(imageAnalysis.fileSize / 1024 / 1024).toFixed(2)} MB`} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Format" 
                      secondary={imageAnalysis.format} 
                    />
                  </ListItem>
                </List>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2">Quality Metrics</Typography>
                <List dense>
                  <ListItem>
                    <ListItemText 
                      primary="Quality Level" 
                      secondary={
                        <Chip 
                          label={imageAnalysis.quality.toUpperCase()} 
                          color={getQualityColor(imageAnalysis.quality) as any}
                          size="small"
                        />
                      } 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Brightness" 
                      secondary={`${(imageAnalysis.brightness * 100).toFixed(1)}%`} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Contrast" 
                      secondary={`${(imageAnalysis.contrast * 100).toFixed(1)}%`} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Sharpness" 
                      secondary={`${(imageAnalysis.sharpness * 100).toFixed(1)}%`} 
                    />
                  </ListItem>
                </List>
              </Grid>
            </Grid>

            {imageAnalysis.recommendations.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Recommendations
                </Typography>
                <List dense>
                  {imageAnalysis.recommendations.map((rec, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Info color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={rec} />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {/* Validation Results */}
      {validationResult && (
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircle />
              Validation Results
            </Typography>
            
            <Alert severity={getValidationSeverity() as any} sx={{ mb: 2 }}>
              <Typography variant="body2">
                Score: {(validationResult.score * 100).toFixed(1)}% | 
                Quality: {validationResult.metadata.quality.toUpperCase()}
              </Typography>
            </Alert>

            {validationResult.errors.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="error" gutterBottom>
                  Errors
                </Typography>
                <List dense>
                  {validationResult.errors.map((error, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Error color="error" />
                      </ListItemIcon>
                      <ListItemText primary={error} />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}

            {validationResult.warnings.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="warning.main" gutterBottom>
                  Warnings
                </Typography>
                <List dense>
                  {validationResult.warnings.map((warning, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Warning color="warning" />
                      </ListItemIcon>
                      <ListItemText primary={warning} />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}

            {validationResult.suggestions.length > 0 && (
              <Box>
                <Typography variant="subtitle2" color="info.main" gutterBottom>
                  Suggestions
                </Typography>
                <List dense>
                  {validationResult.suggestions.map((suggestion, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Info color="info" />
                      </ListItemIcon>
                      <ListItemText primary={suggestion} />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {/* Optimization Results */}
      {optimizationResult && (
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AutoFixHigh />
              Optimization Results
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2">Size Comparison</Typography>
                <List dense>
                  <ListItem>
                    <ListItemText 
                      primary="Original Size" 
                      secondary={`${(optimizationResult.originalSize / 1024 / 1024).toFixed(2)} MB`} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Optimized Size" 
                      secondary={`${(optimizationResult.optimizedSize / 1024 / 1024).toFixed(2)} MB`} 
                    />
                  </ListItem>
                </List>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2">Optimization Metrics</Typography>
                <List dense>
                  <ListItem>
                    <ListItemText 
                      primary="Compression Ratio" 
                      secondary={`${(optimizationResult.compressionRatio * 100).toFixed(1)}%`} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Quality Score" 
                      secondary={`${(optimizationResult.qualityScore * 100).toFixed(1)}%`} 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Optimization Applied" 
                      secondary={optimizationResult.optimizationApplied ? 'Yes' : 'No'} 
                    />
                  </ListItem>
                </List>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {/* Camera Presets */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CameraAlt />
            Camera Presets
          </Typography>
          
          <Grid container spacing={1}>
            {cameraPresets.map((preset) => (
              <Grid item xs={12} sm={6} md={4} key={preset.id}>
                <Button
                  fullWidth
                  variant={currentCameraPreset === preset.id ? 'contained' : 'outlined'}
                  onClick={() => switchCameraPreset(preset.id)}
                  startIcon={<CameraAlt />}
                  sx={{ justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <Box>
                    <Typography variant="body2" fontWeight="bold">
                      {preset.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {preset.description}
                    </Typography>
                  </Box>
                </Button>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}; 