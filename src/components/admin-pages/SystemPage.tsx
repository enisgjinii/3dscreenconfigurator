import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Storage,
  Memory,
  Speed,
  People,
  Build,
  Security,
  Save,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { enqueueSnackbar } from 'notistack';

export const SystemPage: React.FC = () => {
  const {
    models,
    exportDatabaseToFile,
    isAdminAuthenticated,
    currentSession,
    changeAdminPassword,
  } = useAdminStore();

  const totalModels = models.length;
  const categories = Array.from(new Set(models.map(m => m.category).filter(Boolean)));
  const sessionActive = currentSession && new Date(currentSession.expiresAt) > new Date();

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      enqueueSnackbar('New passwords do not match', { variant: 'error' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      enqueueSnackbar('Password must be at least 6 characters long', { variant: 'error' });
      return;
    }

    try {
      const success = await changeAdminPassword(passwordData.currentPassword, passwordData.newPassword);

      if (success) {
        enqueueSnackbar('Password changed successfully! Check console for download instructions.', { variant: 'success' });
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      } else {
        enqueueSnackbar('Current password is incorrect', { variant: 'error' });
      }
    } catch (error) {
      enqueueSnackbar('Failed to change password', { variant: 'error' });
    }
  };

  return (
    <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
      {/* System Stats */}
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
              <Memory sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: '#059669', fontSize: '24px' }}>
              {categories.length}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px', fontWeight: 500 }}>
            Categories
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
              <People sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: sessionActive ? '#059669' : '#dc2626', fontSize: '24px' }}>
              {sessionActive ? 'Active' : 'Inactive'}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px', fontWeight: 500 }}>
            Session Status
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
              <Speed sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: '#10b981', fontSize: '24px' }}>
              98%
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px', fontWeight: 500 }}>
            System Health
          </Typography>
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

            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '13px' }}>
                  Performance
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#f59e0b' }} />
                  <Typography variant="caption" sx={{ color: '#f59e0b', fontWeight: 500 }}>
                    Good
                  </Typography>
                </Box>
              </Box>
              <LinearProgress
                variant="determinate"
                value={75}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  bgcolor: '#f3f4f6',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#f59e0b',
                    borderRadius: 2,
                  },
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Password Change Section */}
      <Box sx={{ mt: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: '#374151',
            mb: 2,
            fontSize: '16px',
          }}
        >
          Security Settings
        </Typography>
        <Box sx={{ bgcolor: '#ffffff', borderRadius: 2, border: '1px solid #e5e7eb', p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 1,
                bgcolor: '#f9fafb',
              }}
            >
              <Security sx={{ fontSize: 20, color: '#6b7280' }} />
            </Box>
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  color: '#111827',
                  mb: 0.5,
                }}
              >
                Change Admin Password
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#6b7280',
                  fontSize: '14px',
                }}
              >
                Update your admin password for better security
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              fullWidth
              label="Current Password"
              type="password"
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
              size="small"
              required
            />

            <TextField
              fullWidth
              label="New Password"
              type="password"
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              size="small"
              required
              helperText="Password must be at least 6 characters long"
              error={passwordData.newPassword.length > 0 && passwordData.newPassword.length < 6}
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              type="password"
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              size="small"
              required
              error={passwordData.confirmPassword.length > 0 && passwordData.newPassword !== passwordData.confirmPassword}
              helperText={passwordData.confirmPassword.length > 0 && passwordData.newPassword !== passwordData.confirmPassword ? "Passwords do not match" : ""}
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Button
                startIcon={<Save sx={{ fontSize: 18 }} />}
                variant="contained"
                onClick={handleChangePassword}
                disabled={!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword || passwordData.newPassword !== passwordData.confirmPassword || passwordData.newPassword.length < 6}
                sx={{
                  bgcolor: '#000000',
                  '&:hover': {
                    bgcolor: '#1f2937',
                  },
                  borderRadius: 1,
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                Change Password
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
