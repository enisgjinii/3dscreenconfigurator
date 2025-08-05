import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  LinearProgress,
  Paper,
  Chip,
  Alert,
  Collapse,
  IconButton,
} from '@mui/material';
import {
  PictureAsPdf,
  CheckCircle,
  Error,
  Warning,
  Info,
  ExpandMore,
  ExpandLess,
  Timer,
  Memory,
  PhotoSizeSelectLarge,
} from '@mui/icons-material';
import useStore from '@/store/useStore';

interface PDFProcessingStatusProps {
  fileName?: string;
  fileSize?: number;
}

export const PDFProcessingStatus: React.FC<PDFProcessingStatusProps> = ({
  fileName,
  fileSize,
}) => {
  const { isLoading, pdfPageNumber, pdfTotalPages, uploadedImage } = useStore();
  const [expanded, setExpanded] = useState(false);
  const [processingTime, setProcessingTime] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);

  // Track processing time
  useEffect(() => {
    if (isLoading && !startTime) {
      setStartTime(Date.now());
      setProcessingTime(0);
    } else if (!isLoading && startTime) {
      setProcessingTime(Date.now() - startTime);
      setStartTime(null);
    }
  }, [isLoading, startTime]);

  // Update processing time while loading
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading && startTime) {
      interval = setInterval(() => {
        setProcessingTime(Date.now() - startTime);
      }, 100);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading, startTime]);

  // Don't show if no PDF is being processed
  if (!isLoading && !uploadedImage) {
    return null;
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatTime = (ms: number): string => {
    if (ms < 1000) return `${ms.toFixed(0)}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  const getStatusColor = () => {
    if (isLoading) return 'primary';
    if (uploadedImage) return 'success';
    return 'default';
  };

  const getStatusIcon = () => {
    if (isLoading) return <Timer />;
    if (uploadedImage) return <CheckCircle />;
    return <PictureAsPdf />;
  };

  const getStatusText = () => {
    if (isLoading) return 'Processing PDF...';
    if (uploadedImage) return 'PDF Processed Successfully';
    return 'Ready to Process PDF';
  };

  return (
    <Paper
      elevation={2}
      sx={{
        mb: 2,
        overflow: 'hidden',
        border: '1px solid',
        borderColor: isLoading ? 'primary.main' : uploadedImage ? 'success.main' : 'divider',
      }}
    >
      {/* Main Status Bar */}
      <Box
        sx={{
          p: 2,
          bgcolor: isLoading ? 'primary.50' : uploadedImage ? 'success.50' : 'background.paper',
          cursor: fileName ? 'pointer' : 'default',
        }}
        onClick={() => fileName && setExpanded(!expanded)}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          {getStatusIcon()}
          <Typography variant="subtitle2" fontWeight="medium" sx={{ flexGrow: 1 }}>
            {getStatusText()}
          </Typography>
          
          {pdfTotalPages > 1 && (
            <Chip
              label={`Page ${pdfPageNumber}/${pdfTotalPages}`}
              size="small"
              color={getStatusColor()}
              variant="outlined"
            />
          )}
          
          {fileName && (
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}>
              {expanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          )}
        </Box>

        {/* Progress Bar */}
        {isLoading && (
          <Box sx={{ mb: 1 }}>
            <LinearProgress 
              color="primary" 
              sx={{ 
                height: 6, 
                borderRadius: 3,
                bgcolor: 'rgba(0,0,0,0.1)',
              }} 
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Processing page {pdfPageNumber}...
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatTime(processingTime)}
              </Typography>
            </Box>
          </Box>
        )}

        {/* Success Summary */}
        {!isLoading && uploadedImage && (
          <Alert 
            severity="success" 
            sx={{ 
              py: 0.5,
              '& .MuiAlert-message': { py: 0 }
            }}
          >
            <Typography variant="caption">
              PDF page rendered successfully in {formatTime(processingTime)}
            </Typography>
          </Alert>
        )}
      </Box>

      {/* Expanded Details */}
      <Collapse in={expanded}>
        <Box sx={{ p: 2, pt: 0, bgcolor: 'background.paper' }}>
          {fileName && (
            <>
              <Typography variant="body2" fontWeight="medium" gutterBottom>
                File Details
              </Typography>
              
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 2 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Filename
                  </Typography>
                  <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>
                    {fileName}
                  </Typography>
                </Box>
                
                {fileSize && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      File Size
                    </Typography>
                    <Typography variant="body2">
                      {formatFileSize(fileSize)}
                    </Typography>
                  </Box>
                )}
                
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Total Pages
                  </Typography>
                  <Typography variant="body2">
                    {pdfTotalPages}
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Current Page
                  </Typography>
                  <Typography variant="body2">
                    {pdfPageNumber}
                  </Typography>
                </Box>
              </Box>
            </>
          )}

          {/* Processing Stats */}
          {!isLoading && uploadedImage && (
            <>
              <Typography variant="body2" fontWeight="medium" gutterBottom>
                Processing Stats
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip
                  icon={<Timer />}
                  label={`${formatTime(processingTime)}`}
                  size="small"
                  variant="outlined"
                  color="primary"
                />
                <Chip
                  icon={<PhotoSizeSelectLarge />}
                  label="High Quality"
                  size="small"
                  variant="outlined"
                  color="secondary"
                />
                <Chip
                  icon={<CheckCircle />}
                  label="Optimized"
                  size="small"
                  variant="outlined"
                  color="success"
                />
              </Box>
            </>
          )}

          {/* Tips */}
          <Box sx={{ mt: 2, p: 1.5, bgcolor: 'action.hover', borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
              💡 PDF Processing Tips:
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              • Complex PDFs may take longer to process
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              • Use page navigation to switch between pages
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              • Higher quality settings improve texture detail
            </Typography>
          </Box>
        </Box>
      </Collapse>
    </Paper>
  );
};

export default PDFProcessingStatus;