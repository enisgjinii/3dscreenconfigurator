import React from 'react';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Tooltip,
  Paper,
} from '@mui/material';
import {
  Speed,
  HighQuality,
  PhotoSizeSelectLarge,
  AutoAwesome,
} from '@mui/icons-material';

interface PDFQualitySelectorProps {
  quality: 'low' | 'medium' | 'high' | 'ultra';
  onQualityChange: (quality: 'low' | 'medium' | 'high' | 'ultra') => void;
  disabled?: boolean;
}

const qualityOptions = [
  {
    value: 'low' as const,
    label: 'Low Quality',
    description: 'Fast processing, smaller file size',
    icon: <Speed />,
    color: 'default' as const,
    scale: '1.0x',
    processingTime: 'Fast',
  },
  {
    value: 'medium' as const,
    label: 'Medium Quality',
    description: 'Balanced quality and speed',
    icon: <HighQuality />,
    color: 'primary' as const,
    scale: '1.5x',
    processingTime: 'Medium',
  },
  {
    value: 'high' as const,
    label: 'High Quality',
    description: 'Good quality for most 3D models',
    icon: <PhotoSizeSelectLarge />,
    color: 'secondary' as const,
    scale: '2.0x',
    processingTime: 'Slow',
  },
  {
    value: 'ultra' as const,
    label: 'Ultra Quality',
    description: 'Maximum quality, slower processing',
    icon: <AutoAwesome />,
    color: 'warning' as const,
    scale: '3.0x',
    processingTime: 'Very Slow',
  },
];

export const PDFQualitySelector: React.FC<PDFQualitySelectorProps> = ({
  quality,
  onQualityChange,
  disabled = false,
}) => {
  const selectedOption = qualityOptions.find(option => option.value === quality);

  return (
    <Paper
      elevation={1}
      sx={{
        p: 2,
        mb: 2,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="subtitle2" fontWeight="medium" gutterBottom>
        PDF Processing Quality
      </Typography>

      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Quality Level</InputLabel>
        <Select
          value={quality}
          onChange={(e) => onQualityChange(e.target.value as any)}
          label="Quality Level"
          disabled={disabled}
        >
          {qualityOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
                {option.icon}
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" fontWeight="medium">
                    {option.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {option.description}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
                  <Chip
                    label={option.scale}
                    size="small"
                    color={option.color}
                    variant="outlined"
                  />
                  <Typography variant="caption" color="text.secondary">
                    {option.processingTime}
                  </Typography>
                </Box>
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Current Selection Info */}
      {selectedOption && (
        <Box
          sx={{
            p: 1.5,
            bgcolor: 'action.hover',
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            {selectedOption.icon}
            <Typography variant="body2" fontWeight="medium">
              {selectedOption.label}
            </Typography>
            <Chip
              label={selectedOption.scale}
              size="small"
              color={selectedOption.color}
              variant="filled"
            />
          </Box>
          
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
            {selectedOption.description}
          </Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              Processing Speed: {selectedOption.processingTime}
            </Typography>
            
            <Tooltip title="Higher quality means better texture detail but slower processing">
              <Typography variant="caption" color="primary.main" sx={{ cursor: 'help' }}>
                ℹ️ Quality Guide
              </Typography>
            </Tooltip>
          </Box>
        </Box>
      )}

      {/* Quality Recommendations */}
      <Box sx={{ mt: 2 }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
          💡 Recommendations:
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
          • Use <strong>High</strong> for most 3D models
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
          • Use <strong>Ultra</strong> for detailed presentations
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
          • Use <strong>Medium</strong> for quick previews
        </Typography>
      </Box>
    </Paper>
  );
};

export default PDFQualitySelector;