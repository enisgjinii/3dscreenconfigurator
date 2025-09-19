import React from 'react';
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
  LinearProgress,
} from '@mui/material';
import {
  Dashboard,
  ViewInAr,
  AdminPanelSettings,
  Refresh,
  TrendingUp,
  Storage,
  People,
  Memory,
  Speed,
  Image,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';

export const OverviewPage: React.FC = () => {
  const {
    models,
    settings,
    isAdminAuthenticated,
    currentSession,
    exportDatabaseToFile,
  } = useAdminStore();

  const totalModels = models.length;
  const visibleModels = models.filter(m => m.visibleToUsers).length;
  const hiddenModels = models.filter(m => !m.visibleToUsers).length;
  const categories = Array.from(new Set(models.map(m => m.category).filter(Boolean)));
  const recentModels = models.slice(-3); // Last 3 models

  const sessionActive = currentSession && new Date(currentSession.expiresAt) > new Date();

  const metrics = [
    {
      title: 'Total Models',
      value: totalModels,
      icon: <Storage sx={{ fontSize: 20, color: '#6b7280' }} />,
      color: '#111827',
    },
    {
      title: 'Active Models',
      value: visibleModels,
      icon: <Image sx={{ fontSize: 20, color: '#6b7280' }} />,
      color: '#059669',
    },
    {
      title: 'Categories',
      value: categories.length,
      icon: <AdminPanelSettings sx={{ fontSize: 20, color: '#6b7280' }} />,
      color: '#7c3aed',
    },
    {
      title: 'Session',
      value: sessionActive ? 'Active' : 'Inactive',
      icon: <People sx={{ fontSize: 20, color: '#6b7280' }} />,
      color: sessionActive ? '#059669' : '#dc2626',
    },
  ];

  return (
    <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
      {/* Compact Metrics Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap: 2,
          mb: 3,
        }}
      >
        {metrics.map((metric, index) => (
          <Box
            key={index}
            sx={{
              p: 3,
              borderRadius: 2,
              bgcolor: '#ffffff',
              border: '1px solid #e5e7eb',
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
              transition: 'all 0.15s ease-in-out',
              '&:hover': {
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                borderColor: '#d1d5db',
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 1,
                  bgcolor: '#f9fafb',
                }}
              >
                {metric.icon}
              </Box>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  color: metric.color,
                  fontSize: '24px',
                  lineHeight: 1,
                }}
              >
                {typeof metric.value === 'number' ? metric.value : metric.value}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: '#6b7280',
                fontSize: '13px',
                fontWeight: 500,
              }}
            >
              {metric.title}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Quick Actions Row */}
      <Box sx={{ mb: 3 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(4, 1fr)',
            },
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            startIcon={<ViewInAr sx={{ fontSize: 18 }} />}
            sx={{
              p: 2.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 500,
              justifyContent: 'flex-start',
              fontSize: '14px',
            }}
          >
            View 3D Models
          </Button>

          <Button
            variant="outlined"
            startIcon={<AdminPanelSettings sx={{ fontSize: 18 }} />}
            sx={{
              p: 2.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 500,
              justifyContent: 'flex-start',
              fontSize: '14px',
            }}
          >
            Manage Models
          </Button>

          <Button
            variant="outlined"
            startIcon={<Storage sx={{ fontSize: 18 }} />}
            onClick={exportDatabaseToFile}
            sx={{
              p: 2.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 500,
              justifyContent: 'flex-start',
              fontSize: '14px',
            }}
          >
            Export Data
          </Button>

          <Button
            variant="outlined"
            startIcon={<Refresh sx={{ fontSize: 18 }} />}
            sx={{
              p: 2.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 500,
              justifyContent: 'flex-start',
              fontSize: '14px',
            }}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      {/* Recent Models */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: '#374151',
            mb: 2,
            fontSize: '16px',
          }}
        >
          Recent Models
        </Typography>
        <Box sx={{ bgcolor: '#ffffff', borderRadius: 2, border: '1px solid #e5e7eb' }}>
          {recentModels.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: '#6b7280' }}>
                No models available
              </Typography>
            </Box>
          ) : (
            recentModels.map((model, index) => (
              <Box
                key={model.id}
                sx={{
                  p: 3,
                  borderBottom: index < recentModels.length - 1 ? '1px solid #e5e7eb' : 'none',
                  '&:hover': {
                    bgcolor: '#f9fafb',
                  },
                  transition: 'background-color 0.15s ease-in-out',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: 1,
                      bgcolor: '#f3f4f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Image sx={{ fontSize: 16, color: '#6b7280' }} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: 500,
                        color: '#111827',
                        mb: 0.25,
                      }}
                    >
                      {model.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#6b7280',
                        fontSize: '12px',
                      }}
                    >
                      {model.category || 'No category'} • {model.requiredDimensions.width}×{model.requiredDimensions.height}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={model.visibleToUsers ? 'Active' : 'Hidden'}
                    sx={{
                      bgcolor: model.visibleToUsers ? '#d1fae5' : '#f3f4f6',
                      color: model.visibleToUsers ? '#065f46' : '#6b7280',
                      fontSize: '11px',
                      fontWeight: 500,
                    }}
                  />
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Box>

      {/* System Health */}
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: '#374151',
            mb: 2,
            fontSize: '16px',
          }}
        >
          System Health
        </Typography>
        <Box sx={{ bgcolor: '#ffffff', borderRadius: 2, border: '1px solid #e5e7eb', p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px' }}>
                  Database Status
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981' }} />
                  <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 500 }}>
                    Healthy
                  </Typography>
                </Box>
              </Box>
              <LinearProgress
                variant="determinate"
                value={100}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  bgcolor: '#f3f4f6',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#10b981',
                    borderRadius: 2,
                  },
                }}
              />
            </Box>

            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px' }}>
                  Storage Usage
                </Typography>
                <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500 }}>
                  {((models.length * 0.1) / 10 * 100).toFixed(0)}% used
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={Math.min(models.length * 2, 100)}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  bgcolor: '#f3f4f6',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#10b981',
                    borderRadius: 2,
                  },
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
