import React from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Alert,
  Chip,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Download,
  CloudUpload,
  AdminPanelSettings,
  Person,
  Login,
  Logout,
  Settings,
  CheckCircle,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { requestPasswordReset } from '@/services/firebaseAuth';
import { getUserRole, getDisplayName } from '@/lib/authUtils';
import { enqueueSnackbar } from 'notistack';

interface UserExperienceProps {
  onFileUpload: () => void;
  onExport: () => void;
  onClearImage: () => void;
  onAdminLogin: () => void;
  onUserLogin: () => void;
  onUserRegister: () => void;
  onLogout: () => void;
  onGuestLogin: () => void;
  selectedModel: any;
  texture: any;
  isUploading: boolean;
}

export const UserExperience: React.FC<UserExperienceProps> = ({
  onFileUpload,
  onExport,
  onClearImage,
  onAdminLogin,
  onUserLogin,
  onUserRegister,
  onLogout,
  onGuestLogin,
  selectedModel,
  texture,
  isUploading,
}) => {
  const {
    isAdminAuthenticated,
    isUserAuthenticated,
  } = useAdminStore();

  const [userMenuAnchor, setUserMenuAnchor] = React.useState<null | HTMLElement>(null);

  const userRole = getUserRole(isAdminAuthenticated, isUserAuthenticated);
  const displayName = getDisplayName(isAdminAuthenticated, isUserAuthenticated);

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  return (
    <>
      {/* User Status & Actions */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <Avatar sx={{ bgcolor: userRole.type === 'admin' ? 'error.main' : 'primary.main' }}>
              {userRole.type === 'admin' ? <AdminPanelSettings /> : <Person />}
            </Avatar>
            <Box flexGrow={1}>
              <Typography variant="subtitle2" fontWeight="bold">
                {displayName}
              </Typography>
              <Chip 
                label={userRole.type} 
                size="small" 
                color={userRole.type === 'admin' ? 'error' : 'primary'}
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
                    onClick={onUserLogin}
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
                    onClick={onGuestLogin}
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
                  onClick={onLogout}
                  color="error"
                >
                  Logout
                </Button>
              </Box>
            )}
            {!isAdminAuthenticated && !isUserAuthenticated && (
              <Box flex={1}>
                <Button
                  fullWidth
                  variant="text"
                  size="small"
                  onClick={async () => {
                    // Hint user to go to Login for email entry, or try quick reset if email known
                    enqueueSnackbar('Open Login to enter your email, then click "Forgot password".', { variant: 'info' });
                  }}
                >
                  Forgot password?
                </Button>
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Image Upload Section */}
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
            onClick={onFileUpload}
            disabled={isUploading}
            sx={{ mb: 1 }}
          >
            {texture ? 'Change File' : 'Upload File'}
          </Button>
          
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
              startIcon={<Download />}
              onClick={onClearImage}
              sx={{ mt: 1 }}
            >
              Clear File
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Generate Render Button - For all users */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            color="success"
            startIcon={<Download />}
            onClick={onExport}
            disabled={!selectedModel || !texture || isUploading}
            sx={{ 
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            Generate Render
          </Button>
          
          {!selectedModel && (
            <Alert severity="info" sx={{ mt: 1 }}>
              Please select a model first
            </Alert>
          )}
          
          {!texture && selectedModel && (
            <Alert severity="info" sx={{ mt: 1 }}>
              Please upload an image or PDF
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* User Menu */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={handleUserMenuClose}
      >
        {!isAdminAuthenticated && (
          <MenuItem onClick={() => { onAdminLogin(); handleUserMenuClose(); }}>
            <ListItemIcon>
              <AdminPanelSettings fontSize="small" />
            </ListItemIcon>
            <ListItemText>Admin Login</ListItemText>
          </MenuItem>
        )}
        {!isUserAuthenticated && (
          <MenuItem onClick={() => { onUserRegister(); handleUserMenuClose(); }}>
            <ListItemIcon>
              <Person fontSize="small" />
            </ListItemIcon>
            <ListItemText>Register</ListItemText>
          </MenuItem>
        )}
      </Menu>
    </>
  );
}; 