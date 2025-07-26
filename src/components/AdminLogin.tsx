import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Alert,
  IconButton,
  InputAdornment,
  Avatar,
  Chip,
  FormControlLabel,
  Checkbox,
  Divider,
  Link,
  LinearProgress,
  Paper,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  AdminPanelSettings,
  Security,
  Lock,
  Warning,
  CheckCircle,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { enqueueSnackbar } from 'notistack';

interface AdminLoginProps {
  open: boolean;
  onClose: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ open, onClose }) => {
  const { login, isLoading } = useAdminStore();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTime, setLockoutTime] = useState(0);
  const [rememberMe, setRememberMe] = useState(false);
  const [showSecurityInfo, setShowSecurityInfo] = useState(false);

  const MAX_ATTEMPTS = 5;
  const LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes

  useEffect(() => {
    if (isLocked && lockoutTime > 0) {
      const timer = setInterval(() => {
        setLockoutTime(prev => {
          if (prev <= 1000) {
            setIsLocked(false);
            setAttempts(0);
            return 0;
          }
          return prev - 1000;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLocked, lockoutTime]);

  const handleLogin = async () => {
    if (isLocked) {
      enqueueSnackbar('Account is temporarily locked. Please try again later.', { variant: 'warning' });
      return;
    }

    if (!password.trim()) {
      setError('Please enter a password');
      return;
    }

    setError('');

    try {
      const success = await login(password);
      if (success) {
        enqueueSnackbar('Admin access granted! Welcome back.', { variant: 'success' });
        setPassword('');
        setError('');
        setAttempts(0);
        onClose();
      } else {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        
        if (newAttempts >= MAX_ATTEMPTS) {
          setIsLocked(true);
          setLockoutTime(LOCKOUT_DURATION);
          enqueueSnackbar('Too many failed attempts. Account locked for 15 minutes.', { variant: 'error' });
        } else {
          setError(`Invalid password. ${MAX_ATTEMPTS - newAttempts} attempts remaining.`);
          enqueueSnackbar(`Invalid password. ${MAX_ATTEMPTS - newAttempts} attempts remaining.`, { variant: 'error' });
        }
      }
    } catch (error) {
      setError('An error occurred during login');
      enqueueSnackbar('Login failed. Please try again.', { variant: 'error' });
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !isLocked) {
      handleLogin();
    }
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getPasswordStrength = (password: string) => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 25;
    if (password.length < 8) return 50;
    if (password.length < 10) return 75;
    return 100;
  };

  const passwordStrength = getPasswordStrength(password);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar sx={{ bgcolor: 'error.main' }}>
            <AdminPanelSettings />
          </Avatar>
          <Typography variant="h6">Admin Login</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Enter the admin password to access the administrative panel and manage application settings.
          </Typography>
          
          {isLocked && (
            <Alert severity="warning" sx={{ mt: 2, mb: 2 }}>
              <Typography variant="body2">
                <strong>Account Locked:</strong> Too many failed attempts. 
                Please wait {formatTime(lockoutTime)} before trying again.
              </Typography>
            </Alert>
          )}
          
          <TextField
            fullWidth
            label="Admin Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            onKeyPress={handleKeyPress}
            margin="normal"
            error={!!error}
            helperText={error}
            disabled={isLocked}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    disabled={isLocked}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          
          {password.length > 0 && (
            <Box sx={{ mt: 1 }}>
              <LinearProgress 
                variant="determinate" 
                value={passwordStrength}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: 'grey.200',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: passwordStrength < 50 ? 'error.main' : 
                                  passwordStrength < 75 ? 'warning.main' : 'success.main',
                  },
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                Password strength: {
                  passwordStrength < 25 ? 'Very Weak' :
                  passwordStrength < 50 ? 'Weak' :
                  passwordStrength < 75 ? 'Medium' :
                  passwordStrength < 100 ? 'Strong' : 'Very Strong'
                }
              </Typography>
            </Box>
          )}
          
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  color="primary"
                  disabled={isLocked}
                />
              }
              label="Remember this session"
            />
            <Link 
              href="#" 
              variant="body2" 
              color="primary"
              onClick={() => setShowSecurityInfo(!showSecurityInfo)}
            >
              Security Info
            </Link>
          </Box>
          
          {showSecurityInfo && (
            <Paper sx={{ mt: 2, p: 2, bgcolor: 'grey.50' }}>
              <Typography variant="subtitle2" gutterBottom>
                <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
                Security Features
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                • Account lockout after 5 failed attempts
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                • 15-minute lockout duration
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                • Session timeout after inactivity
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • All login attempts are logged
              </Typography>
            </Paper>
          )}
          
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              <strong>Default password:</strong> admin123
              <br />
              You can change this in the admin panel settings.
            </Typography>
          </Alert>
          
          {attempts > 0 && !isLocked && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              <Typography variant="body2">
                <strong>Failed attempts:</strong> {attempts}/{MAX_ATTEMPTS}
                <br />
                Account will be locked after {MAX_ATTEMPTS - attempts} more failed attempts.
              </Typography>
            </Alert>
          )}
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ flexDirection: 'column', gap: 2, p: 3 }}>
        <Button
          fullWidth
          onClick={handleLogin}
          variant="contained"
          disabled={!password.trim() || isLoading || isLocked}
          size="large"
          startIcon={isLoading ? undefined : <CheckCircle />}
        >
          {isLoading ? 'Authenticating...' : 'Login as Admin'}
        </Button>
        
        <Divider sx={{ width: '100%' }}>
          <Chip label="OR" size="small" />
        </Divider>
        
        <Button
          fullWidth
          variant="outlined"
          onClick={() => {
            enqueueSnackbar('Contact system administrator for access.', { variant: 'info' });
          }}
          disabled={isLocked}
        >
          Request Admin Access
        </Button>
        
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Typography variant="body2" color="text.secondary">
            Forgot admin password?{' '}
            <Link
              href="#"
              variant="body2"
              onClick={() => {
                enqueueSnackbar('Contact system administrator to reset password.', { variant: 'info' });
              }}
              sx={{ textDecoration: 'none' }}
            >
              Reset Password
            </Link>
          </Typography>
        </Box>
      </DialogActions>
    </Dialog>
  );
}; 