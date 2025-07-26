import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  Box 
} from '@mui/material';
import { 
  Brightness4, 
  Brightness7 
} from '@mui/icons-material';

interface HeaderProps {
  onToggleTheme: () => void;
  isDark: boolean;
}

export function Header({ onToggleTheme, isDark }: HeaderProps) {
  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Screen Texture Viewer
        </Typography>
        <Box>
          <IconButton
            color="inherit"
            onClick={onToggleTheme}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
} 