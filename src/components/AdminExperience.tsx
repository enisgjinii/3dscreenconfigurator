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
  FormControlLabel,
  Switch,
  Divider,
} from '@mui/material';
import {
  Download,
  CloudUpload,
  AdminPanelSettings,
  Settings,
  Visibility,
  VisibilityOff,
  Add,
  Edit,
  Delete,
  Logout,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { getUserRole, getDisplayName } from '@/lib/authUtils';

interface AdminExperienceProps {
  onFileUpload: () => void;
  onExport: () => void;
  onClearImage: () => void;
  onOpenAdminPanel: () => void;
  onLogout: () => void;
  selectedModel: any;
  texture: any;
  isUploading: boolean;
  showControls: boolean;
  onToggleControls: (show: boolean) => void;
}

export const AdminExperience: React.FC<AdminExperienceProps> = ({
  onFileUpload,
  onExport,
  onClearImage,
  onOpenAdminPanel,
  onLogout,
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

  const userRole = getUserRole(isAdminAuthenticated, isUserAuthenticated);
  const displayName = getDisplayName(isAdminAuthenticated, isUserAuthenticated);

  return (
    <>
      {/* Admin Status */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <Avatar sx={{ bgcolor: 'error.main' }}>
              <AdminPanelSettings />
            </Avatar>
            <Box flexGrow={1}>
              <Typography variant="subtitle2" fontWeight="bold">
                {displayName}
              </Typography>
              <Chip 
                label={userRole.type} 
                size="small" 
                color="error"
              />
            </Box>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Logout />}
              onClick={onLogout}
              color="error"
            >
              Logout
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Model Selection */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
            Select Model
          </Typography>
          <Alert severity="info" sx={{ mb: 1 }}>
            Admin can manage models in the Admin Panel
          </Alert>
        </CardContent>
      </Card>

      {/* Image Upload Section */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
            Upload Image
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
            {texture ? 'Change Image' : 'Upload Image'}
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

      {/* Admin Controls */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
            Admin Controls
          </Typography>
          
          <Box display="flex" flexDirection="column" gap={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={showControls}
                  onChange={(e) => onToggleControls(e.target.checked)}
                  size="small"
                />
              }
              label="Camera Controls"
              sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.75rem' } }}
            />
            
            <Button
              fullWidth
              variant="outlined"
              size="small"
              startIcon={<Download />}
              onClick={onExport}
              disabled={!selectedModel || !texture}
            >
              Export Render
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Generate Render Button */}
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
              Please upload an image
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Admin Panel Access */}
      <Card>
        <CardContent sx={{ pb: 1 }}>
          <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
            Admin Panel
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
            Manage models, settings, and user data
          </Typography>
          <Button
            fullWidth
            variant="contained"
            startIcon={<AdminPanelSettings />}
            onClick={onOpenAdminPanel}
            color="error"
          >
            Open Admin Panel
          </Button>
        </CardContent>
      </Card>
    </>
  );
}; 