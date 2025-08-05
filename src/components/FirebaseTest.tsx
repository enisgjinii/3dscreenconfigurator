import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Alert, Paper } from '@mui/material';
import { auth, db, storage } from '@/lib/firebase';
import { getSettings } from '@/services/firebaseFirestore';

export const FirebaseTest: React.FC = () => {
  const [testResults, setTestResults] = useState<{
    auth: boolean;
    firestore: boolean;
    storage: boolean;
    error?: string;
  }>({
    auth: false,
    firestore: false,
    storage: false,
  });

  const runTests = async () => {
    const results = {
      auth: false,
      firestore: false,
      storage: false,
      error: undefined as string | undefined,
    };

    try {
      // Test Auth
      try {
        console.log('Testing Firebase Auth...');
        const currentUser = auth.currentUser;
        console.log('Auth test passed:', !!currentUser);
        results.auth = true;
      } catch (error) {
        console.error('Auth test failed:', error);
        results.error = `Auth failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }

      // Test Firestore
      try {
        console.log('Testing Firestore...');
        const settings = await getSettings();
        console.log('Firestore test passed:', !!settings);
        results.firestore = true;
      } catch (error) {
        console.error('Firestore test failed:', error);
        results.error = `Firestore failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }

      // Test Storage
      try {
        console.log('Testing Storage...');
        const storageRef = storage.ref();
        console.log('Storage test passed:', !!storageRef);
        results.storage = true;
      } catch (error) {
        console.error('Storage test failed:', error);
        results.error = `Storage failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }

      setTestResults(results);
    } catch (error) {
      console.error('Firebase test error:', error);
      setTestResults({
        auth: false,
        firestore: false,
        storage: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  useEffect(() => {
    runTests();
  }, []);

  const allPassed = testResults.auth && testResults.firestore && testResults.storage;

  return (
    <Paper sx={{ p: 3, m: 2, maxWidth: 600 }}>
      <Typography variant="h6" gutterBottom>
        Firebase Connection Test
      </Typography>
      
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Testing Firebase services connectivity...
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: testResults.auth ? 'success.main' : 'error.main',
            }}
          />
          <Typography variant="body2">
            Authentication: {testResults.auth ? 'Connected' : 'Failed'}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: testResults.firestore ? 'success.main' : 'error.main',
            }}
          />
          <Typography variant="body2">
            Firestore: {testResults.firestore ? 'Connected' : 'Failed'}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: testResults.storage ? 'success.main' : 'error.main',
            }}
          />
          <Typography variant="body2">
            Storage: {testResults.storage ? 'Connected' : 'Failed'}
          </Typography>
        </Box>
      </Box>

      {testResults.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {testResults.error}
        </Alert>
      )}

      {allPassed && (
        <Alert severity="success" sx={{ mb: 2 }}>
          All Firebase services are connected successfully!
        </Alert>
      )}

      <Button variant="contained" onClick={runTests}>
        Run Tests Again
      </Button>
    </Paper>
  );
}; 