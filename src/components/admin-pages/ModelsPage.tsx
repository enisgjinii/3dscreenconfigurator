import React from 'react';
import {
  Box,
  Typography,
  Button,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Storage,
  Image,
  Visibility,
  VisibilityOff,
  Videocam,
  Add,
  AdminPanelSettings,
  Refresh,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';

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
          gap: 1.5,
          mb: 2,
        }}
      >
        <Box
          sx={{
            p: 2,
            borderRadius: 1.5,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <Storage sx={{ fontSize: 18, color: '#6b7280' }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', fontSize: '20px' }}>
              {totalModels}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px', fontWeight: 500 }}>
            Total Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 2,
            borderRadius: 1.5,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <Image sx={{ fontSize: 18, color: '#6b7280' }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#059669', fontSize: '20px' }}>
              {visibleModels}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px', fontWeight: 500 }}>
            Active Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 2,
            borderRadius: 1.5,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <VisibilityOff sx={{ fontSize: 18, color: '#6b7280' }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#dc2626', fontSize: '20px' }}>
              {hiddenModels}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px', fontWeight: 500 }}>
            Hidden Models
          </Typography>
        </Box>

        <Box
          sx={{
            p: 2,
            borderRadius: 1.5,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: '#f9fafb' }}>
              <Videocam sx={{ fontSize: 18, color: '#6b7280' }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#7c3aed', fontSize: '20px' }}>
              {totalCategories}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px', fontWeight: 500 }}>
            Categories
          </Typography>
        </Box>
      </Box>

      {/* Quick Actions - More Compact */}
      <Box sx={{ mb: 2 }}>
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
            startIcon={<Add sx={{ fontSize: 16 }} />}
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
            Add Model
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

      {/* Models List - More Compact */}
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
          All Models ({totalModels})
        </Typography>

        {models.length === 0 ? (
          <Box
            sx={{
              p: 4,
              textAlign: 'center',
              bgcolor: '#ffffff',
              borderRadius: 1.5,
              border: '1px solid #e5e7eb',
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                bgcolor: '#f9fafb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 1.5,
              }}
            >
              <Storage sx={{ fontSize: 20, color: '#9ca3af' }} />
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 1, fontSize: '13px' }}>
              No models available
            </Typography>
            <Typography variant="caption" sx={{ color: '#9ca3af', fontSize: '11px' }}>
              Add your first model to get started
            </Typography>
          </Box>
        ) : (
          <Box sx={{ bgcolor: '#ffffff', borderRadius: 1.5, border: '1px solid #e5e7eb' }}>
            {models.map((model, index) => (
              <Box
                key={model.id}
                sx={{
                  p: 2,
                  borderBottom: index < models.length - 1 ? '1px solid #e5e7eb' : 'none',
                  '&:hover': {
                    bgcolor: '#f9fafb',
                  },
                  cursor: 'pointer',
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
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#9ca3af',
                        fontSize: '11px',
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
                        fontSize: '10px',
                        fontWeight: 500,
                        height: 20,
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
