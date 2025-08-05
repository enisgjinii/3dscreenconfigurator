import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Link,
} from '@mui/material';
import {
  ExpandMore,
  Error,
  Warning,
  Info,
  CheckCircle,
  BugReport,
  Speed,
  Memory,
  NetworkCheck,
  FilePresent,
  Settings,
  Help,
} from '@mui/icons-material';

interface PDFTroubleshootingGuideProps {
  show?: boolean;
  onClose?: () => void;
}

const troubleshootingData = [
  {
    category: 'Common Issues',
    icon: <Error color="error" />,
    items: [
      {
        problem: 'PDF fails to load or shows error message',
        solutions: [
          'Check if the PDF file is corrupted by opening it in another PDF viewer',
          'Try reducing the PDF file size (compress the PDF)',
          'Ensure the PDF is not password-protected',
          'Convert complex PDFs to simpler formats using online tools',
        ],
        severity: 'error' as const,
      },
      {
        problem: 'PDF processing is very slow',
        solutions: [
          'Reduce the quality setting to "Medium" or "Low"',
          'Use PDFs with fewer complex elements (images, vectors)',
          'Try processing individual pages instead of large documents',
          'Close other browser tabs to free up memory',
        ],
        severity: 'warning' as const,
      },
      {
        problem: 'PDF texture appears blurry or pixelated',
        solutions: [
          'Increase the quality setting to "High" or "Ultra"',
          'Ensure the original PDF has high resolution',
          'Try converting the PDF to a high-resolution image first',
          'Check if the 3D model supports high-resolution textures',
        ],
        severity: 'info' as const,
      },
    ],
  },
  {
    category: 'Performance Optimization',
    icon: <Speed color="primary" />,
    items: [
      {
        problem: 'How to improve PDF processing speed',
        solutions: [
          'Use "Low" or "Medium" quality for quick previews',
          'Process single pages instead of entire documents',
          'Ensure stable internet connection for PDF.js worker',
          'Close unnecessary browser tabs and applications',
          'Use modern browsers (Chrome, Firefox, Safari)',
        ],
        severity: 'info' as const,
      },
      {
        problem: 'Memory usage is too high',
        solutions: [
          'Reduce quality settings for large PDFs',
          'Process pages individually rather than in batches',
          'Clear browser cache and restart if needed',
          'Use PDFs with smaller file sizes when possible',
        ],
        severity: 'warning' as const,
      },
    ],
  },
  {
    category: 'Quality & Compatibility',
    icon: <CheckCircle color="success" />,
    items: [
      {
        problem: 'Best practices for PDF textures',
        solutions: [
          'Use PDFs with vector graphics for best scaling',
          'Ensure PDFs have appropriate aspect ratios for your 3D model',
          'Test with "High" quality first, then adjust as needed',
          'Use PDFs with minimal transparency for better performance',
          'Consider converting complex PDFs to images for better compatibility',
        ],
        severity: 'info' as const,
      },
      {
        problem: 'Supported PDF features',
        solutions: [
          '✅ Text, images, and basic vector graphics',
          '✅ Standard fonts and embedded fonts',
          '✅ Basic annotations and forms',
          '❌ Complex interactive elements',
          '❌ 3D objects and multimedia content',
          '❌ Password-protected or encrypted PDFs',
        ],
        severity: 'info' as const,
      },
    ],
  },
  {
    category: 'Technical Issues',
    icon: <BugReport color="secondary" />,
    items: [
      {
        problem: 'Browser compatibility issues',
        solutions: [
          'Use latest versions of Chrome, Firefox, or Safari',
          'Enable JavaScript and WebGL in browser settings',
          'Clear browser cache and cookies',
          'Disable browser extensions that might interfere',
          'Try incognito/private browsing mode',
        ],
        severity: 'warning' as const,
      },
      {
        problem: 'Network-related errors',
        solutions: [
          'Check internet connection stability',
          'Try refreshing the page',
          'Disable VPN or proxy if using one',
          'Check if firewall is blocking PDF.js worker',
          'Try using a different network connection',
        ],
        severity: 'error' as const,
      },
    ],
  },
];

