import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Avatar,
  IconButton,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  Divider,
  Alert,
  Badge,
  LinearProgress,
  useTheme,
  useMediaQuery,
  Drawer,
  ListItemButton,
  ListItemIcon,
} from '@mui/material';
import {
  Dashboard,
  ViewInAr,
  AdminPanelSettings,
  Settings,
  Download,
  Upload,
  Add,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
  BarChart,
  People,
  Image,
  Videocam,
  Logout,
  Refresh,
  NavigateNext,
  TrendingUp,
  Storage,
  Memory,
  Speed,
  Menu,
  Home,
  Build,
  Analytics,
  Security,
  Palette,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Backup,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { AdminPanel } from './AdminPanel';
import { Sidebar } from './Sidebar';
import { enqueueSnackbar } from 'notistack';

// Import page components
import { OverviewPage } from './admin-pages/OverviewPage';
import { ModelsPage } from './admin-pages/ModelsPage';
import { SystemPage } from './admin-pages/SystemPage';
import { AnalyticsPage } from './admin-pages/AnalyticsPage';

interface AdminDashboardProps {
  onView3D: () => void;
}

const DRAWER_WIDTH = 280;

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onView3D }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const {
    models,
    settings,
    isAdminAuthenticated,
    openAdminPanel,
    exportDatabaseToFile,
    initializeData,
    logout,
  } = useAdminStore();

  const [currentPage, setCurrentPage] = useState('overview');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      try {
        await logout();
        enqueueSnackbar('Logged out successfully', { variant: 'success' });
        window.location.href = '/3d/';
      } catch (error) {
        enqueueSnackbar('Error logging out', { variant: 'error' });
      }
    }
  };

  const handleRefresh = async () => {
    try {
      await initializeData();
      enqueueSnackbar('Data refreshed successfully', { variant: 'success' });
    } catch (error) {
      enqueueSnackbar('Error refreshing data', { variant: 'error' });
    }
  };



  // Sidebar navigation items
  const navigationItems = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <Home />,
      page: 'overview',
      description: 'Dashboard overview and quick stats'
    },
    {
      id: 'models',
      label: 'Models',
      icon: <Storage />,
      page: 'models',
      description: 'Manage 3D models and configurations'
    },
    {
      id: 'system',
      label: 'System',
      icon: <Build />,
      page: 'system',
      description: 'System settings and maintenance'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: <Analytics />,
      page: 'analytics',
      description: 'Usage statistics and reports'
    },
  ];


  const quickActions = [
    {
      title: 'View 3D Models',
      description: 'Switch to 3D model viewer',
      icon: <ViewInAr />,
      action: onView3D,
      color: 'primary',
    },
    {
      title: 'Manage Models',
      description: 'Add, edit, and organize models',
      icon: <AdminPanelSettings />,
      action: () => setShowAdminPanel(true),
      color: 'secondary',
    },
    {
      title: 'Export Data',
      description: 'Download system data',
      icon: <Download />,
      action: exportDatabaseToFile,
      color: 'success',
    },
    {
      title: 'Settings',
      description: 'Configure application settings',
      icon: <Settings />,
      action: () => setShowAdminPanel(true),
      color: 'warning',
    },
  ];

  if (showAdminPanel) {
    return <AdminPanel />;
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#ffffff' }}>
      {/* Sidebar */}
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sx={{
          width: sidebarCollapsed ? 72 : DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: sidebarCollapsed ? 72 : DRAWER_WIDTH,
            boxSizing: 'border-box',
            borderRight: '1px solid #e5e7eb',
            bgcolor: '#ffffff',
            boxShadow: '0 0 0 1px #e5e7eb, 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            transition: theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          },
        }}
      >
        <Box sx={{ p: 3, borderBottom: '1px solid #e5e7eb' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {!sidebarCollapsed && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1,
                    bgcolor: '#000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <AdminPanelSettings sx={{ fontSize: 18, color: '#ffffff' }} />
                </Box>
                <Typography
                  variant="subtitle1"
                  fontWeight="600"
                  sx={{ color: '#111827', letterSpacing: '-0.025em' }}
                >
                  Admin Panel
                </Typography>
              </Box>
            )}
            <IconButton
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              size="small"
              sx={{
                color: '#6b7280',
                '&:hover': {
                  bgcolor: '#f9fafb',
                  color: '#374151',
                },
                borderRadius: 1,
                width: 32,
                height: 32,
              }}
            >
              {sidebarCollapsed ? <KeyboardArrowRight sx={{ fontSize: 18 }} /> : <KeyboardArrowLeft sx={{ fontSize: 18 }} />}
            </IconButton>
          </Box>
        </Box>

        {/* Navigation Menu */}
        <Box sx={{ px: 2, py: 1 }}>
          {navigationItems.map((item) => (
            <Box key={item.id} sx={{ mb: 0.5 }}>
              <Button
                fullWidth
                onClick={() => {
                  setCurrentPage(item.page);
                }}
                sx={{
                  justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                  px: sidebarCollapsed ? 2 : 3,
                  py: 2,
                  minHeight: 44,
                  borderRadius: 1,
                  textTransform: 'none',
                  color: item.page === currentPage ? '#ffffff' : '#374151',
                  bgcolor: item.page === currentPage ? '#000000' : 'transparent',
                  '&:hover': {
                    bgcolor: item.page === currentPage ? '#000000' : '#f9fafb',
                    color: item.page === currentPage ? '#ffffff' : '#374151',
                  },
                  '&:active': {
                    bgcolor: item.page === currentPage ? '#000000' : '#f3f4f6',
                  },
                  boxShadow: item.page === currentPage ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none',
                  transition: 'all 0.15s ease-in-out',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: sidebarCollapsed ? 0 : 3, width: '100%' }}>
                  <Box
                    sx={{
                      color: item.page === currentPage ? '#ffffff' : '#6b7280',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 18,
                      height: 18,
                      flexShrink: 0,
                    }}
                  >
                    {React.cloneElement(item.icon, { sx: { fontSize: 18 } })}
                  </Box>
                  {!sidebarCollapsed && (
                    <Box sx={{ textAlign: 'left', flex: 1 }}>
                      <Typography
                        variant="body2"
                        fontWeight={item.page === currentPage ? 600 : 500}
                        sx={{
                          fontSize: '14px',
                          lineHeight: 1.4,
                          color: 'inherit',
                        }}
                      >
                        {item.label}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontSize: '12px',
                          color: item.page === currentPage ? 'rgba(255, 255, 255, 0.8)' : '#6b7280',
                          lineHeight: 1.3,
                          display: 'block',
                          mt: 0.25,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Button>
            </Box>
          ))}
        </Box>

      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${sidebarCollapsed ? 72 : DRAWER_WIDTH}px)` },
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: { xs: 3, md: 4 },
            borderBottom: '1px solid #e5e7eb',
            bgcolor: '#ffffff',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 3,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              {isMobile && (
                <IconButton
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  sx={{
                    color: '#6b7280',
                    '&:hover': {
                      bgcolor: '#f9fafb',
                      color: '#374151',
                    },
                    borderRadius: 1,
                  }}
                >
                  <Menu sx={{ fontSize: 20 }} />
                </IconButton>
              )}
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    color: '#111827',
                    fontSize: { xs: '24px', md: '28px' },
                    lineHeight: 1.2,
                    letterSpacing: '-0.025em',
                  }}
                >
                  {navigationItems.find(item => item.page === currentPage)?.label || 'Admin Dashboard'}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: '#6b7280',
                    mt: 0.5,
                    fontSize: '14px',
                  }}
                >
                  Welcome back, Administrator! Manage your 3D Studio system.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button
                variant="outlined"
                startIcon={<Refresh sx={{ fontSize: 18 }} />}
                onClick={handleRefresh}
                sx={{
                  borderColor: '#d1d5db',
                  color: '#374151',
                  '&:hover': {
                    borderColor: '#9ca3af',
                    bgcolor: '#f9fafb',
                  },
                  borderRadius: 1,
                  px: 3,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                Refresh
              </Button>
              <Button
                variant="contained"
                startIcon={<ViewInAr sx={{ fontSize: 18 }} />}
                onClick={onView3D}
                sx={{
                  bgcolor: '#000000',
                  '&:hover': {
                    bgcolor: '#1f2937',
                  },
                  borderRadius: 1,
                  px: 3,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                  boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                }}
              >
                View 3D Models
              </Button>
              <Button
                variant="outlined"
                startIcon={<Logout sx={{ fontSize: 18 }} />}
                onClick={handleLogout}
                sx={{
                  borderColor: '#ef4444',
                  color: '#dc2626',
                  '&:hover': {
                    borderColor: '#dc2626',
                    bgcolor: '#fef2f2',
                  },
                  borderRadius: 1,
                  px: 3,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                Logout
              </Button>
            </Box>
          </Box>
        </Box>

        <Box sx={{ p: { xs: 3, md: 4 } }}>
          {/* Page Content */}
          <Box sx={{ p: 0 }}>
            {currentPage === 'overview' && (
              <OverviewPage />
            )}

            {currentPage === 'models' && (
              <ModelsPage />
            )}

            {currentPage === 'system' && (
              <SystemPage />
            )}

            {currentPage === 'analytics' && (
              <AnalyticsPage />
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
