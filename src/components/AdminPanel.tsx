import React, { useState, useEffect } from 'react';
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
  Paper,
} from '@mui/material';
import {
  Delete,
  Edit,
  Add,
  Save,
  Cancel,
  Settings,
  ExpandMore,
  Info,
  Warning,
  ViewList,
  CloudUpload,
  Folder,
  Download,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import type { ModelData } from '@/lib/database';
import { enqueueSnackbar } from 'notistack';
import useStore from '@/store/useStore';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
// Firebase removed in favor of local models; model upload will be local path entry for now

// Utility function to extract mesh names from a GLTF scene
const extractMeshNames = (scene: THREE.Object3D): string[] => {
  const meshNames: string[] = [];
  
  scene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      meshNames.push(child.name || 'Unnamed Mesh');
    }
  });
  
  return meshNames;
};

// Component to handle GLTF loading and mesh extraction
const MeshExtractor: React.FC<{ modelPath: string; onMeshesExtracted: (meshes: string[]) => void }> = ({ 
  modelPath, 
  onMeshesExtracted 
}) => {
  const gltf = useGLTF(modelPath);
  
  useEffect(() => {
    if (gltf && gltf.scene) {
      const meshNames = extractMeshNames(gltf.scene);
      onMeshesExtracted(meshNames);
    }
  }, [gltf, onMeshesExtracted]);
  
  return null; // This component doesn't render anything
};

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
    setModelVisibility,
  } = useAdminStore();

  const { selectedModel } = useStore();
  const [meshNames, setMeshNames] = useState<string[]>([]);
  const [isLoadingMeshes, setIsLoadingMeshes] = useState(false);
  const [isUploadingModel, setIsUploadingModel] = useState(false);
  const [uploadedModelUrl, setUploadedModelUrl] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ id: string; name: string; filename: string; size: number; uploadedAt: any; isChunked: boolean }>>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);

  // Handle mesh extraction
  const handleMeshesExtracted = (meshes: string[]) => {
    setMeshNames(meshes);
    setIsLoadingMeshes(false);
  };

  // Reset mesh names when selected model changes
  useEffect(() => {
    if (selectedModel && selectedModel.modelPath) {
      setIsLoadingMeshes(true);
      setMeshNames([]);
    } else {
      setMeshNames([]);
      setIsLoadingMeshes(false);
    }
  }, [selectedModel]);

  // File manager removed (no Firebase storage)

  const [newModel, setNewModel] = useState<Partial<ModelData>>({
    name: '',
    value: '',
    modelPath: '',
    requiredDimensions: { width: 1024, height: 1024 },
    visibleToUsers: true,
    description: '',
    category: '',
    allowCameraControls: true,
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingModel, setEditingModel] = useState<ModelData | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);

  // Local: admin can paste or type a model path served from /public
  const handleModelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.glb') && !file.name.toLowerCase().endsWith('.gltf')) {
      enqueueSnackbar('Select a .glb or .gltf file', { variant: 'error' });
      return;
    }
    // Note: in a static app we cannot persist this; suggest placing file under /public and use path
    enqueueSnackbar('Place the file in /public and set the path below.', { variant: 'info' });
  };

  // File manager removed (no Firestore storage)
  const handleDeleteFile = async (_fileId: string) => {
    enqueueSnackbar('Remote file deletion not supported in local mode.', { variant: 'info' });
  };

  // Check and fix missing models
  const handleCheckMissingModels = async () => {
    // In local mode, we simply check that model paths look like /something.glb
    const missing: string[] = [];
    for (const m of models) {
      if (!m.modelPath || !m.modelPath.startsWith('/')) missing.push(m.name);
    }
    if (missing.length) {
      enqueueSnackbar(`Models with invalid path: ${missing.join(', ')}`, { variant: 'warning' });
    } else {
      enqueueSnackbar('All model paths look valid.', { variant: 'success' });
    }
  };

  const handleSaveModel = () => {
    if (newModel.name && newModel.value && newModel.modelPath) {
      const model: Omit<ModelData, 'id' | 'createdAt' | 'updatedAt'> = {
        name: newModel.name,
        value: newModel.value,
        modelPath: newModel.modelPath,
        requiredDimensions: newModel.requiredDimensions || { width: 1024, height: 1024 },
        visibleToUsers: newModel.visibleToUsers ?? true,
        description: newModel.description || '',
        category: newModel.category || '',
        allowCameraControls: newModel.allowCameraControls ?? true,
      };
      addModel(model).then(() => {
        // Force refresh data after adding model
        useAdminStore.getState().refreshData();
      });
      setNewModel({
        name: '',
        value: '',
        modelPath: '',
        requiredDimensions: { width: 1024, height: 1024 },
        visibleToUsers: true,
        description: '',
        category: '',
        allowCameraControls: true,
      });
      setShowAddForm(false);
      setUploadedModelUrl('');
      enqueueSnackbar('Model added successfully!', { variant: 'success' });
    }
  };

  const handleDeleteModel = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteModel(id);
      enqueueSnackbar('Model deleted successfully!', { variant: 'success' });
    }
  };

  const handleEditModel = (model: ModelData) => {
    setEditingModel(model);
    setShowEditForm(true);
  };

  const handleSaveEdit = () => {
    if (editingModel && editingModel.name && editingModel.value && editingModel.modelPath) {
      updateModel(editingModel.id, editingModel);
      setEditingModel(null);
      setShowEditForm(false);
      enqueueSnackbar('Model updated successfully!', { variant: 'success' });
    }
  };

  const handleCancelEdit = () => {
    setEditingModel(null);
    setShowEditForm(false);
  };

  const allModels = models;

  return (
    <Dialog
      open={isAdminPanelOpen}
      onClose={closeAdminPanel}
      maxWidth="lg"
      fullWidth
    >
      <DialogTitle sx={{ p: 0 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ p: 2, background: (t) => t.palette.grey[100], borderBottom: (t) => `1px solid ${t.palette.divider}` }}>
          <Box display="flex" alignItems="center" gap={1}>
            <Settings />
            <Typography variant="h6">Admin Panel</Typography>
            <Chip label={`${allModels.length} Models`} color="primary" size="small" />
          </Box>
          <Box display="flex" gap={1}>
            <Button size="small" variant="outlined" onClick={handleCheckMissingModels}>Check Models</Button>
            <Button size="small" variant="contained" color="error" onClick={closeAdminPanel}>Close</Button>
          </Box>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box display="flex" gap={3}>
          {/* Models Management */}
          <Box flex={1}>
            <Card variant="outlined">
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
                  <Card sx={{ mb: 3, p: 2, bgcolor: 'grey.50', border: (t) => `1px dashed ${t.palette.divider}` }}>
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
                      
                      {/* GLB File Upload Section */}
                      <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    GLB/GLTF Model Path
                  </Typography>
                  <Alert severity="info" sx={{ mb: 2 }}>
                    Place your .glb/.gltf file in the public folder and enter its path (e.g. /MyModel.glb).
                  </Alert>
                        <Box display="flex" gap={2} alignItems="center">
                          <Button
                            component="label"
                            variant="outlined"
                            startIcon={<CloudUpload />}
                            disabled={isUploadingModel}
                            sx={{ minWidth: 200 }}
                          >
                            {isUploadingModel ? 'Uploading...' : 'Choose GLB File'}
                            <input
                              type="file"
                              hidden
                              accept=".glb,.gltf"
                              onChange={handleModelUpload}
                            />
                          </Button>
                          {uploadedModelUrl && (
                            <Chip 
                              label="Uploaded ✓" 
                              color="success" 
                              size="small"
                            />
                          )}
                        </Box>
                  
                      </Box>
                      
                      <TextField
                        fullWidth
                        label="Model Path (Auto-filled from upload)"
                        value={newModel.modelPath}
                        onChange={(e) => setNewModel({ ...newModel, modelPath: e.target.value })}
                        size="small"
                        placeholder="Will be auto-filled when you upload a GLB file"
                        disabled={!!uploadedModelUrl}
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
                      
                      <Box display="flex" gap={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={newModel.visibleToUsers ?? true}
                              onChange={(e) => setNewModel({ ...newModel, visibleToUsers: e.target.checked })}
                            />
                          }
                          label="Visible to Users"
                        />
                        <FormControlLabel
                          control={
                            <Switch
                              checked={newModel.allowCameraControls ?? true}
                              onChange={(e) => setNewModel({ ...newModel, allowCameraControls: e.target.checked })}
                            />
                          }
                          label="Allow Camera Controls"
                        />
                      </Box>
                      
                      <Box display="flex" gap={1}>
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
                    </Box>
                  </Card>
                )}

                {/* Edit Model Form */}
                {showEditForm && editingModel && (
                  <Card sx={{ mb: 3, p: 2, bgcolor: 'blue.50' }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Edit Model: {editingModel.name}
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={2}>
                      <Box display="flex" gap={2}>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Model Name"
                            value={editingModel.name}
                            onChange={(e) => setEditingModel({ ...editingModel, name: e.target.value })}
                            size="small"
                          />
                        </Box>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Model Value"
                            value={editingModel.value}
                            onChange={(e) => setEditingModel({ ...editingModel, value: e.target.value })}
                            size="small"
                          />
                        </Box>
                      </Box>
                      
                      <Box display="flex" gap={2}>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Category"
                            value={editingModel.category || ''}
                            onChange={(e) => setEditingModel({ ...editingModel, category: e.target.value })}
                            size="small"
                          />
                        </Box>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Description"
                            value={editingModel.description || ''}
                            onChange={(e) => setEditingModel({ ...editingModel, description: e.target.value })}
                            size="small"
                          />
                        </Box>
                      </Box>
                      
                      <TextField
                        fullWidth
                        label="Model Path"
                        value={editingModel.modelPath}
                        onChange={(e) => setEditingModel({ ...editingModel, modelPath: e.target.value })}
                        size="small"
                      />
                      
                      <Box display="flex" gap={2}>
                        <Box flex={1}>
                          <TextField
                            fullWidth
                            label="Required Width"
                            type="number"
                            value={editingModel.requiredDimensions?.width || 1920}
                            onChange={(e) => setEditingModel({ 
                              ...editingModel, 
                              requiredDimensions: { 
                                ...editingModel.requiredDimensions, 
                                width: parseInt(e.target.value) || 1920,
                                height: editingModel.requiredDimensions?.height || 1080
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
                            value={editingModel.requiredDimensions?.height || 1080}
                            onChange={(e) => setEditingModel({ 
                              ...editingModel, 
                              requiredDimensions: { 
                                ...editingModel.requiredDimensions, 
                                width: editingModel.requiredDimensions?.width || 1920,
                                height: parseInt(e.target.value) || 1080 
                              } 
                            })}
                            size="small"
                          />
                        </Box>
                      </Box>
                      
                      <Box display="flex" gap={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={editingModel.visibleToUsers ?? true}
                              onChange={(e) => setEditingModel({ ...editingModel, visibleToUsers: e.target.checked })}
                            />
                          }
                          label="Visible to Users"
                        />
                        <FormControlLabel
                          control={
                            <Switch
                              checked={editingModel.allowCameraControls ?? true}
                              onChange={(e) => setEditingModel({ ...editingModel, allowCameraControls: e.target.checked })}
                            />
                          }
                          label="Allow Camera Controls"
                        />
                      </Box>
                      
                      <Box display="flex" gap={1}>
                        <Button
                          startIcon={<Save />}
                          variant="contained"
                          onClick={handleSaveEdit}
                          disabled={!editingModel.name || !editingModel.value || !editingModel.modelPath}
                          size="small"
                        >
                          Save Changes
                        </Button>
                        <Button
                          startIcon={<Cancel />}
                          variant="outlined"
                          onClick={handleCancelEdit}
                          size="small"
                        >
                          Cancel
                        </Button>
                      </Box>
                    </Box>
                  </Card>
                )}

                {/* File Management Section */}
                <Accordion defaultExpanded sx={{ mb: 2 }}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      File Guidance
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Alert severity="info">
                      Place your .glb/.gltf file under the app's public directory and set the path (e.g. /MyModel.glb). This app is static and does not upload files to a server.
                    </Alert>
                  </AccordionDetails>
                </Accordion>

                {/* Static models removed */}

                {/* Models */}
                <Accordion defaultExpanded sx={{ mb: 2 }}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Models ({allModels.length})
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <List dense sx={{ maxHeight: 360, overflow: 'auto' }}>
                      {allModels.map((model) => (
                        <ListItem key={model.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 1 }} secondaryAction={
                          <Box display="flex" gap={1} alignItems="center">
                            <FormControlLabel
                              control={
                                <Switch
                                  size="small"
                                  checked={model.visibleToUsers}
                                  onChange={(e) => setModelVisibility(model.id, e.target.checked)}
                                />
                              }
                              label={model.visibleToUsers ? 'Shown' : 'Hidden'}
                            />
                            <Tooltip title="Edit Model">
                              <IconButton onClick={() => handleEditModel(model)} color="primary" size="small">
                                <Edit />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Model">
                              <IconButton onClick={() => handleDeleteModel(model.id, model.name)} color="error" size="small">
                                <Delete />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        }>
                          <ListItemText
                            primary={
                              <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
                                <Typography variant="subtitle2">
                                  {model.name}
                                </Typography>
                                {model.category && (
                                  <Chip label={model.category} size="small" variant="outlined" />
                                )}
                                {!model.visibleToUsers && (
                                  <Chip label="Hidden" size="small" color="warning" variant="outlined" />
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
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>

                {/* Inactive models removed */}
              </CardContent>
            </Card>
          </Box>

          {/* Settings Panel removed: Quick Stats not needed */}
        </Box>

        {/* Mesh Names Section */}
        <Box mt={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <ViewList />
                <Typography variant="h6">
                  Selected Model Mesh Names
                </Typography>
                {selectedModel && (
                  <Chip 
                    label={selectedModel.name} 
                    color="primary" 
                    size="small"
                  />
                )}
              </Box>

              {!selectedModel ? (
                <Alert severity="info">
                  No model is currently selected. Select a model to view its mesh names.
                </Alert>
              ) : isLoadingMeshes ? (
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">
                    Loading mesh names...
                  </Typography>
                </Box>
              ) : meshNames.length === 0 ? (
                <Alert severity="warning">
                  No meshes found in the selected model. This might indicate an issue with the model file or structure.
                </Alert>
              ) : (
                <Paper variant="outlined" sx={{ p: 2, maxHeight: 300, overflow: 'auto' }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Found {meshNames.length} mesh(es):
                  </Typography>
                  <List dense>
                    {meshNames.map((meshName, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemText
                          primary={
                            <Typography variant="body2" fontFamily="monospace">
                              {meshName}
                            </Typography>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              )}

              {/* GLTF Loader Component */}
              {selectedModel && selectedModel.modelPath && (
                <MeshExtractor 
                  modelPath={selectedModel.modelPath} 
                  onMeshesExtracted={handleMeshesExtracted}
                />
              )}
            </CardContent>
          </Card>
        </Box>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={closeAdminPanel}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}; 