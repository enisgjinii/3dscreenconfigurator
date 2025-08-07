import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
  Box,
  Typography,
  IconButton,
  Link,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { Close, Person, Login } from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { requestPasswordReset } from '@/services/firebaseAuth';
import { enqueueSnackbar } from 'notistack';

interface UserLoginProps {
  open: boolean;
  onClose: () => void;
}

export const UserLogin: React.FC<UserLoginProps> = ({ open, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(true);

  const { loginUser } = useAdminStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const success = await loginUser(email, password, remember);
      
      if (success) {
        enqueueSnackbar('Login successful!', { variant: 'success' });
        onClose();
        setEmail('');
        setPassword('');
      } else {
        setError('Invalid email or password');
      }
    } catch (error: any) {
      console.error('User login error:', error);
      setError(error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setEmail('');
    setPassword('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Person color="primary" />
          <Typography variant="h6">User Login</Typography>
        </Box>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Sign in to your account to access enhanced features.
          </Typography>
          
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          
          <TextField
            autoFocus
            margin="dense"
            label="Email"
            type="email"
            fullWidth
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            sx={{ mb: 2 }}
          />
          
          <TextField
            margin="dense"
            label="Password"
            type="password"
            fullWidth
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />

          <Box sx={{ mt: 1 }}>
            <FormControlLabel
              control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} />}
              label="Remember me"
            />
          </Box>
          
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Link
              href="#"
              variant="body2"
              onClick={async (e) => {
                e.preventDefault();
                if (!email) {
                  enqueueSnackbar('Enter your email first.', { variant: 'warning' });
                  return;
                }
                try {
                  await requestPasswordReset(email);
                  enqueueSnackbar('Password reset email sent.', { variant: 'success' });
                } catch (err: any) {
                  enqueueSnackbar(err?.message || 'Failed to send reset email.', { variant: 'error' });
                }
              }}
            >
              Forgot password?
            </Link>
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isLoading || !email || !password}
            startIcon={<Login />}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}; 