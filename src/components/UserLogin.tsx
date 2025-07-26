import React, { useState } from 'react';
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
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
  Google,
  Facebook,
  GitHub,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { enqueueSnackbar } from 'notistack';

interface UserLoginProps {
  open: boolean;
  onClose: () => void;
  onSwitchToRegister?: () => void;
}

export const UserLogin: React.FC<UserLoginProps> = ({ 
  open, 
  onClose, 
  onSwitchToRegister 
}) => {
  const { loginUser, createUser } = useAdminStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const success = await loginUser(email, password, rememberMe);
      if (success) {
        enqueueSnackbar('Welcome back!', { variant: 'success' });
        setEmail('');
        setPassword('');
        setError('');
        onClose();
      } else {
        setError('Invalid email or password');
        enqueueSnackbar('Login failed. Please check your credentials.', { variant: 'error' });
      }
    } catch (error) {
      setError('An error occurred during login');
      enqueueSnackbar('Login failed. Please try again.', { variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = () => {
    try {
      const success = createUser({
        theme: 'light',
        defaultModel: undefined,
        defaultSettings: undefined,
      });
      if (success) {
        enqueueSnackbar('Welcome! You are now logged in as a guest.', { variant: 'success' });
        onClose();
      }
    } catch (error) {
      enqueueSnackbar('Failed to create guest session.', { variant: 'error' });
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleLogin();
    }
  };

  const handleSocialLogin = (provider: 'google' | 'facebook' | 'github') => {
    enqueueSnackbar(`${provider} login coming soon!`, { variant: 'info' });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            <Person />
          </Avatar>
          <Typography variant="h6">User Login</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Sign in to your account to access personalized features and save your preferences.
          </Typography>
          
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            onKeyPress={handleKeyPress}
            margin="normal"
            error={!!error}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email />
                </InputAdornment>
              ),
            }}
          />
          
          <TextField
            fullWidth
            label="Password"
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
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  color="primary"
                />
              }
              label="Remember me"
            />
            <Link href="#" variant="body2" color="primary">
              Forgot password?
            </Link>
          </Box>
          
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              <strong>New user?</strong> You can also continue as a guest to try the application.
            </Typography>
          </Alert>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ flexDirection: 'column', gap: 2, p: 3 }}>
        <Button
          fullWidth
          onClick={handleLogin}
          variant="contained"
          disabled={!email.trim() || !password.trim() || isLoading}
          size="large"
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </Button>
        
        <Button
          fullWidth
          onClick={handleGuestLogin}
          variant="outlined"
          disabled={isLoading}
          size="large"
        >
          Continue as Guest
        </Button>
        
        <Divider sx={{ width: '100%' }}>
          <Chip label="OR" size="small" />
        </Divider>
        
        <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<Google />}
            onClick={() => handleSocialLogin('google')}
            disabled={isLoading}
          >
            Google
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<Facebook />}
            onClick={() => handleSocialLogin('facebook')}
            disabled={isLoading}
          >
            Facebook
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<GitHub />}
            onClick={() => handleSocialLogin('github')}
            disabled={isLoading}
          >
            GitHub
          </Button>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Typography variant="body2" color="text.secondary">
            Don't have an account?{' '}
            <Link
              component="button"
              variant="body2"
              onClick={onSwitchToRegister}
              sx={{ textDecoration: 'none' }}
            >
              Sign up
            </Link>
          </Typography>
        </Box>
      </DialogActions>
    </Dialog>
  );
}; 