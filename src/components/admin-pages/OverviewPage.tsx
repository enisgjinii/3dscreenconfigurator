import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  IconButton,
  Paper,
  Divider,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Dashboard,
  ViewInAr,
  AdminPanelSettings,
  Refresh,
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
              p: 2,
              borderRadius: 1.5,
              bgcolor: '#ffffff',
              border: '1px solid #e5e7eb',
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
              <Box
                sx={{
                  p: 1,
                  borderRadius: 1,
                  bgcolor: '#f9fafb',
                }}
              >
                {metric.icon}
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: metric.color,
                  fontSize: '20px',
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
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              {metric.title}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Quick Actions - More Compact */}
      <Box sx={{ mb: 3 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(4, 1fr)',
            },
            gap: 1.5,
          }}
        >
          <Button
            variant="outlined"
            size="small"
            startIcon={<ViewInAr sx={{ fontSize: 16 }} />}
            sx={{
              p: 1.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '12px',
            }}
          >
            View 3D
          </Button>

          <Button
            variant="outlined"
            size="small"
            startIcon={<AdminPanelSettings sx={{ fontSize: 16 }} />}
            sx={{
              p: 1.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '12px',
            }}
          >
            Manage
          </Button>

          <Button
            variant="outlined"
            size="small"
            startIcon={<Storage sx={{ fontSize: 16 }} />}
            onClick={exportDatabaseToFile}
            sx={{
              p: 1.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '12px',
            }}
          >
            Export
          </Button>

          <Button
            variant="outlined"
            size="small"
            startIcon={<Refresh sx={{ fontSize: 16 }} />}
            sx={{
              p: 1.5,
              borderColor: '#d1d5db',
              color: '#374151',
              '&:hover': {
                borderColor: '#9ca3af',
                bgcolor: '#f9fafb',
              },
              borderRadius: 1.5,
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '12px',
            }}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      {/* Recent Models - More Compact */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: '#374151',
            mb: 1.5,
            fontSize: '14px',
          }}
        >
          Recent Models
        </Typography>
        <Box sx={{ bgcolor: '#ffffff', borderRadius: 1.5, border: '1px solid #e5e7eb' }}>
          {recentModels.length === 0 ? (
            <Box sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px' }}>
                No models available
              </Typography>
            </Box>
          ) : (
            recentModels.map((model, index) => (
              <Box
                key={model.id}
                sx={{
                  p: 2,
                  borderBottom: index < recentModels.length - 1 ? '1px solid #e5e7eb' : 'none',
                  '&:hover': {
                    bgcolor: '#f9fafb',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: 1,
                      bgcolor: '#f3f4f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Image sx={{ fontSize: 14, color: '#6b7280' }} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: '#111827',
                        mb: 0.25,
                        fontSize: '13px',
                      }}
                    >
                      {model.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#6b7280',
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
                      fontSize: '10px',
                      fontWeight: 500,
                      height: 20,
                    }}
                  />
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Box>

      {/* System Health - More Compact */}
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: '#374151',
            mb: 1.5,
            fontSize: '14px',
          }}
        >
          System Health
        </Typography>
        <Box sx={{ bgcolor: '#ffffff', borderRadius: 1.5, border: '1px solid #e5e7eb', p: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px' }}>
                  Database Status
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#10b981' }} />
                  <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 500, fontSize: '11px' }}>
                    Healthy
                  </Typography>
                </Box>
              </Box>
              <LinearProgress
                variant="determinate"
                value={100}
                sx={{
                  height: 3,
                  borderRadius: 1,
                  bgcolor: '#f3f4f6',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#10b981',
                    borderRadius: 1,
                  },
                }}
              />
            </Box>

            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px' }}>
                  Storage Usage
                </Typography>
                <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500, fontSize: '11px' }}>
                  {((models.length * 0.1) / 10 * 100).toFixed(0)}% used
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={Math.min(models.length * 2, 100)}
                sx={{
                  height: 3,
                  borderRadius: 1,
                  bgcolor: '#f3f4f6',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#10b981',
                    borderRadius: 1,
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