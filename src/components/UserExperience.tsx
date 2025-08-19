import React from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Alert,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Download,
  CloudUpload,
  Help,
  Logout,
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { GuideModal } from './GuideModal';
import { responsiveStyles } from '@/utils/responsiveStyles';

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
  expandedSections?: Set<string>;
  onToggleSection?: (section: string) => void;
  isSectionExpanded?: (section: string) => boolean;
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
  expandedSections = new Set(['upload', 'generate', 'help']),
  onToggleSection = () => {},
  isSectionExpanded = () => true,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const {
    isAdminAuthenticated,
    isUserAuthenticated,
  } = useAdminStore();

  const [showGuide, setShowGuide] = React.useState(false);

  return (
    <>
      {/* Image Upload Section */}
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
            onClick={() => onToggleSection('upload')}
          >
            <Typography 
              variant="h6" 
              fontWeight="bold"
              sx={responsiveStyles.components.typography.h6}
            >
              Upload Image
            </Typography>
            {isMobile && (
              <IconButton size="small">
                {isSectionExpanded('upload') ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </Box>
          
          <Box sx={{ 
            display: { xs: isSectionExpanded('upload') ? 'block' : 'none', md: 'block' },
            ...responsiveStyles.animations.scaleIn,
          }}>
            <Button
              fullWidth
              variant="contained"
              size="medium"
              startIcon={<CloudUpload />}
              onClick={onFileUpload}
              disabled={isUploading}
              sx={{ 
                mb: 1.5,
                ...responsiveStyles.components.button,
              }}
            >
              {texture ? 'Change Image' : 'Upload Image'}
            </Button>
            
            {texture && (
              <Alert 
                severity="success" 
                sx={{ 
                  mb: 1.5,
                  ...responsiveStyles.components.alert,
                }}
              >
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
                  ...responsiveStyles.components.button,
                  minHeight: { xs: 40, sm: 44 },
                }}
              >
                Clear File
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Generate Render Button - For all users */}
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
            onClick={() => onToggleSection('generate')}
          >
            <Typography 
              variant="h6" 
              fontWeight="bold"
              sx={responsiveStyles.components.typography.h6}
            >
              Generate Render
            </Typography>
            {isMobile && (
              <IconButton size="small">
                {isSectionExpanded('generate') ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </Box>
          
          <Box sx={{ 
            display: { xs: isSectionExpanded('generate') ? 'block' : 'none', md: 'block' },
            ...responsiveStyles.animations.scaleIn,
          }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              color="success"
              startIcon={<Download />}
              onClick={onExport}
              disabled={!selectedModel || !texture || isUploading}
              sx={{ 
                py: { xs: 1.5, sm: 2 },
                fontSize: { xs: '1rem', sm: '1.125rem' },
                fontWeight: 'bold',
                minHeight: { xs: 52, sm: 56, md: 60 },
                ...responsiveStyles.components.button,
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
                },
              }}
            >
              Generate Render
            </Button>
            
            {!selectedModel && (
              <Alert 
                severity="info" 
                sx={{ 
                  mt: 1.5,
                  ...responsiveStyles.components.alert,
                }}
              >
                Please select a model first
              </Alert>
            )}
            
            {!texture && selectedModel && (
              <Alert 
                severity="info" 
                sx={{ 
                  mt: 1.5,
                  ...responsiveStyles.components.alert,
                }}
              >
                Please upload an image
              </Alert>
            )}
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
              sx={{
                ...responsiveStyles.components.button,
              }}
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
        isAdmin={false}
      />
    </>
  );
}; 