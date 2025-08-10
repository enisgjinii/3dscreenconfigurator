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
  Help,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { GuideModal } from './GuideModal';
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

  const [showGuide, setShowGuide] = React.useState(false);

  return (
    <>
      {/* Admin Status */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Box display="flex" alignItems="center" gap={1}>
            <Avatar sx={{ bgcolor: 'error.main' }}>
              <AdminPanelSettings />
            </Avatar>
            <Box flexGrow={1}>
              <Typography variant="subtitle2" fontWeight="bold">
                {displayName}
              </Typography>
              <Chip label={userRole.type} size="small" color="error" />
            </Box>
            <Button variant="outlined" size="small" startIcon={<Logout />} onClick={onLogout} color="error">
              Logout
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
            Quick Actions
          </Typography>

          <Box display="flex" flexDirection="column" gap={1.25}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              color="success"
              startIcon={<Download />}
              onClick={onExport}
              disabled={!selectedModel || !texture || isUploading}
            >
              Generate Render
            </Button>

            <Box display="flex" gap={1}>
              <Button
                fullWidth
                variant="outlined"
                size="medium"
                startIcon={<CloudUpload />}
                onClick={onFileUpload}
                disabled={isUploading}
              >
                {texture ? 'Change Image' : 'Upload Image'}
              </Button>
              {texture && (
                <Button fullWidth variant="text" size="small" onClick={onClearImage}>
                  Clear
                </Button>
              )}
            </Box>

            <FormControlLabel
              control={<Switch checked={showControls} onChange={(e) => onToggleControls(e.target.checked)} size="small" />}
              label="Camera Controls"
              sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8rem' } }}
            />

            {!selectedModel && <Alert severity="info">Select a model first</Alert>}
            {selectedModel && !texture && <Alert severity="info">Upload an image</Alert>}
            {texture && <Alert severity="success">File loaded successfully</Alert>}
          </Box>
        </CardContent>
      </Card>

      {/* Admin Panel Access */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Button fullWidth variant="contained" startIcon={<AdminPanelSettings />} onClick={onOpenAdminPanel} color="error">
            Open Admin Panel
          </Button>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Button
            fullWidth
            variant="outlined"
            size="medium"
            startIcon={<Help />}
            onClick={() => setShowGuide(true)}
            color="info"
          >
            How to Use
          </Button>
        </CardContent>
      </Card>

      {/* Guide Modal */}
      <GuideModal 
        open={showGuide} 
        onClose={() => setShowGuide(false)} 
        isAdmin={true}
      />
    </>
  );
}; 