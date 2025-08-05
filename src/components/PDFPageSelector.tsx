import React from 'react';
import {
  Box,
  Typography,
  IconButton,
  TextField,
  Chip,
  Paper,
  Tooltip,
  LinearProgress,
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  FirstPage,
  LastPage,
  PictureAsPdf,
  Refresh,
} from '@mui/icons-material';
import useStore from '@/store/useStore';

interface PDFPageSelectorProps {
  onPageChange?: (pageNumber: number) => void;
  disabled?: boolean;
}

export const PDFPageSelector: React.FC<PDFPageSelectorProps> = ({
  onPageChange,
  disabled = false,
}) => {
  const {
    pdfPageNumber,
    pdfTotalPages,
    setPdfPageNumber,
    uploadedImage,
    isLoading,
    handlePDFUpload,
  } = useStore();

  // Only show if we have a PDF loaded
  if (!uploadedImage || pdfTotalPages <= 1) {
    return null;
  }

  const handlePageChange = async (newPage: number) => {
    if (newPage < 1 || newPage > pdfTotalPages || newPage === pdfPageNumber || disabled) {
      return;
    }

    setPdfPageNumber(newPage);
    
    if (onPageChange) {
      onPageChange(newPage);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value)) {
      handlePageChange(value);
    }
  };

  const handleRefresh = () => {
    if (onPageChange) {
      onPageChange(pdfPageNumber);
    }
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        mb: 2,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <PictureAsPdf color="primary" sx={{ fontSize: 20 }} />
        <Typography variant="subtitle2" fontWeight="medium">
          PDF Navigation
        </Typography>
        <Chip
          label={`${pdfTotalPages} pages`}
          size="small"
          color="primary"
          variant="outlined"
        />
      </Box>

      {isLoading && (
        <Box sx={{ mb: 2 }}>
          <LinearProgress />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
            Processing PDF page...
          </Typography>
        </Box>
      )}

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {/* First Page */}
        <Tooltip title="First page">
          <span>
            <IconButton
              size="small"
              onClick={() => handlePageChange(1)}
              disabled={pdfPageNumber === 1 || disabled || isLoading}
            >
              <FirstPage />
            </IconButton>
          </span>
        </Tooltip>

        {/* Previous Page */}
        <Tooltip title="Previous page">
          <span>
            <IconButton
              size="small"
              onClick={() => handlePageChange(pdfPageNumber - 1)}
              disabled={pdfPageNumber === 1 || disabled || isLoading}
            >
              <ChevronLeft />
            </IconButton>
          </span>
        </Tooltip>

        {/* Page Input */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Page
          </Typography>
          <TextField
            size="small"
            value={pdfPageNumber}
            onChange={handleInputChange}
            disabled={disabled || isLoading}
            inputProps={{
              min: 1,
              max: pdfTotalPages,
              style: { textAlign: 'center', width: '50px' },
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                height: '32px',
              },
            }}
          />
          <Typography variant="body2" color="text.secondary">
            of {pdfTotalPages}
          </Typography>
        </Box>

        {/* Next Page */}
        <Tooltip title="Next page">
          <span>
            <IconButton
              size="small"
              onClick={() => handlePageChange(pdfPageNumber + 1)}
              disabled={pdfPageNumber === pdfTotalPages || disabled || isLoading}
            >
              <ChevronRight />
            </IconButton>
          </span>
        </Tooltip>

        {/* Last Page */}
        <Tooltip title="Last page">
          <span>
            <IconButton
              size="small"
              onClick={() => handlePageChange(pdfTotalPages)}
              disabled={pdfPageNumber === pdfTotalPages || disabled || isLoading}
            >
              <LastPage />
            </IconButton>
          </span>
        </Tooltip>

        {/* Refresh */}
        <Tooltip title="Refresh current page">
          <span>
            <IconButton
              size="small"
              onClick={handleRefresh}
              disabled={disabled || isLoading}
            >
              <Refresh />
            </IconButton>
          </span>
        </Tooltip>
      </Box>

      {/* Page Preview Info */}
      <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Current: Page {pdfPageNumber}
        </Typography>
        
        {/* Quick Jump Buttons for common pages */}
        {pdfTotalPages > 5 && (
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {[1, Math.ceil(pdfTotalPages / 2), pdfTotalPages].map((page, index) => (
              <Chip
                key={page}
                label={index === 1 ? 'Mid' : page}
                size="small"
                variant={page === pdfPageNumber ? 'filled' : 'outlined'}
                color={page === pdfPageNumber ? 'primary' : 'default'}
                onClick={() => handlePageChange(page)}
                disabled={disabled || isLoading}
                sx={{ 
                  cursor: 'pointer',
                  minWidth: '40px',
                  height: '24px',
                  fontSize: '0.7rem',
                }}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* Keyboard Shortcuts Info */}
      <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
        💡 Tip: Use arrow keys ← → to navigate pages quickly
      </Typography>
    </Paper>
  );
};

export default PDFPageSelector;