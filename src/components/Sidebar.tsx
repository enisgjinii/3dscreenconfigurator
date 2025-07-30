import React, { useRef, useState, useEffect } from 'react';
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
  Avatar,
  Menu,
  ListItemIcon,
  ListItemText,
  Chip,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Undo,
  Redo,
  Download,
  Delete,
  CloudUpload,
  AdminPanelSettings,
  Person,
  Login,
  Logout,
  AccountCircle,
  Settings,
  Visibility,
  VisibilityOff,
  Info,
  Warning,
  CheckCircle,
  MoreVert,
  Refresh,
  ZoomIn,
  ZoomOut,
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
import { AdminLogin } from './AdminLogin';
import { UserLogin } from './UserLogin';
import { UserRegister } from './UserRegister';
import { AdvancedFeatures } from './AdvancedFeatures';
import {
  getUserRole,
  getDisplayName,
  getDisplayDescription,
  shouldShowAdminPanel,
  getSidebarWidth,
} from '@/lib/authUtils';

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
    selfIllumination,
    pdfPageNumber,
    pdfTotalPages,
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
    setSelfIllumination,
    setPdfPageNumber,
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
    isUserAuthenticated,
    isGuestUser,
    currentUser,
    isAdminPanelOpen,
    openAdminPanel,
    closeAdminPanel,
    logout,
    logoutUser,
  } = useAdminStore();

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [showUserRegister, setShowUserRegister] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const activeModels = models.filter(model => model.isActive);

  // Mobile network status monitoring
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  const userRole = getUserRole(isAdminAuthenticated, isUserAuthenticated, isGuestUser, currentUser);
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

  // Check if admin mode is active via URL
  const isAdminMode = () => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('admin') === '1';
  };

  const isAdminView = isAdminMode() || isAdminAuthenticated;
  const isUserView = isUserAuthenticated && !isAdminAuthenticated;

  const handleFileUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleUserLogout = () => {
    logoutUser();
    handleUserMenuClose();
  };

  const handleAdminLogout = () => {
    logout();
    handleUserMenuClose();
  };

  const getUserDisplayName = () => {
    return getDisplayName(isAdminAuthenticated, isUserAuthenticated, isGuestUser, currentUser);
  };

  return (
    <>
      <Paper
        elevation={3}
        sx={{
          width: { xs: '100%', md: getSidebarWidth(isAdminAuthenticated, isUserAuthenticated, isGuestUser) },
          height: { xs: 'auto', md: '100vh' },
          p: { xs: 2, sm: 3 },
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 2, sm: 3 },
          overflowY: 'auto',
          borderRadius: { xs: '8px 8px 0 0', md: '0' },
          maxHeight: { xs: '40vh', md: '100vh' },
        }}
      >
        {/* User Role Indicator */}
        {userRole.type === 'admin' && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight="bold">
              <AdminPanelSettings sx={{ mr: 1, verticalAlign: 'middle' }} />
              ADMIN MODE ACTIVE
            </Typography>
            <Typography variant="caption" display="block" sx={{ mt: 0.5 }}>
              Full access to all features and controls
            </Typography>
          </Alert>
        )}

        {/* Mobile Status Bar */}
        <Box sx={{ 
          display: { xs: 'flex', md: 'none' }, 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 2,
          p: 1,
          bgcolor: 'background.paper',
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: uploadedImage ? 'success.main' : 'grey.400',
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {uploadedImage ? 'Image Ready' : 'No Image'}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: selectedModel ? 'success.main' : 'grey.400',
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {selectedModel ? 'Model Selected' : 'No Model'}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: isOnline ? 'success.main' : 'error.main',
                animation: isOnline ? 'pulse 2s infinite' : 'none'
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {isOnline ? 'Online' : 'Offline'}
            </Typography>
          </Box>
        </Box>
        {/* Comprehensive Status Info */}
        <Alert severity="info" sx={{ mb: 2 }}>
          <Typography variant="body2" fontWeight="bold" sx={{ mb: 0.5 }}>
            {userRole.type === 'admin' && (
              <>
                <AdminPanelSettings sx={{ mr: 1, verticalAlign: 'middle' }} />
                ADMIN MODE
              </>
            )}
            {userRole.type === 'user' && (
              <>
                <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                USER MODE
              </>
            )}
            {userRole.type === 'guest' && (
              <>
                <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                GUEST MODE
              </>
            )}
          </Typography>
          <Typography variant="caption" display="block">
            {userRole.type === 'admin' && 'Full access to all features, camera controls, model management, and advanced settings.'}
            {userRole.type === 'user' && 'Enhanced experience with camera controls and export features available.'}
            {userRole.type === 'guest' && 'Limited access - sign in for camera controls, export, and advanced features.'}
          </Typography>
        </Alert>

        {/* User Authentication Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          {isUserAuthenticated || isAdminAuthenticated ? (
            <>
              <Avatar
                sx={{ 
                  bgcolor: userRole.type === 'admin' ? 'error.main' : isGuestUser ? 'warning.main' : 'primary.main',
                  cursor: 'pointer'
                }}
                onClick={handleUserMenuOpen}
              >
                {userRole.type === 'admin' ? <AdminPanelSettings /> : <Person />}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold">
                  {getUserDisplayName()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {getDisplayDescription(isAdminAuthenticated, isUserAuthenticated, isGuestUser, currentUser)}
                </Typography>
              </Box>
              <IconButton size="small" onClick={handleUserMenuOpen}>
                <Settings />
              </IconButton>
            </>
          ) : (
            <>
              <Avatar sx={{ bgcolor: 'grey.300' }}>
                <Person />
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold">
                  Guest User
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Sign in for enhanced features
                </Typography>
              </Box>
              <Button
                size="small"
                variant="outlined"
                startIcon={<Login />}
                onClick={() => setShowUserLogin(true)}
              >
                Sign In
              </Button>
            </>
          )}
        </Box>

        <Menu
          anchorEl={userMenuAnchor}
          open={Boolean(userMenuAnchor)}
          onClose={handleUserMenuClose}
          PaperProps={{
            sx: { minWidth: 200 }
          }}
        >
          <MenuItem onClick={handleUserMenuClose}>
            <ListItemIcon>
              <AccountCircle />
            </ListItemIcon>
            <ListItemText primary="Profile" />
          </MenuItem>
          <MenuItem onClick={handleUserMenuClose}>
            <ListItemIcon>
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </MenuItem>
          <Divider />
          {isAdminAuthenticated && (
            <MenuItem onClick={openAdminPanel}>
              <ListItemIcon>
                <AdminPanelSettings />
              </ListItemIcon>
              <ListItemText primary="Admin Panel" />
            </MenuItem>
          )}
          <Divider />
          <MenuItem onClick={isAdminAuthenticated ? handleAdminLogout : handleUserLogout}>
            <ListItemIcon>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Sign Out" />
          </MenuItem>
        </Menu>

        <Divider />

        {/* File Upload Section */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Upload Image or PDF
          </Typography>
          
          <Box
            sx={{
              border: '2px dashed',
              borderColor: dragActive ? 'primary.main' : 'grey.300',
              borderRadius: 2,
              p: { xs: 2, sm: 3 },
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
              bgcolor: dragActive ? 'primary.50' : 'transparent',
              minHeight: { xs: 120, sm: 160 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              handleDrop(e);
              setDragActive(false);
            }}
            onClick={() => {
              // Haptic feedback for mobile
              if ('vibrate' in navigator) {
                navigator.vibrate(25);
              }
              handleFileUploadClick();
            }}
          >
            <CloudUpload sx={{ fontSize: { xs: 36, sm: 48 }, color: 'grey.400', mb: { xs: 1, sm: 2 } }} />
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
              {window.innerWidth < 600 ? 'Tap to upload image' : 'Drag & drop an image here or click to browse'}
            </Typography>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
              style={{ display: 'none' }}
            />
          </Box>
        </Box>

        {/* PDF Page Selection - Only show if PDF is uploaded */}
        {uploadedImage && pdfTotalPages > 1 && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" gutterBottom>
              PDF Page Selection
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Page {pdfPageNumber} of {pdfTotalPages}
              </Typography>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  const newPage = Math.max(1, pdfPageNumber - 1);
                  setPdfPageNumber(newPage);
                  // TODO: Re-render PDF with new page
                }}
                disabled={pdfPageNumber <= 1}
              >
                Previous
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  const newPage = Math.min(pdfTotalPages, pdfPageNumber + 1);
                  setPdfPageNumber(newPage);
                  // TODO: Re-render PDF with new page
                }}
                disabled={pdfPageNumber >= pdfTotalPages}
              >
                Next
              </Button>
            </Box>
          </Box>
        )}

        {/* Model Selection */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Select Model
            {userRole.type === 'admin' && (
              <Chip 
                label={`${activeModels.length} active`} 
                size="small" 
                color="info" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            )}
          </Typography>
          <FormControl fullWidth>
            <InputLabel>3D Model</InputLabel>
            <Select
              value={selectedModel?.value || ''}
              onChange={(e) => setSelectedModel(e.target.value)}
              label="3D Model"
              sx={{
                '& .MuiSelect-select': {
                  minHeight: { xs: '48px', sm: 'auto' },
                  fontSize: { xs: '1rem', sm: 'inherit' }
                }
              }}
            >
              {activeModels.map((model) => (
                <MenuItem key={model.id} value={model.value}>
                  {model.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {selectedModel && (
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Required: {selectedModel.requiredDimensions.width}×{selectedModel.requiredDimensions.height}px
            </Typography>
          )}
          {userRole.type === 'admin' && (
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Total models: {models.length} | Active: {activeModels.length}
            </Typography>
          )}
          {userRole.type === 'guest' && (
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Sign in to access more models and features
            </Typography>
          )}
        </Box>

        {/* Image Adjustments - Admin only */}
        {userRole.type === 'admin' && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Image Adjustments
              <Chip 
                label="ADMIN" 
                size="small" 
                color="error" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography gutterBottom>Rotation</Typography>
              <Slider
                value={imageRotation}
                onChange={(_, value) => setImageRotation(value as number)}
                min={0}
                max={360}
                valueLabelDisplay="auto"
                sx={{
                  '& .MuiSlider-thumb': {
                    width: { xs: 24, sm: 20 },
                    height: { xs: 24, sm: 20 },
                  },
                  '& .MuiSlider-track': {
                    height: { xs: 6, sm: 4 },
                  },
                  '& .MuiSlider-rail': {
                    height: { xs: 6, sm: 4 },
                  }
                }}
              />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography gutterBottom>Scale</Typography>
              <Slider
                value={imageScale}
                onChange={(_, value) => setImageScale(value as number)}
                min={0.05}
                max={2}
                step={0.05}
                valueLabelDisplay="auto"
                sx={{
                  '& .MuiSlider-thumb': {
                    width: { xs: 24, sm: 20 },
                    height: { xs: 24, sm: 20 },
                  },
                  '& .MuiSlider-track': {
                    height: { xs: 6, sm: 4 },
                  },
                  '& .MuiSlider-rail': {
                    height: { xs: 6, sm: 4 },
                  }
                }}
              />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography gutterBottom>Brightness</Typography>
              <Slider
                value={brightness}
                onChange={(_, value) => setBrightness(value as number)}
                min={0}
                max={2}
                step={0.1}
                valueLabelDisplay="auto"
                sx={{
                  '& .MuiSlider-thumb': {
                    width: { xs: 24, sm: 20 },
                    height: { xs: 24, sm: 20 },
                  },
                  '& .MuiSlider-track': {
                    height: { xs: 6, sm: 4 },
                  },
                  '& .MuiSlider-rail': {
                    height: { xs: 6, sm: 4 },
                  }
                }}
              />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography gutterBottom>Contrast</Typography>
              <Slider
                value={contrast}
                onChange={(_, value) => setContrast(value as number)}
                min={0}
                max={2}
                step={0.1}
                valueLabelDisplay="auto"
                sx={{
                  '& .MuiSlider-thumb': {
                    width: { xs: 24, sm: 20 },
                    height: { xs: 24, sm: 20 },
                  },
                  '& .MuiSlider-track': {
                    height: { xs: 6, sm: 4 },
                  },
                  '& .MuiSlider-rail': {
                    height: { xs: 6, sm: 4 },
                  }
                }}
              />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography gutterBottom>Saturation</Typography>
              <Slider
                value={saturation}
                onChange={(_, value) => setSaturation(value as number)}
                min={0}
                max={2}
                step={0.1}
                valueLabelDisplay="auto"
                sx={{
                  '& .MuiSlider-thumb': {
                    width: { xs: 24, sm: 20 },
                    height: { xs: 24, sm: 20 },
                  },
                  '& .MuiSlider-track': {
                    height: { xs: 6, sm: 4 },
                  },
                  '& .MuiSlider-rail': {
                    height: { xs: 6, sm: 4 },
                  }
                }}
              />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography gutterBottom>Self-Illumination</Typography>
              <Slider
                value={selfIllumination}
                onChange={(_, value) => setSelfIllumination(value as number)}
                min={0}
                max={1}
                step={0.1}
                valueLabelDisplay="auto"
                sx={{
                  '& .MuiSlider-thumb': {
                    width: { xs: 24, sm: 20 },
                    height: { xs: 24, sm: 20 },
                  },
                  '& .MuiSlider-track': {
                    height: { xs: 6, sm: 4 },
                  },
                  '& .MuiSlider-rail': {
                    height: { xs: 6, sm: 4 },
                  }
                }}
              />
            </Box>
          </Box>
        )}

        {/* Simple User Interface - For non-admin users */}
        {userRole.type !== 'admin' && uploadedImage && selectedModel && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Ready to Submit
            </Typography>
            <Alert severity="success" sx={{ mb: 2 }}>
              <Typography variant="body2">
                ✓ Image uploaded successfully
                <br />
                ✓ Model selected: {selectedModel.name}
                <br />
                ✓ Ready for submission
              </Typography>
            </Alert>
            
            {/* Mobile Quick Actions */}
            <Box sx={{ 
              display: { xs: 'flex', md: 'none' }, 
              gap: 1, 
              mb: 2,
              flexWrap: 'wrap'
            }}>
              <Chip 
                label="Preview" 
                size="small" 
                color="primary" 
                variant="outlined"
                onClick={() => {
                  // Quick preview action
                  import('notistack').then(({ enqueueSnackbar }) => {
                    enqueueSnackbar('Preview mode activated', { variant: 'info' });
                  });
                }}
                sx={{ fontSize: '0.7rem' }}
              />
              <Chip 
                label="Reset" 
                size="small" 
                color="default" 
                variant="outlined"
                onClick={handleClearTexture}
                sx={{ fontSize: '0.7rem' }}
              />
            </Box>
          </Box>
        )}

        {/* Lighting and Export - Admin only */}
        {userRole.type === 'admin' && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Lighting & Export
              <Chip 
                label="ADMIN" 
                size="small" 
                color="error" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            </Typography>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Lighting Preset</InputLabel>
            <Select
              value={lightingPreset.value}
              onChange={(e) => setLightingPreset(e.target.value)}
              label="Lighting Preset"
              sx={{
                '& .MuiSelect-select': {
                  minHeight: { xs: '48px', sm: 'auto' },
                  fontSize: { xs: '1rem', sm: 'inherit' }
                }
              }}
            >
              {LIGHTING_PRESETS.map((preset) => (
                <MenuItem key={preset.value} value={preset.value}>
                  {preset.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Export Format</InputLabel>
            <Select
              value={exportFormat.value}
              onChange={(e) => setExportFormat(e.target.value)}
              label="Export Format"
              sx={{
                '& .MuiSelect-select': {
                  minHeight: { xs: '48px', sm: 'auto' },
                  fontSize: { xs: '1rem', sm: 'inherit' }
                }
              }}
            >
              {EXPORT_FORMATS.map((format) => (
                <MenuItem key={format.value} value={format.value}>
                  {format.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <Box sx={{ mb: 2 }}>
            <Typography gutterBottom>Export Quality</Typography>
            <Slider
              value={exportQuality}
              onChange={(_, value) => setExportQuality(value as number)}
              min={0.1}
              max={1}
              step={0.1}
              valueLabelDisplay="auto"
              sx={{
                '& .MuiSlider-thumb': {
                  width: { xs: 24, sm: 20 },
                  height: { xs: 24, sm: 20 },
                },
                '& .MuiSlider-track': {
                  height: { xs: 6, sm: 4 },
                },
                '& .MuiSlider-rail': {
                  height: { xs: 6, sm: 4 },
                }
              }}
            />
          </Box>
        </Box>
        )}

        {/* History Controls - Admin only */}
        {userRole.type === 'admin' && (
          <Box>
            <Typography variant="h6" gutterBottom>
              History
              <Chip 
                label="ADMIN" 
                size="small" 
                color="error" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                onClick={handleUndo}
                disabled={!canUndo()}
                startIcon={<Undo />}
                fullWidth
              >
                Undo
              </Button>
              <Button
                variant="outlined"
                onClick={handleRedo}
                disabled={!canRedo()}
                startIcon={<Redo />}
                fullWidth
              >
                Redo
              </Button>
            </Box>
          </Box>
        )}

        {/* Advanced Features - Admin only */}
        {userRole.type === 'admin' && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Advanced Features
              <Chip 
                label="ADMIN" 
                size="small" 
                color="error" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            </Typography>
            <AdvancedFeatures />
          </Box>
        )}

        {/* Enhanced Loading Indicator */}
        {isLoading && (
          <Box sx={{ 
            mt: 2,
            p: { xs: 2, sm: 1 },
            bgcolor: 'background.paper',
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'divider',
            animation: 'slideUp 0.3s ease-out'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  border: '2px solid',
                  borderColor: 'primary.main',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                }}
              />
              <Typography variant="body2" color="text.secondary" fontWeight="medium">
                Processing...
              </Typography>
            </Box>
            <LinearProgress 
              sx={{
                height: { xs: 6, sm: 4 },
                borderRadius: { xs: 3, sm: 2 },
                '& .MuiLinearProgress-bar': {
                  animation: 'progressPulse 2s ease-in-out infinite'
                }
              }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Please wait while we prepare your render...
            </Typography>
          </Box>
        )}

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 'auto' }}>
          {/* Simple Submit button for guest/user */}
          {userRole.type !== 'admin' && uploadedImage && selectedModel && (
            <Button
              startIcon={<CheckCircle />}
              variant="contained"
              color="success"
              size="large"
              onClick={() => {
                // Haptic feedback for mobile
                if ('vibrate' in navigator) {
                  navigator.vibrate(50);
                }
                
                // Simple submit action for guest/user
                import('notistack').then(({ enqueueSnackbar }) => {
                  enqueueSnackbar('Image submitted successfully!', { variant: 'success' });
                });
              }}
              disabled={isLoading}
              fullWidth
              sx={{ 
                py: { xs: 2, sm: 1.5 },
                fontSize: { xs: '1.1rem', sm: '1rem' },
                minHeight: { xs: 56, sm: 48 },
                position: { xs: 'sticky', md: 'static' },
                bottom: { xs: 16, md: 'auto' },
                zIndex: { xs: 1000, md: 'auto' },
                boxShadow: { xs: '0 4px 12px rgba(0,0,0,0.15)', md: 'none' }
              }}
            >
              Submit
            </Button>
          )}
          
          {/* Admin controls */}
          {userRole.type === 'admin' && uploadedImage && (
            <Button
              startIcon={<Delete />}
              variant="outlined"
              color="error"
              onClick={handleClearTexture}
              disabled={isLoading}
            >
              Clear Image
            </Button>
          )}
          
          {userRole.permissions.canExportRenders ? (
            <Button
              startIcon={<Download />}
              variant="contained"
              color="primary"
              onClick={() => handleDownload(document.querySelector('canvas'))}
              disabled={isLoading}
            >
              Download Render
            </Button>
          ) : (
            <Button
              startIcon={<Download />}
              variant="outlined"
              color="primary"
              disabled={true}
            >
              Sign in to Export
            </Button>
          )}

          {/* Admin Login Button - Show for guests and users */}
          {!isAdminAuthenticated && (
            <Button
              startIcon={<AdminPanelSettings />}
              variant="outlined"
              color="error"
              onClick={() => setShowAdminLogin(true)}
              fullWidth
            >
              Admin Login
            </Button>
          )}


        </Box>
      </Paper>

      {/* Mobile Floating Action Menu */}
      <Box
        sx={{
          position: 'fixed',
          bottom: { xs: 16, md: 'auto' },
          right: { xs: 16, md: 'auto' },
          zIndex: 1200,
          display: { xs: 'block', md: 'none' }
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-end' }}>
          {/* Quick Actions */}
          {mobileMenuOpen && (
            <>
              <Paper
                sx={{
                  p: 1,
                  bgcolor: 'rgba(0,0,0,0.8)',
                  color: 'white',
                  borderRadius: 2,
                  mb: 1,
                  animation: 'slideUp 0.3s ease-out'
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <IconButton
                    size="small"
                    sx={{ color: 'white' }}
                    onClick={() => {
                      if ('vibrate' in navigator) navigator.vibrate(25);
                      // Reset camera
                    }}
                  >
                    <Refresh sx={{ fontSize: 20 }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{ color: 'white' }}
                    onClick={() => {
                      if ('vibrate' in navigator) navigator.vibrate(25);
                      // Zoom in
                    }}
                  >
                    <ZoomIn sx={{ fontSize: 20 }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{ color: 'white' }}
                    onClick={() => {
                      if ('vibrate' in navigator) navigator.vibrate(25);
                      // Zoom out
                    }}
                  >
                    <ZoomOut sx={{ fontSize: 20 }} />
                  </IconButton>
                </Box>
              </Paper>
            </>
          )}
          
          {/* Main FAB */}
          <IconButton
            sx={{
              bgcolor: 'primary.main',
              color: 'white',
              width: 56,
              height: 56,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              '&:hover': { bgcolor: 'primary.dark' },
              animation: mobileMenuOpen ? 'rotate 0.3s ease-out' : 'none'
            }}
            onClick={() => {
              if ('vibrate' in navigator) navigator.vibrate(25);
              setMobileMenuOpen(!mobileMenuOpen);
            }}
          >
            <MoreVert />
          </IconButton>
        </Box>
      </Box>

      {/* Admin Components */}
      <AdminPanel />
      <AdminLogin open={showAdminLogin} onClose={() => setShowAdminLogin(false)} />
      <UserLogin 
        open={showUserLogin} 
        onClose={() => setShowUserLogin(false)}
        onSwitchToRegister={() => {
          setShowUserLogin(false);
          setShowUserRegister(true);
        }}
      />
      <UserRegister 
        open={showUserRegister} 
        onClose={() => setShowUserRegister(false)}
        onSwitchToLogin={() => {
          setShowUserRegister(false);
          setShowUserLogin(true);
        }}
      />
    </>
  );
}; 