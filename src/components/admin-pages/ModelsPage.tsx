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
import { AdminPanel } from '../AdminPanel';
import { Sidebar } from '../Sidebar';
import { enqueueSnackbar } from 'notistack';

export const ModelsPage: React.FC = () => {
  const {
    models,
    exportDatabaseToFile,
  } = useAdminStore();

  const totalModels = models.length;
  const visibleModels = models.filter(m => m.visibleToUsers).length;
  const hiddenModels = models.filter(m => !m.visibleToUsers).length;
  const categories = Array.from(new Set(models.map(m => m.category).filter(Boolean)));
  const totalCategories = categories.length;

  return (
    <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
      {/* Compact Stats */}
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
        <Box
          sx={{
            p: 3,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <Storage sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: '#111827', fontSize: '24px' }}>
              {totalModels}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px', fontWeight: 500 }}>
            Total Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 3,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <Image sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: '#059669', fontSize: '24px' }}>
              {visibleModels}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px', fontWeight: 500 }}>
            Active Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 3,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <VisibilityOff sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: '#dc2626', fontSize: '24px' }}>
              {hiddenModels}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px', fontWeight: 500 }}>
            Hidden Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 3,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <Videocam sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: '#7c3aed', fontSize: '24px' }}>
              {totalCategories}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px', fontWeight: 500 }}>
            Categories
          </Typography>
        </Box>
      </Box>

      {/* Model Stats Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap: 3,
          mb: 4,
        }}
      >
        <Box
          sx={{
            p: 4,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: 1,
                bgcolor: '#f9fafb',
              }}
            >
              <Storage sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                color: '#111827',
                fontSize: '28px',
                lineHeight: 1,
              }}
            >
              {totalModels}
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: '#6b7280',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            Total Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 4,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: 1,
                bgcolor: '#f9fafb',
              }}
            >
              <Visibility sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                color: '#111827',
                fontSize: '28px',
                lineHeight: 1,
              }}
            >
              {visibleModels}
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: '#6b7280',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            Visible Models
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: '#10b981',
              fontSize: '12px',
              mt: 1,
              display: 'block',
            }}
          >
            {Math.round((visibleModels / totalModels) * 100)}% of total
          </Typography>
        </Box>

        <Box
          sx={{
            p: 4,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: 1,
                bgcolor: '#f9fafb',
              }}
            >
              <VisibilityOff sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                color: '#111827',
                fontSize: '28px',
                lineHeight: 1,
              }}
            >
              {hiddenModels}
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: '#6b7280',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            Hidden Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 4,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: 1,
                bgcolor: '#f9fafb',
              }}
            >
              <Videocam sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                color: '#111827',
                fontSize: '28px',
                lineHeight: 1,
              }}
            >
              {totalCategories}
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: '#6b7280',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            Categories
          </Typography>
        </Box>
      </Box>

      {/* Quick Actions */}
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
            startIcon={<Add sx={{ fontSize: 18 }} />}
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
            Add Model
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
            Manage All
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

      {/* Models List */}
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
          All Models ({totalModels})
        </Typography>

        {models.length === 0 ? (
          <Box
            sx={{
              p: 6,
              textAlign: 'center',
              bgcolor: '#ffffff',
              borderRadius: 2,
              border: '1px solid #e5e7eb',
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: '#f9fafb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <Storage sx={{ fontSize: 24, color: '#9ca3af' }} />
            </Box>
            <Typography variant="body1" sx={{ color: '#6b7280', mb: 2 }}>
              No models available
            </Typography>
            <Typography variant="body2" sx={{ color: '#9ca3af' }}>
              Add your first model to get started
            </Typography>
          </Box>
        ) : (
          <Box sx={{ bgcolor: '#ffffff', borderRadius: 2, border: '1px solid #e5e7eb' }}>
            {models.map((model, index) => (
              <Box
                key={model.id}
                sx={{
                  p: 3,
                  borderBottom: index < models.length - 1 ? '1px solid #e5e7eb' : 'none',
                  '&:hover': {
                    bgcolor: '#f9fafb',
                  },
                  transition: 'background-color 0.15s ease-in-out',
                  cursor: 'pointer',
                }}
                onClick={() => {}}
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
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#9ca3af',
                        fontSize: '12px',
                      }}
                    >
                      {new Date(model.updatedAt).toLocaleDateString()}
                    </Typography>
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
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};
