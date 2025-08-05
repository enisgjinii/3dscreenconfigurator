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

import {
  getUserRole,
  getDisplayName,
  getCanvasPadding,
  getCanvasBackground,
  getCanvasElevation,
  getCameraConstraints,
} from '@/lib/utils';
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
    setHighlightedMesh,
    highlightedMesh,
    hiddenMeshes,
    toggleMeshVisibility,
  } = useStore();

  const {
    isAdminAuthenticated,
    isUserAuthenticated,
    isGuestUser,
    currentUser,
    models,
    settings,
    isAdminPanelOpen,
    openAdminPanel,
    closeAdminPanel,
    logout,
    logoutUser,
    createUser,
  } = useAdminStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [showUserRegister, setShowUserRegister] = useState(false);

  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

  const activeModels = models.filter(model => model.isActive);
  const userRole = getUserRole(isAdminAuthenticated, isUserAuthenticated, isGuestUser);
  const displayName = getDisplayName(currentUser, userRole);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    console.log('File upload triggered:', file);
    if (file) {
      console.log('File details:', {
        name: file.name,
        type: file.type,
        size: file.size
      });
      handleImageUpload(file);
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

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleGuestLogin = () => {
    createUser({
      theme: 'light',
      defaultModel: undefined,
      defaultSettings: undefined,
    });
    enqueueSnackbar('Logged in as guest!', { variant: 'success' });
  };

  const handleLogout = () => {
    if (isAdminAuthenticated) {
      logout();
    } else {
      logoutUser();
    }
  };

  return (
    <>
      <Paper
        elevation={getCanvasElevation(isAdminAuthenticated, isUserAuthenticated, isGuestUser)}
        sx={{
          width: 320,
          height: '100vh',
          overflow: 'auto',
          backgroundColor: getCanvasBackground(isAdminAuthenticated, isUserAuthenticated, isGuestUser),
          p: getCanvasPadding(isAdminAuthenticated, isUserAuthenticated, isGuestUser),
        }}
      >
        {/* User Status & Actions */}
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ pb: 1 }}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Avatar sx={{ bgcolor: userRole === 'admin' ? 'error.main' : 'primary.main' }}>
                {userRole === 'admin' ? <AdminPanelSettings /> : <Person />}
              </Avatar>
              <Box flexGrow={1}>
                <Typography variant="subtitle2" fontWeight="bold">
                  {displayName}
                </Typography>
                <Chip 
                  label={userRole} 
                  size="small" 
                  color={userRole === 'admin' ? 'error' : 'primary'}
                />
              </Box>
              <IconButton onClick={handleUserMenuOpen} size="small">
                <Settings />
              </IconButton>
            </Box>

            {/* Quick Actions */}
            <Box display="flex" gap={1}>
              {!isAdminAuthenticated && !isUserAuthenticated && (
                <>
                  <Box flex={1}>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="small"
                      startIcon={<Login />}
                      onClick={() => setShowUserLogin(true)}
                    >
                      Login
                    </Button>
                  </Box>
                  <Box flex={1}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="small"
                      startIcon={<Person />}
                      onClick={handleGuestLogin}
                    >
                      Guest
                    </Button>
                  </Box>
                </>
              )}
              {(isAdminAuthenticated || isUserAuthenticated) && (
                <Box width="100%">
                  <Button
                    fullWidth
                    variant="outlined"
                    size="small"
                    startIcon={<Logout />}
                    onClick={handleLogout}
                    color="error"
                  >
                    Logout
                  </Button>
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>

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

        {/* Image Upload */}
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Upload Image or PDF
            </Typography>
            <Button
              fullWidth
              variant="contained"
              size="medium"
              startIcon={<CloudUpload />}
              onClick={() => fileInputRef.current?.click()}
              sx={{ mb: 1 }}
            >
              {texture ? 'Change File' : 'Upload File'}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,application/pdf"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
            {texture && (
              <Alert severity="success" sx={{ mt: 1 }}>
                File loaded successfully
              </Alert>
            )}
            {texture && (
              <Button
                fullWidth
                variant="outlined"
                size="small"
                startIcon={<Delete />}
                onClick={handleClearImage}
                sx={{ mt: 1 }}
              >
                Clear File
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Simple Submit Button */}
        {!isAdminAuthenticated && (
          <Card sx={{ mb: 2 }}>
            <CardContent sx={{ pb: 1 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                color="success"
                startIcon={<Download />}
                onClick={handleExport}
                disabled={!selectedModel || !texture}
                sx={{ 
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                Generate Render
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Admin Controls - Only show for admin users */}
        {isAdminAuthenticated && (
          <>
            <Card sx={{ mb: 2 }}>
              <CardContent sx={{ pb: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  Admin Controls
                </Typography>
                <Box display="flex" gap={2}>
                  <Box flex={1}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={showControls}
                          onChange={(e) => setShowControls(e.target.checked)}
                          size="small"
                        />
                      }
                      label="Camera Controls"
                      sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.75rem' } }}
                    />
                  </Box>
                  <Box flex={1}>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="small"
                      startIcon={<Download />}
                      onClick={handleExport}
                    >
                      Export
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>


          </>
        )}

        {/* Admin Panel Access */}
        {isAdminAuthenticated && (
          <Card>
            <CardContent sx={{ pb: 1 }}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<AdminPanelSettings />}
                onClick={openAdminPanel}
                color="error"
              >
                Admin Panel
              </Button>
            </CardContent>
          </Card>
        )}

        {/* User Menu */}
        <Menu
          anchorEl={userMenuAnchor}
          open={Boolean(userMenuAnchor)}
          onClose={handleUserMenuClose}
        >
          {!isAdminAuthenticated && (
            <MenuItem onClick={() => { setShowAdminLogin(true); handleUserMenuClose(); }}>
              <ListItemIcon>
                <AdminPanelSettings fontSize="small" />
              </ListItemIcon>
              <ListItemText>Admin Login</ListItemText>
            </MenuItem>
          )}
          {!isUserAuthenticated && !isGuestUser && (
            <MenuItem onClick={() => { setShowUserRegister(true); handleUserMenuClose(); }}>
              <ListItemIcon>
                <Person fontSize="small" />
              </ListItemIcon>
              <ListItemText>Register</ListItemText>
            </MenuItem>
          )}
        </Menu>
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