import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Alert,
  Paper,
} from '@mui/material';
import { AdminPanelSettings, Security, Info } from '@mui/icons-material';

interface AdminWelcomePopupProps {
  open: boolean;
  onClose: () => void;
  onContinue: () => void;
}

export const AdminWelcomePopup: React.FC<AdminWelcomePopupProps> = ({
  open,
  onClose,
  onContinue,
}) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted - continuing to admin');
    onContinue();
  };

  const handleCancel = () => {
    console.log('Cancel button clicked');
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      disableEscapeKeyDown
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 3,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        },
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: 'error.main',
          color: 'white',
          textAlign: 'center',
          py: 3,
          position: 'relative',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            width: 40,
            height: 40,
            borderRadius: '50%',
            bgcolor: 'rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AdminPanelSettings sx={{ fontSize: 24 }} />
        </Box>

        <Typography variant="h4" component="h1" fontWeight="bold">
          Admin Access Detected
        </Typography>

        <Typography variant="subtitle1" sx={{ mt: 1, opacity: 0.9 }}>
          Welcome to the Administrator Panel
        </Typography>
      </DialogTitle>

      <form onSubmit={handleFormSubmit}>
        <DialogContent sx={{ p: 3 }}>
          <Box sx={{ mb: 3 }}>
            <Alert
              severity="info"
              icon={<Info />}
              sx={{
                bgcolor: 'info.light',
                color: 'info.dark',
                '& .MuiAlert-icon': {
                  color: 'info.main',
                },
              }}
            >
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                First-Time Setup Required
              </Typography>
              <Typography variant="body2">
                This is your first time accessing the admin panel. You'll need to authenticate to continue.
              </Typography>
            </Alert>
          </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom color="error.main">
            🔐 Default Credentials
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: 2,
              bgcolor: 'grey.50',
              border: '1px solid',
              borderColor: 'warning.main',
              borderRadius: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Security color="warning" />
              <Typography variant="subtitle2" fontWeight="bold">
                Default Password
              </Typography>
            </Box>

            <Typography
              variant="h5"
              component="div"
              sx={{
                fontFamily: 'monospace',
                fontWeight: 'bold',
                color: 'warning.main',
                textAlign: 'center',
                py: 1,
                px: 2,
                bgcolor: 'white',
                borderRadius: 1,
                border: '2px solid',
                borderColor: 'warning.main',
              }}
            >
              123456
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Use this password to log in as an administrator. Remember to change it after your first login for security.
            </Typography>
          </Paper>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            🚀 What You Can Do
          </Typography>

          <Box sx={{ display: 'grid', gap: 1 }}>
            {[
              'Manage 3D models and configurations',
              'Upload and organize model files',
              'Control user access and permissions',
              'Export and import system data',
              'Monitor application usage',
              'Customize lighting and rendering settings',
            ].map((feature, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  p: 1,
                  borderRadius: 1,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    bgcolor: 'success.main',
                    flexShrink: 0,
                  }}
                />
                <Typography variant="body2">{feature}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

          <Alert severity="warning">
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Security Reminder
            </Typography>
            <Typography variant="body2">
              Always change the default password after your first login. The admin panel provides full system access and should be secured appropriately.
            </Typography>
          </Alert>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 0, gap: 1 }}>
          <Button
            type="button"
            onClick={handleCancel}
            variant="outlined"
            color="inherit"
            sx={{ minWidth: 100 }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            color="error"
            startIcon={<AdminPanelSettings />}
            sx={{
              minWidth: 120,
              bgcolor: 'error.main',
              '&:hover': {
                bgcolor: 'error.dark',
              },
            }}
          >
            Continue to Admin
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
