import React from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Alert,
  // Chip,
  // Avatar,
  // IconButton,
  // Menu,
  // MenuItem,
  // ListItemIcon,
  // ListItemText,
} from '@mui/material';
import {
  Download,
  CloudUpload,
  Help,
  // AdminPanelSettings,
  // Person,
  // Login,
  Logout,
  // Settings,
  // CheckCircle,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { GuideModal } from './GuideModal';

import { getUserRole, getDisplayName } from '@/lib/authUtils';
import { enqueueSnackbar } from 'notistack';

interface UserExperienceProps {
  onFileUpload: () => void;
  onExport: () => void;
  onClearImage: () => void;
  onAdminLogin: () => void;
  onUserLogin: () => void; // unused
  onUserRegister: () => void; // removed
  onLogout: () => void;
  onGuestLogin: () => void;
  selectedModel: any;
  texture: any;
  isUploading: boolean;
  showControls?: boolean;
  onToggleControls?: (show: boolean) => void;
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
  showControls,
  onToggleControls,
}) => {
  const {
    isAdminAuthenticated,
    isUserAuthenticated,
  } = useAdminStore();

  const [showGuide, setShowGuide] = React.useState(false);

  // const [userMenuAnchor, setUserMenuAnchor] = React.useState<null | HTMLElement>(null);

  // const userRole = getUserRole(isAdminAuthenticated, isUserAuthenticated);
  // const displayName = getDisplayName(isAdminAuthenticated, isUserAuthenticated);

  // const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
  //   setUserMenuAnchor(event.currentTarget);
  // };

  // const handleUserMenuClose = () => {
  //   setUserMenuAnchor(null);
  // };

  return (
    <>
      {/* User status section removed */}

      

      {/* Image Upload Section */}
      <Card sx={{ mb: { xs: 1, sm: 2 } }}>
        <CardContent sx={{ pb: 1, px: { xs: 1, sm: 2 } }}>
          <Typography 
            variant="subtitle2" 
            fontWeight="bold" 
            gutterBottom
            sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
          >
            Upload Image
          </Typography>
          <Button
            fullWidth
            variant="contained"
            size="medium"
            startIcon={<CloudUpload />}
            onClick={onFileUpload}
            disabled={isUploading}
            sx={{ 
              mb: 1,
              minHeight: { xs: 40, sm: 48 },
              fontSize: { xs: '0.875rem', sm: '1rem' }
            }}
          >
            {texture ? 'Change Image' : 'Upload Image'}
          </Button>
          
          {texture && (
            <Alert severity="success" sx={{ mt: 1, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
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
              sx={{ 
                mt: 1,
                minHeight: { xs: 32, sm: 36 },
                fontSize: { xs: '0.75rem', sm: '0.875rem' }
              }}
            >
              Clear File
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Generate Render Button - For all users */}
      <Card sx={{ mb: { xs: 1, sm: 2 } }}>
        <CardContent sx={{ pb: 1, px: { xs: 1, sm: 2 } }}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            color="success"
            startIcon={<Download />}
            onClick={onExport}
            disabled={!selectedModel || !texture || isUploading}
            sx={{ 
              py: { xs: 1, sm: 1.5 },
              fontSize: { xs: '0.875rem', sm: '1rem' },
              fontWeight: 'bold',
              minHeight: { xs: 48, sm: 56 }
            }}
          >
            Generate Render
          </Button>
          
          {!selectedModel && (
            <Alert severity="info" sx={{ mt: 1, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
              Please select a model first
            </Alert>
          )}
          
          {!texture && selectedModel && (
            <Alert severity="info" sx={{ mt: 1, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
              Please upload an image
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card sx={{ mb: { xs: 1, sm: 2 } }}>
        <CardContent sx={{ pb: 1, px: { xs: 1, sm: 2 } }}>
          <Button
            fullWidth
            variant="outlined"
            size="medium"
            startIcon={<Help />}
            onClick={() => setShowGuide(true)}
            color="info"
            sx={{
              minHeight: { xs: 40, sm: 48 },
              fontSize: { xs: '0.875rem', sm: '1rem' }
            }}
          >
            How to Use
          </Button>
        </CardContent>
      </Card>

      {/* Guide Modal */}
      <GuideModal 
        open={showGuide} 
        onClose={() => setShowGuide(false)} 
        isAdmin={false}
      />

      {/* User menu removed */}
    </>
  );
}; 