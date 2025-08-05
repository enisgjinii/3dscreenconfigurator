import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Typography, Button, Alert, Link } from '@mui/material';
import { useAdminStore } from '@/store/adminStore';
import { onAuthStateChange } from '@/services/firebaseAuth';
import { getSettings, createDefaultSettings } from '@/services/firebaseFirestore';

interface FirebaseProviderProps {
  children: React.ReactNode;
}

export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({ children }) => {
  const [isInitializing, setIsInitializing] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [permissionError, setPermissionError] = useState(false);
  const { refreshData } = useAdminStore();

  useEffect(() => {
    const initializeFirebase = async () => {
      try {
        console.log('Starting Firebase initialization...');
        
        // Set up auth state listener first
        const unsubscribe = onAuthStateChange((user) => {
          console.log('Auth state changed:', user ? 'User signed in' : 'User signed out');
        });

        // Initialize settings if they don't exist
        try {
          const settings = await getSettings();
          if (!settings) {
            console.log('Creating default settings...');
            await createDefaultSettings();
          }
        } catch (settingsError: any) {
          console.warn('Settings initialization failed, continuing...', settingsError);
          
          // Check if it's a permission error
          if (settingsError?.message?.includes('permission') || settingsError?.code === 'permission-denied') {
            setPermissionError(true);
            setError('Firestore security rules are blocking access. Please update the rules in Firebase Console.');
          }
        }

        // Load initial data
        try {
          await refreshData();
        } catch (dataError: any) {
          console.warn('Data refresh failed, continuing...', dataError);
          
          // Check if it's a permission error
          if (dataError?.message?.includes('permission') || dataError?.code === 'permission-denied') {
            setPermissionError(true);
            setError('Firestore security rules are blocking access. Please update the rules in Firebase Console.');
          }
        }

        console.log('Firebase initialization completed');
        setIsInitializing(false);

        return () => unsubscribe();
      } catch (error) {
        console.error('Firebase initialization error:', error);
        
        // Check if it's a network or configuration error
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        
        if (errorMessage.includes('network') || errorMessage.includes('permission') || errorMessage.includes('config')) {
          setError(`Firebase connection failed: ${errorMessage}`);
        } else {
          setError(`Firebase initialization failed: ${errorMessage}`);
        }
        
        setIsInitializing(false);
      }
    };

    initializeFirebase();
  }, [refreshData]);

  const handleRetry = () => {
    setError(null);
    setPermissionError(false);
    setUseFallback(false);
    setIsInitializing(true);
    // Force re-initialization
    window.location.reload();
  };

  const handleUseFallback = () => {
    setError(null);
    setPermissionError(false);
    setUseFallback(true);
    setIsInitializing(false);
  };

  const openFirebaseConsole = () => {
    window.open('https://console.firebase.google.com/project/stephenfreem367/firestore/rules', '_blank');
  };

  if (isInitializing) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          gap: 2,
        }}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" color="text.secondary">
          Initializing Firebase...
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center">
          Please wait while we connect to the database
        </Typography>
      </Box>
    );
  }

  if (error && !useFallback) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          gap: 3,
          p: 3,
        }}
      >
        <Typography variant="h6" color="error" align="center">
          Connection Error
        </Typography>
        
        {permissionError ? (
          <Alert severity="warning" sx={{ maxWidth: 500 }}>
            <Typography variant="body1" gutterBottom>
              <strong>Firestore Security Rules Issue</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              The Firebase database is rejecting requests due to security rules. To fix this:
            </Typography>
            <Box component="ol" sx={{ pl: 2, mb: 2 }}>
              <li>Go to <Link href="#" onClick={openFirebaseConsole}>Firebase Console</Link></li>
              <li>Navigate to Firestore Database → Rules</li>
              <li>Replace the rules with the following:</li>
            </Box>
            <Box
              component="pre"
              sx={{
                bgcolor: 'grey.100',
                p: 2,
                borderRadius: 1,
                fontSize: '0.75rem',
                overflow: 'auto',
                maxWidth: '100%',
              }}
            >
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}`}
            </Box>
            <Typography variant="body2" sx={{ mt: 2, color: 'warning.dark' }}>
              <strong>Note:</strong> This allows full access for development. For production, you should implement proper authentication rules.
            </Typography>
          </Alert>
        ) : (
          <Alert severity="warning" sx={{ maxWidth: 400 }}>
            Firebase connection failed. This could be due to:
            <br />• Network connectivity issues
            <br />• Firebase configuration problems
            <br />• Database access restrictions
            <br />• Development environment setup
          </Alert>
        )}
        
        <Typography variant="body2" color="text.secondary" align="center" sx={{ maxWidth: 400 }}>
          {error}
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, mt: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button variant="contained" onClick={handleRetry}>
            Retry Connection
          </Button>
          <Button variant="outlined" onClick={handleUseFallback}>
            Continue Without Firebase
          </Button>
          {permissionError && (
            <Button variant="outlined" onClick={openFirebaseConsole}>
              Open Firebase Console
            </Button>
          )}
          <Button variant="outlined" onClick={() => window.location.reload()}>
            Refresh Page
          </Button>
        </Box>
      </Box>
    );
  }

  // Show fallback mode indicator
  if (useFallback) {
    return (
      <>
        <Alert 
          severity="info" 
          sx={{ 
            position: 'fixed', 
            top: 16, 
            left: 16, 
            right: 16, 
            zIndex: 1000,
            maxWidth: 'none'
          }}
          action={
            <Button color="inherit" size="small" onClick={handleRetry}>
              Retry Firebase
            </Button>
          }
        >
          Running in offline mode. Some features may be limited.
        </Alert>
        {children}
      </>
    );
  }

  return <>{children}</>;
}; 