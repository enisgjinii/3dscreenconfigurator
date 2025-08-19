import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Chip,
  Button,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Brightness4,
  Brightness7,
  AdminPanelSettings,
  Info,
  Help,
  Menu,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { GuideModal } from './GuideModal';
import { responsiveStyles } from '@/utils/responsiveStyles';

interface HeaderProps {
  onToggleTheme: () => void;
  isDark: boolean;
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleTheme, isDark, onToggleSidebar }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('md', 'lg'));
  
  const { isAdminAuthenticated, isUserAuthenticated } = useAdminStore();
  
  const [showGuide, setShowGuide] = React.useState(false);
  
  // Check if admin mode is active via URL
  const isAdminMode = () => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('admin') === '1';
  };

  const isAdminView = isAdminMode() || isAdminAuthenticated;
  const isUserView = isUserAuthenticated && !isAdminAuthenticated;

  return (
    <AppBar 
      position="static" 
      elevation={isAdminView ? 4 : 1}
      sx={{ 
        bgcolor: isAdminView ? 'error.main' : 'primary.main',
        borderBottom: isAdminView ? '2px solid' : 'none',
        borderColor: 'error.dark',
        ...responsiveStyles.animations.fadeIn,
      }}
    >
      <Toolbar sx={{ 
        minHeight: { xs: 56, sm: 64, md: 72 },
        px: { xs: 1.5, sm: 2, md: 3 },
        ...responsiveStyles.mobile.safeArea,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
          {/* Mobile Menu Button */}
          {isMobile && onToggleSidebar && (
            <IconButton
              color="inherit"
              onClick={onToggleSidebar}
              sx={{ 
                mr: 1.5,
                ...responsiveStyles.mobile.touchTarget,
                bgcolor: 'rgba(255,255,255,0.1)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
              }}
            >
              <Menu />
            </IconButton>
          )}
          
          <Typography 
            variant="h5" 
            component="div" 
            sx={{ 
              fontWeight: 'bold',
              ...responsiveStyles.components.typography.h5,
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1, sm: 1.5 },
            }}
          >
            3D Model Renderer
            {isAdminView && (
              <Chip 
                label="ADMIN" 
                size="small" 
                color="warning" 
                sx={{ 
                  fontSize: { xs: '0.5rem', sm: '0.6rem', md: '0.7rem' }, 
                  fontWeight: 'bold',
                  height: { xs: 20, sm: 24, md: 28 },
                  display: { xs: 'none', sm: 'inline-flex' }
                }} 
              />
            )}
          </Typography>
        </Box>

        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: { xs: 0.75, sm: 1, md: 1.5 },
          flexWrap: 'wrap'
        }}>
          {/* Admin Mode Indicator */}
          {isAdminView && (
            <>
              <Chip
                icon={<AdminPanelSettings />}
                label={isMobile ? "ADMIN" : "ADMIN MODE"}
                color="warning"
                size="small"
                sx={{ 
                  fontWeight: 'bold',
                  fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.8rem' },
                  height: { xs: 24, sm: 28, md: 32 },
                  display: { xs: 'none', sm: 'inline-flex' }
                }}
              />
              <Divider orientation="vertical" flexItem sx={{ 
                mx: { xs: 0.5, sm: 1 },
                display: { xs: 'none', sm: 'block' }
              }} />
            </>
          )}

          {/* User Mode Indicator */}
          {isUserView && (
            <>
              <Chip
                icon={<Info />}
                label={isMobile ? "USER" : "USER MODE"}
                color="info"
                size="small"
                sx={{ 
                  fontWeight: 'bold',
                  fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.8rem' },
                  height: { xs: 24, sm: 28, md: 32 },
                  display: { xs: 'none', sm: 'inline-flex' }
                }}
              />
              <Divider orientation="vertical" flexItem sx={{ 
                mx: { xs: 0.5, sm: 1 },
                display: { xs: 'none', sm: 'block' }
              }} />
            </>
          )}

          {/* Help Button */}
          <IconButton
            onClick={() => setShowGuide(true)}
            color="inherit"
            sx={{ 
              ...responsiveStyles.mobile.touchTarget,
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { 
                bgcolor: 'rgba(255,255,255,0.2)',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <Help sx={{ fontSize: { xs: 20, sm: 22, md: 24 } }} />
          </IconButton>

          {/* Theme Toggle */}
          <IconButton
            onClick={onToggleTheme}
            color="inherit"
            sx={{ 
              ...responsiveStyles.mobile.touchTarget,
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { 
                bgcolor: 'rgba(255,255,255,0.2)',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            {isDark ? 
              <Brightness7 sx={{ fontSize: { xs: 20, sm: 22, md: 24 } }} /> : 
              <Brightness4 sx={{ fontSize: { xs: 20, sm: 22, md: 24 } }} />
            }
          </IconButton>
        </Box>
      </Toolbar>

      {/* Guide Modal */}
      <GuideModal 
        open={showGuide} 
        onClose={() => setShowGuide(false)} 
        isAdmin={isAdminView}
      />
    </AppBar>
  );
}; 