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
  Stepper,
  Step,
  StepLabel,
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
  CheckCircle,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import { enqueueSnackbar } from 'notistack';

interface UserRegisterProps {
  open: boolean;
  onClose: () => void;
  onSwitchToLogin?: () => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

const steps = ['Account Details', 'Security', 'Preferences'];

export const UserRegister: React.FC<UserRegisterProps> = ({ 
  open, 
  onClose, 
  onSwitchToLogin 
}) => {
  const { registerUser } = useAdminStore();
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const handleNext = () => {
    if (activeStep === 0) {
      if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
        setError('Please fill in all required fields');
        return;
      }
      if (!isValidEmail(formData.email)) {
        setError('Please enter a valid email address');
        return;
      }
    } else if (activeStep === 1) {
      if (!formData.password.trim() || !formData.confirmPassword.trim()) {
        setError('Please fill in all password fields');
        return;
      }
      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters long');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
    }
    
    setError('');
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    setError('');
  };

  const handleRegister = async () => {
    if (!formData.agreeToTerms) {
      setError('Please agree to the terms and conditions');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const success = await registerUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        preferences: {
          theme: 'light',
          defaultModel: undefined,
          defaultSettings: undefined,
        },
      });

      if (success) {
        enqueueSnackbar('Account created successfully! Welcome!', { variant: 'success' });
        resetForm();
        onClose();
      } else {
        setError('Registration failed. Please try again.');
        enqueueSnackbar('Registration failed. Please try again.', { variant: 'error' });
      }
    } catch (error) {
      setError('An error occurred during registration');
      enqueueSnackbar('Registration failed. Please try again.', { variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    });
    setActiveStep(0);
    setError('');
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      if (activeStep < steps.length - 1) {
        handleNext();
      } else {
        handleRegister();
      }
    }
  };

  const handleSocialRegister = (provider: 'google' | 'facebook' | 'github') => {
    enqueueSnackbar(`${provider} registration coming soon!`, { variant: 'info' });
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Let's start with your basic information.
            </Typography>
            
            <TextField
              fullWidth
              label="First Name"
              value={formData.firstName}
              onChange={(e) => {
                setFormData({ ...formData, firstName: e.target.value });
                setError('');
              }}
              onKeyPress={handleKeyPress}
              margin="normal"
              error={!!error}
            />
            
            <TextField
              fullWidth
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => {
                setFormData({ ...formData, lastName: e.target.value });
                setError('');
              }}
              onKeyPress={handleKeyPress}
              margin="normal"
              error={!!error}
            />
            
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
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
          </Box>
        );
      
      case 1:
        return (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Create a strong password to secure your account.
            </Typography>
            
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
                setError('');
              }}
              onKeyPress={handleKeyPress}
              margin="normal"
              error={!!error}
              helperText="Password must be at least 8 characters long"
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
            
            <TextField
              fullWidth
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => {
                setFormData({ ...formData, confirmPassword: e.target.value });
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
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        );
      
      case 2:
        return (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Finalize your account setup and preferences.
            </Typography>
            
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.agreeToTerms}
                  onChange={(e) => {
                    setFormData({ ...formData, agreeToTerms: e.target.checked });
                    setError('');
                  }}
                  color="primary"
                />
              }
              label={
                <Typography variant="body2">
                  I agree to the{' '}
                  <Link href="#" variant="body2" color="primary">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="#" variant="body2" color="primary">
                    Privacy Policy
                  </Link>
                </Typography>
              }
            />
            
            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="body2">
                By creating an account, you'll be able to save your preferences, 
                access your history, and enjoy a personalized experience.
              </Typography>
            </Alert>
          </Box>
        );
      
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            <Person />
          </Avatar>
          <Typography variant="h6">Create Account</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        {renderStepContent(activeStep)}
      </DialogContent>
      
      <DialogActions sx={{ flexDirection: 'column', gap: 2, p: 3 }}>
        {activeStep === steps.length - 1 ? (
          <>
            <Button
              fullWidth
              onClick={handleRegister}
              variant="contained"
              disabled={!formData.agreeToTerms || isLoading}
              size="large"
              startIcon={isLoading ? undefined : <CheckCircle />}
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
            
            <Divider sx={{ width: '100%' }}>
              <Chip label="OR" size="small" />
            </Divider>
            
            <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Google />}
                onClick={() => handleSocialRegister('google')}
                disabled={isLoading}
              >
                Google
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Facebook />}
                onClick={() => handleSocialRegister('facebook')}
                disabled={isLoading}
              >
                Facebook
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<GitHub />}
                onClick={() => handleSocialRegister('github')}
                disabled={isLoading}
              >
                GitHub
              </Button>
            </Box>
          </>
        ) : (
          <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              variant="outlined"
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              sx={{ flex: 1 }}
            >
              Next
            </Button>
          </Box>
        )}
        
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Typography variant="body2" color="text.secondary">
            Already have an account?{' '}
            <Link
              component="button"
              variant="body2"
              onClick={onSwitchToLogin}
              sx={{ textDecoration: 'none' }}
            >
              Sign in
            </Link>
          </Typography>
        </Box>
      </DialogActions>
    </Dialog>
  );
}; 