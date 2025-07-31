import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Switch,
  FormControlLabel,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  Divider,
  Alert,
  Grid,
  Card,
  CardContent,
  CardActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tooltip,
} from '@mui/material';
import {
  Delete,
  Edit,
  Visibility,
  VisibilityOff,
  Add,
  Save,
  Cancel,
  Settings,
  ExpandMore,
  Info,
  Warning,
} from '@mui/icons-material';
import { useAdminStore, ModelData } from '@/store/adminStore';
import { enqueueSnackbar } from 'notistack';

export const AdminPanel: React.FC = () => {
  const {
    models,
    settings,
    isAdminPanelOpen,
    closeAdminPanel,
    addModel,
    updateModel,
    deleteModel,
    toggleModelActive,
    updateSettings,
  } = useAdminStore();

  const [newModel, setNewModel] = useState<Partial<ModelData>>({
    name: '',
    value: '',
    modelPath: '',
    requiredDimensions: { width: 1024, height: 1024 },
    isActive: true,
    description: '',
    allowCameraControls: true,
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const handleSaveModel = () => {
    if (newModel.name && newModel.value && newModel.modelPath) {
      const model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'> = {
        name: newModel.name,
        value: newModel.value,
        modelPath: newModel.modelPath,
        requiredDimensions: newModel.requiredDimensions || { width: 1024, height: 1024 },
        isActive: newModel.isActive ?? true,
        description: newModel.description || '',
        category: newModel.category || '',
        allowCameraControls: newModel.allowCameraControls ?? true,
      };
      addModel(model);
      setNewModel({
        name: '',
        value: '',
        modelPath: '',
        requiredDimensions: { width: 1024, height: 1024 },
        isActive: true,
        description: '',
        allowCameraControls: true,
      });
      setShowAddForm(false);
      enqueueSnackbar('Model added successfully!', { variant: 'success' });
    }
  };

  const handleDeleteModel = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteModel(id);
      enqueueSnackbar('Model deleted successfully!', { variant: 'success' });
    }
  };

  const activeModels = models.filter(model => model.isActive);
  const inactiveModels = models.filter(model => !model.isActive);

  return (
    <Dialog
      open={isAdminPanelOpen}
      onClose={closeAdminPanel}
      maxWidth="lg"
      fullWidth
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <Settings />
          <Typography variant="h6">Admin Panel</Typography>
          <Box flexGrow={1} />
          <Chip 
            label={`${activeModels.length} Active`} 
            color="success" 
            size="small"
          />
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box display="flex" gap={3}>
          {/* Models Management */}
          <Box flex={1}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6">
                    Models Management
                  </Typography>
                  <Button
                    startIcon={<Add />}
                    variant="contained"
                    onClick={() => setShowAddForm(!showAddForm)}
                    size="small"
                  >
                    {showAddForm ? 'Cancel' : 'Add Model'}
                  </Button>
                </Box>

                {/* Add New Model Form */}
                {showAddForm && (
                  <Card sx={{ mb: 3, p: 2, bgcolor: 'grey.50' }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Add New Model
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={2}>
                      <Box display="flex" gap={2}>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Model Name"
                            value={newModel.name}
                            onChange={(e) => setNewModel({ ...newModel, name: e.target.value })}
                            size="small"
                          />
                        </Box>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Model Value"
                            value={newModel.value}
                            onChange={(e) => setNewModel({ ...newModel, value: e.target.value })}
                            size="small"
                          />
                        </Box>
                      </Box>
                      
                      <Box display="flex" gap={2}>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Category"
                            value={newModel.category}
                            onChange={(e) => setNewModel({ ...newModel, category: e.target.value })}
                            size="small"
                          />
                        </Box>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Description"
                            value={newModel.description}
                            onChange={(e) => setNewModel({ ...newModel, description: e.target.value })}
                            size="small"
                          />
                        </Box>
                      </Box>
                      
                      <TextField
                        fullWidth
                        label="Model Path"
                        value={newModel.modelPath}
                        onChange={(e) => setNewModel({ ...newModel, modelPath: e.target.value })}
                        size="small"
                        placeholder="/path/to/model.glb"
                      />
                      
                      <Box display="flex" gap={2}>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Required Width"
                            type="number"
                            value={newModel.requiredDimensions?.width || 1920}
                            onChange={(e) => setNewModel({ 
                              ...newModel, 
                              requiredDimensions: { 
                                ...newModel.requiredDimensions, 
                                width: parseInt(e.target.value) || 1920,
                                height: newModel.requiredDimensions?.height || 1080
                              } 
                            })}
                            size="small"
                          />
                        </Box>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Required Height"
                            type="number"
                            value={newModel.requiredDimensions?.height || 1080}
                            onChange={(e) => setNewModel({ 
                              ...newModel, 
                              requiredDimensions: { 
                                ...newModel.requiredDimensions, 
                                width: newModel.requiredDimensions?.width || 1920,
                                height: parseInt(e.target.value) || 1080 
                              } 
                            })}
                            size="small"
                          />
                        </Box>
                      </Box>
                      
                      <FormControlLabel
                        control={
                          <Switch
                            checked={newModel.isActive}
                            onChange={(e) => setNewModel({ ...newModel, isActive: e.target.checked })}
                          />
                        }
                        label="Active"
                      />
                      
                      <FormControlLabel
                        control={
                          <Switch
                            checked={newModel.allowCameraControls}
                            onChange={(e) => setNewModel({ ...newModel, allowCameraControls: e.target.checked })}
                          />
                        }
                        label="Allow Camera Controls"
                      />
                    </Box>
                    <Box display="flex" gap={1} mt={2}>
                      <Button
                        startIcon={<Save />}
                        variant="contained"
                        onClick={handleSaveModel}
                        disabled={!newModel.name || !newModel.value || !newModel.modelPath}
                        size="small"
                      >
                        Save Model
                      </Button>
                      <Button
                        startIcon={<Cancel />}
                        variant="outlined"
                        onClick={() => setShowAddForm(false)}
                        size="small"
                      >
                        Cancel
                      </Button>
                    </Box>
                  </Card>
                )}

                {/* Active Models */}
                <Accordion defaultExpanded>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Active Models ({activeModels.length})
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <List dense>
                      {activeModels.map((model) => (
                        <ListItem key={model.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 1 }}>
                          <ListItemText
                            primary={
                              <Box display="flex" alignItems="center" gap={1}>
                                <Typography variant="subtitle2">
                                  {model.name}
                                </Typography>
                                <Chip label="Active" color="success" size="small" />
                                {model.category && (
                                  <Chip label={model.category} size="small" variant="outlined" />
                                )}
                              </Box>
                            }
                            secondary={
                              <Box>
                                <Typography variant="caption" display="block">
                                  Path: {model.modelPath}
                                </Typography>
                                <Typography variant="caption" display="block">
                                  Size: {model.requiredDimensions.width}×{model.requiredDimensions.height}px
                                </Typography>
                                {model.description && (
                                  <Typography variant="caption" display="block">
                                    {model.description}
                                  </Typography>
                                )}
                              </Box>
                            }
                          />
                          <ListItemSecondaryAction>
                            <Box display="flex" gap={1}>
                              <Tooltip title="Toggle Visibility">
                                <IconButton
                                  onClick={() => toggleModelActive(model.id)}
                                  color="success"
                                  size="small"
                                >
                                  <Visibility />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete Model">
                                <IconButton
                                  onClick={() => handleDeleteModel(model.id, model.name)}
                                  color="error"
                                  size="small"
                                >
                                  <Delete />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </ListItemSecondaryAction>
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>

                {/* Inactive Models */}
                {inactiveModels.length > 0 && (
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        Inactive Models ({inactiveModels.length})
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <List dense>
                        {inactiveModels.map((model) => (
                          <ListItem key={model.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 1 }}>
                            <ListItemText
                              primary={
                                <Box display="flex" alignItems="center" gap={1}>
                                  <Typography variant="subtitle2">
                                    {model.name}
                                  </Typography>
                                  <Chip label="Inactive" color="default" size="small" />
                                  {model.category && (
                                    <Chip label={model.category} size="small" variant="outlined" />
                                  )}
                                </Box>
                              }
                              secondary={
                                <Box>
                                  <Typography variant="caption" display="block">
                                    Path: {model.modelPath}
                                  </Typography>
                                  <Typography variant="caption" display="block">
                                    Size: {model.requiredDimensions.width}×{model.requiredDimensions.height}px
                                  </Typography>
                                </Box>
                              }
                            />
                            <ListItemSecondaryAction>
                              <Box display="flex" gap={1}>
                                <Tooltip title="Activate Model">
                                  <IconButton
                                    onClick={() => toggleModelActive(model.id)}
                                    color="default"
                                    size="small"
                                  >
                                    <VisibilityOff />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete Model">
                                  <IconButton
                                    onClick={() => handleDeleteModel(model.id, model.name)}
                                    color="error"
                                    size="small"
                                  >
                                    <Delete />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                            </ListItemSecondaryAction>
                          </ListItem>
                        ))}
                      </List>
                    </AccordionDetails>
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </Box>

          {/* Settings Panel */}
          <Box display="flex" gap={2}>
            <Box flex={1}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Quick Stats
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Models: {activeModels.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Models: {models.length}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>
        </Box>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={closeAdminPanel}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}; 