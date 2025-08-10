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
} from '@mui/material';
import {
  Brightness4,
  Brightness7,
  AdminPanelSettings,
  Info,
  Help,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { GuideModal } from './GuideModal';

interface HeaderProps {
  onToggleTheme: () => void;
  isDark: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onToggleTheme, isDark }) => {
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
        borderColor: 'error.dark'
      }}
    >
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            3D Model Renderer
            {isAdminView && (
              <Chip 
                label="ADMIN" 
                size="small" 
                color="warning" 
                sx={{ ml: 2, fontSize: '0.6rem', fontWeight: 'bold' }} 
              />
            )}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Admin Mode Indicator */}
          {isAdminView && (
            <>
              <Chip
                icon={<AdminPanelSettings />}
                label="ADMIN MODE"
                color="warning"
                size="small"
                sx={{ fontWeight: 'bold' }}
              />
              <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
            </>
          )}

          {/* User Mode Indicator */}
          {isUserView && (
            <>
              <Chip
                icon={<Info />}
                label="USER MODE"
                color="info"
                size="small"
                sx={{ fontWeight: 'bold' }}
              />
              <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
            </>
          )}

          {/* Help Button */}
          <IconButton
            onClick={() => setShowGuide(true)}
            color="inherit"
            sx={{ 
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
            }}
          >
            <Help />
          </IconButton>

          {/* Theme Toggle */}
          <IconButton
            onClick={onToggleTheme}
            color="inherit"
            sx={{ 
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
            }}
          >
            {isDark ? <Brightness7 /> : <Brightness4 />}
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