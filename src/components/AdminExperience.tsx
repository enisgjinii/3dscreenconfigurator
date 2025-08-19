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
  useTheme,
  useMediaQuery,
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
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { GuideModal } from './GuideModal';
import { getUserRole, getDisplayName } from '@/lib/authUtils';
import { responsiveStyles } from '@/utils/responsiveStyles';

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
  expandedSections?: Set<string>;
  onToggleSection?: (section: string) => void;
  isSectionExpanded?: (section: string) => boolean;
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
  expandedSections = new Set(['status', 'actions', 'admin', 'help']),
  onToggleSection = () => {},
  isSectionExpanded = () => true,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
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
      <Card sx={{ 
        mb: responsiveStyles.spacing.md,
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.fadeIn,
      }}>
        <CardContent sx={responsiveStyles.components.cardContent}>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer',
              mb: 1,
            }}
            onClick={() => onToggleSection('status')}
          >
            <Typography 
              variant="h6" 
              fontWeight="bold"
              sx={responsiveStyles.components.typography.h6}
            >
              Admin Status
            </Typography>
            {isMobile && (
              <IconButton size="small">
                {isSectionExpanded('status') ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </Box>
          
          <Box sx={{ 
            display: { xs: isSectionExpanded('status') ? 'block' : 'none', md: 'block' },
            ...responsiveStyles.animations.scaleIn,
          }}>
            <Box display="flex" alignItems="center" gap={1.5}>
              <Avatar sx={{ 
                bgcolor: 'error.main',
                width: { xs: 40, sm: 48 },
                height: { xs: 40, sm: 48 },
              }}>
                <AdminPanelSettings />
              </Avatar>
              <Box flexGrow={1}>
                <Typography 
                  variant="subtitle1" 
                  fontWeight="bold"
                  sx={responsiveStyles.components.typography.subtitle1}
                >
                  {displayName}
                </Typography>
                <Chip 
                  label={userRole.type} 
                  size="small" 
                  color="error" 
                  sx={responsiveStyles.components.chip}
                />
              </Box>
              <Button 
                variant="outlined" 
                size="small" 
                startIcon={<Logout />} 
                onClick={onLogout} 
                color="error"
                sx={responsiveStyles.components.button}
              >
                Logout
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card sx={{ 
        mb: responsiveStyles.spacing.md,
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.slideUp,
      }}>
        <CardContent sx={responsiveStyles.components.cardContent}>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer',
              mb: 1,
            }}
            onClick={() => onToggleSection('actions')}
          >
            <Typography 
              variant="h6" 
              fontWeight="bold"
              sx={responsiveStyles.components.typography.h6}
            >
              Quick Actions
            </Typography>
            {isMobile && (
              <IconButton size="small">
                {isSectionExpanded('actions') ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </Box>
          
          <Box sx={{ 
            display: { xs: isSectionExpanded('actions') ? 'block' : 'none', md: 'block' },
            ...responsiveStyles.animations.scaleIn,
          }}>
            <Box display="flex" flexDirection="column" gap={1.5}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                color="success"
                startIcon={<Download />}
                onClick={onExport}
                disabled={!selectedModel || !texture || isUploading}
                sx={{ 
                  ...responsiveStyles.components.button,
                  py: { xs: 1.5, sm: 2 },
                  fontSize: { xs: '1rem', sm: '1.125rem' },
                  fontWeight: 'bold',
                  minHeight: { xs: 52, sm: 56, md: 60 },
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
                  },
                }}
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
                  sx={responsiveStyles.components.button}
                >
                  {texture ? 'Change Image' : 'Upload Image'}
                </Button>
                {texture && (
                  <Button 
                    fullWidth 
                    variant="text" 
                    size="small" 
                    onClick={onClearImage}
                    sx={responsiveStyles.components.button}
                  >
                    Clear
                  </Button>
                )}
              </Box>

              <FormControlLabel
                control={
                  <Switch 
                    checked={showControls} 
                    onChange={(e) => onToggleControls(e.target.checked)} 
                    size="small" 
                  />
                }
                label="Camera Controls"
                sx={{ 
                  '& .MuiFormControlLabel-label': { 
                    ...responsiveStyles.components.typography.body2,
                  } 
                }}
              />

              {!selectedModel && (
                <Alert 
                  severity="info"
                  sx={responsiveStyles.components.alert}
                >
                  Select a model first
                </Alert>
              )}
              {selectedModel && !texture && (
                <Alert 
                  severity="info"
                  sx={responsiveStyles.components.alert}
                >
                  Upload an image
                </Alert>
              )}
              {texture && (
                <Alert 
                  severity="success"
                  sx={responsiveStyles.components.alert}
                >
                  File loaded successfully
                </Alert>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Admin Panel Access */}
      <Card sx={{ 
        mb: responsiveStyles.spacing.md,
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.slideUp,
      }}>
        <CardContent sx={responsiveStyles.components.cardContent}>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer',
              mb: 1,
            }}
            onClick={() => onToggleSection('admin')}
          >
            <Typography 
              variant="h6" 
              fontWeight="bold"
              sx={responsiveStyles.components.typography.h6}
            >
              Admin Panel
            </Typography>
            {isMobile && (
              <IconButton size="small">
                {isSectionExpanded('admin') ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </Box>
          
          <Box sx={{ 
            display: { xs: isSectionExpanded('admin') ? 'block' : 'none', md: 'block' },
            ...responsiveStyles.animations.scaleIn,
          }}>
            <Button 
              fullWidth 
              variant="contained" 
              startIcon={<AdminPanelSettings />} 
              onClick={onOpenAdminPanel} 
              color="error"
              sx={responsiveStyles.components.button}
            >
              Open Admin Panel
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card sx={{ 
        mb: responsiveStyles.spacing.md,
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.slideUp,
      }}>
        <CardContent sx={responsiveStyles.components.cardContent}>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer',
              mb: 1,
            }}
            onClick={() => onToggleSection('help')}
          >
            <Typography 
              variant="h6" 
              fontWeight="bold"
              sx={responsiveStyles.components.typography.h6}
            >
              Help & Support
            </Typography>
            {isMobile && (
              <IconButton size="small">
                {isSectionExpanded('help') ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </Box>
          
          <Box sx={{ 
            display: { xs: isSectionExpanded('help') ? 'block' : 'none', md: 'block' },
            ...responsiveStyles.animations.scaleIn,
          }}>
            <Button
              fullWidth
              variant="outlined"
              size="medium"
              startIcon={<Help />}
              onClick={() => setShowGuide(true)}
              color="info"
              sx={responsiveStyles.components.button}
            >
              How to Use
            </Button>
          </Box>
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