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
  LinearProgress,
  Chip,
  Divider,
} from '@mui/material';
import {
  Download,
  CloudUpload,
  Help,
  Logout,
  ExpandMore,
  ExpandLess,
  CheckCircle,
  Warning,
  Info,
  PlayArrow,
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
  onUserLogin: () => void;
  onUserRegister: () => void;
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

  // Determine workflow status
  const hasModel = !!selectedModel;
  const hasImage = !!texture;
  const canGenerate = hasModel && hasImage && !isUploading;
  const workflowStep = hasModel ? (hasImage ? 3 : 2) : 1;

  return (
    <>
      {/* Workflow Progress Indicator */}
      <Card sx={{ 
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.fadeIn,
        bgcolor: 'grey.50',
        border: '1px solid',
        borderColor: 'grey.200',
      }}>
        <CardContent sx={{ ...responsiveStyles.components.cardContent, pb: 0.75 }}>
          <Typography 
            variant="h6" 
            fontWeight="600"
            sx={{ ...responsiveStyles.components.typography.h6, mb: 0.75 }}
          >
            Quick Setup
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5 }}>
            {[1, 2, 3].map((step) => (
              <React.Fragment key={step}>
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: step <= workflowStep ? 'black' : 'grey.200',
                    color: step <= workflowStep ? 'white' : 'grey.600',
                    fontWeight: '600',
                    fontSize: '0.8125rem',
                    transition: 'all 0.2s ease',
                    border: step <= workflowStep ? 'none' : '1px solid',
                    borderColor: 'grey.300',
                  }}
                >
                  {step < workflowStep ? <CheckCircle sx={{ fontSize: 16 }} /> : step}
                </Box>
                {step < 3 && (
                  <Box
                    sx={{
                      flex: 1,
                      height: 1,
                      bgcolor: step < workflowStep ? 'black' : 'grey.200',
                      transition: 'all 0.2s ease',
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </Box>
          
          <Typography variant="body2" sx={{ color: 'grey.600', fontSize: '0.8125rem' }}>
            {workflowStep === 1 && 'Select a model to get started'}
            {workflowStep === 2 && 'Upload an image to continue'}
            {workflowStep === 3 && 'Ready to generate your render!'}
          </Typography>
        </CardContent>
      </Card>

      {/* Image Upload Section */}
      <Card sx={{ 
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.slideUp,
        border: '1px solid',
        borderColor: hasImage ? 'black' : 'grey.200',
        bgcolor: hasImage ? 'grey.50' : 'white',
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: hasImage ? 'black' : 'grey.200',
                  color: hasImage ? 'white' : 'grey.600',
                  fontSize: '0.6875rem',
                  fontWeight: '600',
                }}
              >
                {hasImage ? <CheckCircle sx={{ fontSize: 14 }} /> : '2'}
              </Box>
              <Typography 
                variant="h6" 
                fontWeight="600"
                sx={responsiveStyles.components.typography.h6}
              >
                Upload Image
              </Typography>
            </Box>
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
            {isUploading && (
              <Box sx={{ mb: 1.5 }}>
                <LinearProgress 
                  sx={{ 
                    height: 2, 
                    bgcolor: 'grey.200',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: 'black',
                    }
                  }} 
                />
                <Typography variant="caption" sx={{ mt: 0.5, display: 'block', textAlign: 'center', color: 'grey.600' }}>
                  Processing image...
                </Typography>
              </Box>
            )}
            
            <Button
              fullWidth
              variant={hasImage ? "outlined" : "contained"}
              size="medium"
              startIcon={<CloudUpload />}
              onClick={onFileUpload}
              disabled={isUploading}
              sx={{ 
                ...responsiveStyles.components.button,
                bgcolor: hasImage ? 'transparent' : 'black',
                borderColor: hasImage ? 'black' : 'transparent',
                color: hasImage ? 'black' : 'white',
                '&:hover': {
                  bgcolor: hasImage ? 'grey.50' : 'grey.800',
                  borderColor: hasImage ? 'black' : 'transparent',
                },
              }}
            >
              {hasImage ? 'Change Image' : 'Upload Image'}
            </Button>
            
            {hasImage && (
              <Alert 
                severity="success" 
                icon={<CheckCircle />}
                sx={{ 
                  ...responsiveStyles.components.alert,
                  borderRadius: 0.75,
                  bgcolor: 'grey.50',
                  border: '1px solid',
                  borderColor: 'grey.200',
                  '& .MuiAlert-icon': {
                    color: 'black',
                  },
                }}
              >
                <Typography variant="body2" fontWeight="500">
                  Image uploaded successfully
                </Typography>
              </Alert>
            )}
            
            {hasImage && (
              <Button
                fullWidth
                variant="text"
                size="small"
                onClick={onClearImage}
                sx={{ 
                  ...responsiveStyles.components.button,
                  color: 'grey.600',
                  '&:hover': {
                    bgcolor: 'grey.100',
                  },
                }}
              >
                Remove Image
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Generate Render Button */}
      <Card sx={{ 
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.slideUp,
        border: '1px solid',
        borderColor: canGenerate ? 'black' : 'grey.200',
        bgcolor: canGenerate ? 'black' : 'white',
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: canGenerate ? 'white' : 'grey.200',
                  color: canGenerate ? 'black' : 'grey.600',
                  fontSize: '0.6875rem',
                  fontWeight: '600',
                }}
              >
                {canGenerate ? <PlayArrow sx={{ fontSize: 14 }} /> : '3'}
              </Box>
              <Typography 
                variant="h6" 
                fontWeight="600"
                sx={{ 
                  ...responsiveStyles.components.typography.h6,
                  color: canGenerate ? 'white' : 'text.primary',
                }}
              >
                Generate Render
              </Typography>
            </Box>
            {isMobile && (
              <IconButton size="small" sx={{ color: canGenerate ? 'white' : 'inherit' }}>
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
              startIcon={<Download />}
              onClick={onExport}
              disabled={!canGenerate}
              sx={{ 
                ...responsiveStyles.components.button,
                bgcolor: canGenerate ? 'white' : 'grey.200',
                color: canGenerate ? 'black' : 'grey.500',
                '&:hover': {
                  bgcolor: canGenerate ? 'grey.100' : 'grey.200',
                  transform: canGenerate ? 'translateY(-1px)' : 'none',
                  boxShadow: canGenerate ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                },
                '&:disabled': {
                  bgcolor: 'grey.200',
                  color: 'grey.500',
                },
                py: { xs: 1.5, sm: 2 },
              }}
            >
              {canGenerate ? 'Generate Render' : 'Complete Setup First'}
            </Button>
            
            {!hasModel && (
              <Alert 
                severity="info" 
                icon={<Info />}
                sx={{ 
                  ...responsiveStyles.components.alert,
                  borderRadius: 0.75,
                  bgcolor: 'grey.50',
                  border: '1px solid',
                  borderColor: 'grey.200',
                  '& .MuiAlert-icon': {
                    color: 'black',
                  },
                }}
              >
                <Typography variant="body2">
                  Please select a model first
                </Typography>
              </Alert>
            )}
            
            {!hasImage && hasModel && (
              <Alert 
                severity="warning" 
                icon={<Warning />}
                sx={{ 
                  ...responsiveStyles.components.alert,
                  borderRadius: 0.75,
                  bgcolor: 'grey.50',
                  border: '1px solid',
                  borderColor: 'grey.200',
                  '& .MuiAlert-icon': {
                    color: 'black',
                  },
                }}
              >
                <Typography variant="body2">
                  Please upload an image to continue
                </Typography>
              </Alert>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card sx={{ 
        ...responsiveStyles.components.card,
        ...responsiveStyles.animations.slideUp,
        border: '1px solid',
        borderColor: 'grey.200',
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'black',
                  color: 'white',
                  fontSize: '0.6875rem',
                  fontWeight: '600',
                }}
              >
                <Help sx={{ fontSize: 14 }} />
              </Box>
              <Typography 
                variant="h6" 
                fontWeight="600"
                sx={responsiveStyles.components.typography.h6}
              >
                Help & Support
              </Typography>
            </Box>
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
              sx={{
                ...responsiveStyles.components.button,
                borderColor: 'black',
                color: 'black',
                '&:hover': {
                  bgcolor: 'grey.50',
                  borderColor: 'black',
                },
              }}
            >
              How to Use
            </Button>
            
            <Divider sx={{ my: 1.5 }} />
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem', fontWeight: '500' }}>
                Quick Tips:
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 3, height: 3, borderRadius: '50%', bgcolor: 'black' }} />
                <Typography variant="caption" color="text.secondary">
                  Use exact image dimensions for best results
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 3, height: 3, borderRadius: '50%', bgcolor: 'black' }} />
                <Typography variant="caption" color="text.secondary">
                  Supported formats: JPG, PNG, WebP
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 3, height: 3, borderRadius: '50%', bgcolor: 'black' }} />
                <Typography variant="caption" color="text.secondary">
                  Maximum file size: 10MB
                </Typography>
              </Box>
            </Box>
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