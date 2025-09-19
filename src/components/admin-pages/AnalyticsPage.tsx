import React from 'react';
import {
  Box,
  Typography,
} from '@mui/material';
import {
  BarChart,
  TrendingUp,
} from '@mui/icons-material';

export const AnalyticsPage: React.FC = () => {
  return (
    <Box>
      {/* Analytics Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: '#111827',
            mb: 2,
            fontSize: '28px',
          }}
        >
          Analytics & Insights
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: '#6b7280',
            fontSize: '16px',
          }}
        >
          Advanced analytics and reporting features are currently in development.
        </Typography>
      </Box>

      {/* In Progress Placeholder */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
          py: 8,
        }}
      >
        <Box
          sx={{
            width: 120,
            height: 120,
            borderRadius: 3,
            bgcolor: '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 4,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          }}
        >
          <BarChart sx={{ fontSize: 60, color: '#9ca3af' }} />
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: '#111827',
            mb: 2,
            fontSize: '24px',
          }}
        >
          Analytics Coming Soon
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: '#6b7280',
            mb: 4,
            maxWidth: 500,
            fontSize: '16px',
            lineHeight: 1.6,
          }}
        >
          We're currently developing advanced analytics and reporting features.
          This will include usage statistics, performance metrics, user behavior analysis,
          and detailed insights to help you better understand your 3D Studio usage.
        </Typography>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            p: 3,
            bgcolor: '#f0f9ff',
            borderRadius: 2,
            border: '1px solid #0ea5e9',
            maxWidth: 400,
          }}
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: 1,
              bgcolor: '#0ea5e9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <TrendingUp sx={{ fontSize: 18, color: '#ffffff' }} />
          </Box>
          <Box sx={{ textAlign: 'left' }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 600,
                color: '#0c4a6e',
                mb: 0.5,
              }}
            >
              In Progress
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#0369a1',
                fontSize: '14px',
              }}
            >
              Expected completion: Q2 2025
            </Typography>
          </Box>
        </Box>

        <Typography
          variant="caption"
          sx={{
            color: '#9ca3af',
            mt: 4,
            fontSize: '12px',
          }}
        >
          Stay tuned for updates on our analytics dashboard
        </Typography>
      </Box>
    </Box>
  );
};
