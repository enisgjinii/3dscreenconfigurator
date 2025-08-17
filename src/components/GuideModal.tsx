import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Paper,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Info,
  CheckCircle,
  Warning,
  Settings,
  CameraAlt,
  Image,
  Download,
  AdminPanelSettings,
  Help,
  Close,
} from '@mui/icons-material';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
  isAdmin?: boolean;
}

export const GuideModal: React.FC<GuideModalProps> = ({ open, onClose, isAdmin = false }) => {
  const [activeTab, setActiveTab] = React.useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Info color="primary" />
          <Typography variant="h6">
            {isAdmin ? 'Administrator Guide' : 'User Guide'} - 3D Screen Configurator
          </Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange} 
            aria-label="guide tabs"
            variant="scrollable"
            scrollButtons="auto"
            sx={{ px: 2 }}
          >
            <Tab label="Quick Start" />
            <Tab label="Requirements" />
            <Tab label="Controls" />
            {isAdmin && <Tab label="Admin Panel" />}
            <Tab label="Troubleshooting" />
            <Tab label="Examples" />
            <Tab label="Tips" />
          </Tabs>
        </Box>

        <Box sx={{ overflow: 'auto', maxHeight: '60vh', p: 2 }}>
          {/* Quick Start Tab */}
          {activeTab === 0 && (
            <Paper sx={{ p: 2, bgcolor: 'primary.50' }}>
              <Typography variant="h6" gutterBottom>
                🎯 Quick Start {isAdmin ? 'for Administrators' : ''}
              </Typography>
              {isAdmin ? (
                <Box display="flex" flexDirection="column" gap={1}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>1. Access Admin</strong> - Go to `/admin` or add `?admin=1` to URL
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>2. Login</strong> - Enter password (default: `admin123`)
                  </Typography>
                  <Typography variant="body2">
                    <strong>3. Manage</strong> - Use Admin Panel to control models and settings
                  </Typography>
                </Box>
              ) : (
                <Box display="flex" gap={2} flexWrap="wrap">
                  <Chip icon={<Image />} label="1. Choose Model" color="primary" />
                  <Chip icon={<Image />} label="2. Upload Image" color="primary" />
                  <Chip icon={<Download />} label="3. Generate Render" color="primary" />
                </Box>
              )}
            </Paper>
          )}

          {/* Requirements Tab */}
          {activeTab === 1 && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                🖼️ Image Requirements
              </Typography>
              <Typography variant="body2" color="error" sx={{ mb: 2 }}>
                <strong>Important:</strong> Your image must match the exact dimensions shown for each model!
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText 
                    primary="Screen Display" 
                    secondary="1920×1080 pixels" 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText 
                    primary="Table Stand" 
                    secondary="1200×1200 pixels" 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText 
                    primary="Main Panel" 
                    secondary="1920×1080 pixels" 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText 
                    primary="Main Panel" 
                    secondary="1920×1080 pixels" 
                  />
                </ListItem>
              </List>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Supported Formats:</strong> JPEG, PNG, WebP (max 10MB)
              </Typography>
            </Paper>
          )}

          {/* Controls Tab */}
          {activeTab === 2 && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                🎮 {isAdmin ? 'Advanced User Controls' : 'User Controls'}
              </Typography>
              
              {isAdmin && (
                <>
                  <Typography variant="subtitle1" gutterBottom>
                    Camera Controls (Admin Only)
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon><CameraAlt /></ListItemIcon>
                      <ListItemText 
                        primary="Orbit" 
                        secondary="Click and drag to rotate around the model" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CameraAlt /></ListItemIcon>
                      <ListItemText 
                        primary="Zoom" 
                        secondary="Scroll wheel or pinch to zoom in/out" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CameraAlt /></ListItemIcon>
                      <ListItemText 
                        primary="Pan" 
                        secondary="Right-click and drag to move the view" 
                      />
                    </ListItem>
                  </List>
                  <Divider sx={{ my: 2 }} />
                </>
              )}
              
              <Typography variant="subtitle1" gutterBottom>
                Image Adjustments
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon><Settings /></ListItemIcon>
                  <ListItemText 
                    primary="Rotation" 
                    secondary="Rotate your uploaded image" 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Settings /></ListItemIcon>
                  <ListItemText 
                    primary="Scale" 
                    secondary="Resize the image on the model" 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Settings /></ListItemIcon>
                  <ListItemText 
                    primary="Brightness/Contrast/Saturation" 
                    secondary="Adjust image appearance" 
                  />
                </ListItem>
              </List>
            </Paper>
          )}

          {/* Admin Panel Tab */}
          {activeTab === 3 && isAdmin && (
            <>
              <Paper sx={{ p: 2, mb: 2, bgcolor: 'warning.50' }}>
                <Typography variant="h6" gutterBottom>
                  🔧 Admin Panel Features
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemIcon><AdminPanelSettings /></ListItemIcon>
                    <ListItemText 
                      primary="Model Management" 
                      secondary="Add, edit, delete, and control model visibility" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><Settings /></ListItemIcon>
                    <ListItemText 
                      primary="Settings Configuration" 
                      secondary="Control user permissions and app behavior" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><CameraAlt /></ListItemIcon>
                    <ListItemText 
                      primary="Full Camera Controls" 
                      secondary="Complete 3D camera control for precise positioning" 
                    />
                  </ListItem>
                </List>
              </Paper>

              <Paper sx={{ p: 2, bgcolor: 'info.50' }}>
                <Typography variant="h6" gutterBottom>
                  📁 Adding Custom 3D Models
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemIcon><CheckCircle color="info" /></ListItemIcon>
                    <ListItemText 
                      primary="Prepare Your Model" 
                      secondary="Export as GLB/GLTF format, optimize file size (under 5MB)" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><CheckCircle color="info" /></ListItemIcon>
                    <ListItemText 
                      primary="Upload to Project" 
                      secondary="Place .glb file in public/ directory" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><CheckCircle color="info" /></ListItemIcon>
                    <ListItemText 
                      primary="Add to Admin Panel" 
                      secondary="Set path: /YourModel.glb and configure settings" 
                    />
                  </ListItem>
                </List>
              </Paper>
            </>
          )}

          {/* Troubleshooting Tab */}
          {activeTab === (isAdmin ? 4 : 3) && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                🔍 Common Issues
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon><Warning color="warning" /></ListItemIcon>
                  <ListItemText 
                    primary="Image dimensions don't match" 
                    secondary="Check exact pixel dimensions and resize your image" 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Warning color="warning" /></ListItemIcon>
                  <ListItemText 
                    primary="3D model not loading" 
                    secondary="Verify .glb file is in public folder and path is correct" 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Warning color="warning" /></ListItemIcon>
                  <ListItemText 
                    primary="Camera controls not working" 
                    secondary="Make sure you're logged in as admin and controls are enabled" 
                  />
                </ListItem>
              </List>
            </Paper>
          )}

          {/* Examples Tab */}
          {activeTab === (isAdmin ? 5 : 4) && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                🎯 Workflow Examples
              </Typography>
              
              <Typography variant="subtitle1" gutterBottom>
                Creating a Product Display
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText primary="Select 'Screen Display' model" />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText primary="Upload a 1920×1080 product image" />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText primary="Adjust brightness/contrast as needed" />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText primary="Choose 'Studio' lighting preset" />
                </ListItem>
                <ListItem>
                  <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                  <ListItemText primary="Generate and download render" />
                </ListItem>
              </List>

              {isAdmin && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle1" gutterBottom>
                    Admin Quality Control
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                      <ListItemText primary="Access admin mode (/admin)" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                      <ListItemText primary="Review all models and settings" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                      <ListItemText primary="Test with sample images" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                      <ListItemText primary="Adjust visibility settings" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                      <ListItemText primary="Configure user permissions" />
                    </ListItem>
                  </List>
                </>
              )}
            </Paper>
          )}

          {/* Tips Tab */}
          {activeTab === (isAdmin ? 6 : 5) && (
            <>
              <Paper sx={{ p: 2, mb: 2, bgcolor: 'info.50' }}>
                <Typography variant="h6" gutterBottom>
                  💡 Tips
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemIcon><CheckCircle color="info" /></ListItemIcon>
                    <ListItemText 
                      primary="Use high-resolution images (300 DPI recommended)" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><CheckCircle color="info" /></ListItemIcon>
                    <ListItemText 
                      primary="Test with different lighting presets for best results" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><CheckCircle color="info" /></ListItemIcon>
                    <ListItemText 
                      primary="Keep 3D model files under 5MB for web performance" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon><CheckCircle color="info" /></ListItemIcon>
                    <ListItemText 
                      primary="Use PNG format for best export quality" 
                    />
                  </ListItem>
                </List>
              </Paper>

              <Paper sx={{ p: 2, bgcolor: 'success.50' }}>
                <Typography variant="h6" gutterBottom>
                  🔐 Security & Privacy
                </Typography>
                <Typography variant="body2">
                  This app runs entirely in your browser with no backend requirements. 
                  All data is stored locally and no information is sent to external servers. 
                  Your images and settings remain private and secure.
                </Typography>
              </Paper>
            </>
          )}
        </Box>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose} startIcon={<Close />}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};
