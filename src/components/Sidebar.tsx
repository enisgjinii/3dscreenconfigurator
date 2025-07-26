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
  Avatar,
  Menu,
  ListItemIcon,
  ListItemText,
  Chip,
  Alert,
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
} from '@mui/icons-material';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
import { AdminLogin } from './AdminLogin';
import { UserLogin } from './UserLogin';
import { UserRegister } from './UserRegister';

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
    isUserAuthenticated,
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
    if (isAdminAuthenticated) return 'Admin';
    if (currentUser?.id?.includes('guest')) return 'Guest';
    return 'User';
  };

  return (
    <>
      <Paper
        elevation={3}
        sx={{
          width: isAdminView ? 360 : 320,
          height: '100vh',
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          overflowY: 'auto',
        }}
      >
        {/* Admin Mode Indicator */}
        {isAdminView && (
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

        {/* User Authentication Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          {isUserAuthenticated || isAdminAuthenticated ? (
            <>
              <Avatar
                sx={{ 
                  bgcolor: isAdminAuthenticated ? 'error.main' : 'primary.main',
                  cursor: 'pointer'
                }}
                onClick={handleUserMenuOpen}
              >
                {isAdminAuthenticated ? <AdminPanelSettings /> : <Person />}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold">
                  {getUserDisplayName()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {isAdminAuthenticated ? 'Administrator' : 'Authenticated User'}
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
                  Sign in for personalized experience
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
            Upload Image
          </Typography>
          
          <Box
            sx={{
              border: '2px dashed',
              borderColor: dragActive ? 'primary.main' : 'grey.300',
              borderRadius: 2,
              p: 3,
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
              bgcolor: dragActive ? 'primary.50' : 'transparent',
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
            onClick={handleFileUploadClick}
          >
            <CloudUpload sx={{ fontSize: 48, color: 'grey.400', mb: 2 }} />
            <Typography variant="body2" color="text.secondary">
              Drag & drop an image here or click to browse
            </Typography>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
              style={{ display: 'none' }}
            />
          </Box>
        </Box>

        {/* Model Selection */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Select Model
            {isAdminView && (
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
          {isAdminView && (
            <Alert severity="info" sx={{ mt: 1 }}>
              <Typography variant="caption">
                Total models: {models.length} | Active: {activeModels.length}
              </Typography>
            </Alert>
          )}
        </Box>

        {/* Image Adjustments - Enhanced for Admin */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Image Adjustments
            {isAdminView && (
              <Chip 
                label="ADMIN" 
                size="small" 
                color="error" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            )}
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            <Typography gutterBottom>Rotation</Typography>
            <Slider
              value={imageRotation}
              onChange={(_, value) => setImageRotation(value as number)}
              min={0}
              max={360}
              valueLabelDisplay="auto"
            />
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography gutterBottom>Scale</Typography>
            <Slider
              value={imageScale}
              onChange={(_, value) => setImageScale(value as number)}
              min={0.1}
              max={3}
              step={0.1}
              valueLabelDisplay="auto"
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
            />
          </Box>
        </Box>

        {/* Lighting and Export - Enhanced for Admin */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Lighting & Export
            {isAdminView && (
              <Chip 
                label="ADMIN" 
                size="small" 
                color="error" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            )}
          </Typography>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Lighting Preset</InputLabel>
            <Select
              value={lightingPreset.value}
              onChange={(e) => setLightingPreset(e.target.value)}
              label="Lighting Preset"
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
            />
          </Box>
        </Box>

        {/* History Controls - Enhanced for Admin */}
        <Box>
          <Typography variant="h6" gutterBottom>
            History
            {isAdminView && (
              <Chip 
                label="ADMIN" 
                size="small" 
                color="error" 
                sx={{ ml: 1, fontSize: '0.6rem' }} 
              />
            )}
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

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 'auto' }}>
          {uploadedImage && (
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
          
          <Button
            startIcon={<Download />}
            variant="contained"
            color="primary"
            onClick={() => handleDownload(document.querySelector('canvas'))}
            disabled={isLoading}
          >
            Download Render
          </Button>

          {/* Admin Login Button - Only show if not in admin mode */}
          {!isAdminView && (
            <Button
              startIcon={<AdminPanelSettings />}
              variant="outlined"
              onClick={() => setShowAdminLogin(true)}
            >
              Admin Login
            </Button>
          )}

          {/* Admin Mode Info */}
          {isAdminView && (
            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="body2">
                <strong>Admin Mode:</strong> Access via URL parameter ?admin=1
                <br />
                Full camera controls and enhanced features available.
              </Typography>
            </Alert>
          )}
        </Box>
      </Paper>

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