const qualityGuide = [
  {
    quality: 'Low',
    description: 'Fast processing, basic quality',
    useCase: 'Quick previews, simple PDFs',
    processingTime: '< 1 second',
    memoryUsage: 'Low',
    color: 'default' as const,
  },
  {
    quality: 'Medium',
    description: 'Balanced quality and speed',
    useCase: 'Most general use cases',
    processingTime: '1-3 seconds',
    memoryUsage: 'Medium',
    color: 'primary' as const,
  },
  {
    quality: 'High',
    description: 'Good quality for 3D textures',
    useCase: 'Professional presentations',
    processingTime: '3-8 seconds',
    memoryUsage: 'High',
    color: 'secondary' as const,
  },
  {
    quality: 'Ultra',
    description: 'Maximum quality, slow processing',
    useCase: 'High-end visualizations',
    processingTime: '8+ seconds',
    memoryUsage: 'Very High',
    color: 'warning' as const,
  },
];

export const PDFTroubleshootingGuide: React.FC<PDFTroubleshootingGuideProps> = ({
  show = true,
  onClose,
}) => {
  const [expandedCategory, setExpandedCategory] = useState<string | false>(false);

  if (!show) return null;

  const handleCategoryChange = (category: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedCategory(isExpanded ? category : false);
  };

  const getSeverityIcon = (severity: 'error' | 'warning' | 'info') => {
    switch (severity) {
      case 'error': return <Error color="error" />;
      case 'warning': return <Warning color="warning" />;
      case 'info': return <Info color="info" />;
      default: return <Info color="info" />;
    }
  };

  return (
    <Paper elevation={2} sx={{ mb: 2, overflow: 'hidden' }}>
      <Box sx={{ p: 2, bgcolor: 'primary.50', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Help color="primary" />
          <Typography variant="h6" fontWeight="bold">
            PDF Processing Guide
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Troubleshooting tips and best practices for PDF texture processing
        </Typography>
      </Box>

      {/* Quality Settings Guide */}
      <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
          Quality Settings Guide
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 1 }}>
          {qualityGuide.map((guide) => (
            <Paper
              key={guide.quality}
              variant="outlined"
              sx={{ p: 1.5, bgcolor: 'action.hover' }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Chip
                  label={guide.quality}
                  size="small"
                  color={guide.color}
                  variant="filled"
                />
                <Typography variant="body2" fontWeight="medium">
                  {guide.description}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                <strong>Use for:</strong> {guide.useCase}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                <strong>Time:</strong> {guide.processingTime} | <strong>Memory:</strong> {guide.memoryUsage}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>

      {/* Troubleshooting Sections */}
      {troubleshootingData.map((category) => (
        <Accordion
          key={category.category}
          expanded={expandedCategory === category.category}
          onChange={handleCategoryChange(category.category)}
        >
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {category.icon}
              <Typography variant="subtitle2" fontWeight="medium">
                {category.category}
              </Typography>
              <Chip
                label={category.items.length}
                size="small"
                variant="outlined"
                color="default"
              />
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            {category.items.map((item, index) => (
              <Alert
                key={index}
                severity={item.severity}
                sx={{ mb: 2 }}
                icon={getSeverityIcon(item.severity)}
              >
                <Typography variant="body2" fontWeight="medium" gutterBottom>
                  {item.problem}
                </Typography>
                <List dense sx={{ mt: 1 }}>
                  {item.solutions.map((solution, solutionIndex) => (
                    <ListItem key={solutionIndex} sx={{ py: 0.5, pl: 0 }}>
                      <ListItemIcon sx={{ minWidth: 20 }}>
                        <CheckCircle sx={{ fontSize: 16 }} color="action" />
                      </ListItemIcon>
                      <ListItemText
                        primary={solution}
                        primaryTypographyProps={{
                          variant: 'body2',
                          color: 'text.secondary',
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Alert>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}

      {/* Additional Resources */}
      <Box sx={{ p: 2, bgcolor: 'action.hover', borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
          Additional Resources
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<FilePresent />}
            href="https://mozilla.github.io/pdf.js/"
            target="_blank"
            rel="noopener noreferrer"
          >
            PDF.js Documentation
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<Settings />}
            onClick={() => {
              console.log('Browser info:', {
                userAgent: navigator.userAgent,
                webGL: !!window.WebGLRenderingContext,
                memory: (performance as any).memory,
              });
            }}
          >
            System Info
          </Button>
        </Box>
        
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
          💡 <strong>Pro Tip:</strong> For best results, use high-resolution PDFs with vector graphics and minimal complexity.
        </Typography>
      </Box>

      {onClose && (
        <Box sx={{ p: 1, textAlign: 'right', borderTop: '1px solid', borderColor: 'divider' }}>
          <Button size="small" onClick={onClose}>
            Close Guide
          </Button>
        </Box>
      )}
    </Paper>
  );
};

export default PDFTroubleshootingGuide;