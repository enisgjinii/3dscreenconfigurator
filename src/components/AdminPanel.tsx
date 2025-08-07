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
  Visibility,
  VisibilityOff,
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
import { useAdminStore, ModelData } from '@/store/adminStore';
import { enqueueSnackbar } from 'notistack';
import useStore from '@/store/useStore';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { storeGLBFile, listGLBFiles, deleteGLBFile, checkGLBFileExists } from '@/services/firebaseFirestore';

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
    staticModels,
    settings,
    isAdminPanelOpen,
    closeAdminPanel,
    addModel,
    updateModel,
    deleteModel,
    toggleModelActive,
    toggleStaticModelActive,
    updateSettings,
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

  // Load uploaded files
  useEffect(() => {
    const loadUploadedFiles = async () => {
      try {
        setIsLoadingFiles(true);
        const files = await listGLBFiles();
        setUploadedFiles(files);
      } catch (error) {
        console.error('Error loading uploaded files:', error);
        enqueueSnackbar('Failed to load uploaded files', { variant: 'error' });
      } finally {
        setIsLoadingFiles(false);
      }
    };

    if (isAdminPanelOpen) {
      loadUploadedFiles();
    }
  }, [isAdminPanelOpen]);

  const [newModel, setNewModel] = useState<Partial<ModelData>>({
    name: '',
    value: '',
    modelPath: '',
    requiredDimensions: { width: 1024, height: 1024 },
    isActive: true,
    description: '',
    category: '',
    allowCameraControls: true,
  });

  const [showAddForm, setShowAddForm] = useState(false);

  // Handle GLB file upload to Firestore
  const handleModelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.name.toLowerCase().endsWith('.glb') && !file.name.toLowerCase().endsWith('.gltf')) {
      enqueueSnackbar('Please select a GLB or GLTF file', { variant: 'error' });
      return;
    }

    // Validate file size (50MB limit for chunked storage)
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (file.size > maxSize) {
      enqueueSnackbar('File size must be less than 50MB for Firestore storage', { variant: 'error' });
      return;
    }

    try {
      setIsUploadingModel(true);
      
      // Store the GLB file in Firestore as base64 (with automatic chunking)
      const uploadResult = await storeGLBFile(file, newModel.name || 'unnamed');
      
      // Update the model path with the Firestore URL
      setNewModel(prev => ({
        ...prev,
        modelPath: uploadResult.url
      }));
      
      setUploadedModelUrl(uploadResult.url);
      enqueueSnackbar('Model uploaded successfully to Firestore!', { variant: 'success' });
      
      // Refresh the uploaded files list
      const files = await listGLBFiles();
      setUploadedFiles(files);
      
    } catch (error) {
      console.error('Error uploading model to Firestore:', error);
      enqueueSnackbar('Failed to upload model. Please try again.', { variant: 'error' });
    } finally {
      setIsUploadingModel(false);
    }
  };

  // Handle file deletion from Firestore
  const handleDeleteFile = async (fileId: string) => {
    try {
      await deleteGLBFile(fileId);
      enqueueSnackbar('File deleted successfully from Firestore!', { variant: 'success' });
      
      // Refresh the uploaded files list
      const files = await listGLBFiles();
      setUploadedFiles(files);
    } catch (error) {
      console.error('Error deleting file from Firestore:', error);
      enqueueSnackbar('Failed to delete file', { variant: 'error' });
    }
  };

  // Check and fix missing models
  const handleCheckMissingModels = async () => {
    try {
      const missingModels: string[] = [];
      
      for (const model of models) {
        if (model.modelPath.startsWith('firestore://')) {
          const docId = model.modelPath.replace('firestore://', '');
          const exists = await checkGLBFileExists(docId);
          if (!exists) {
            missingModels.push(model.name);
          }
        }
      }
      
      if (missingModels.length > 0) {
        enqueueSnackbar(
          `Found ${missingModels.length} missing models: ${missingModels.join(', ')}`, 
          { variant: 'warning' }
        );
      } else {
        enqueueSnackbar('All models are present in Firestore', { variant: 'success' });
      }
    } catch (error) {
      console.error('Error checking missing models:', error);
      enqueueSnackbar('Failed to check models', { variant: 'error' });
    }
  };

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
      addModel(model).then(() => {
        // Force refresh data after adding model
        useAdminStore.getState().refreshData();
      });
      setNewModel({
        name: '',
        value: '',
        modelPath: '',
        requiredDimensions: { width: 1024, height: 1024 },
        isActive: true,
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

  const activeModels = models.filter(model => model.isActive);
  const inactiveModels = models.filter(model => !model.isActive);
  const activeStaticModels = staticModels.filter(model => model.isActive);
  const inactiveStaticModels = staticModels.filter(model => !model.isActive);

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
          <Button
            size="small"
            variant="outlined"
            onClick={handleCheckMissingModels}
            sx={{ mr: 1 }}
          >
            Check Models
          </Button>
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
                      
                      {/* GLB File Upload Section */}
                      <Box>
                        <Typography variant="subtitle2" gutterBottom>
                          Upload GLB/GLTF Model (Firestore Storage)
                        </Typography>
                        <Alert severity="info" sx={{ mb: 2 }}>
                          Files are stored in Firestore as base64 data. Maximum size: 50MB.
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
                        {uploadedModelUrl && (
                          <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                            Firestore URL: {uploadedModelUrl}
                          </Typography>
                        )}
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
                              checked={newModel.isActive ?? true}
                              onChange={(e) => setNewModel({ ...newModel, isActive: e.target.checked })}
                            />
                          }
                          label="Active"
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

                {/* File Management Section */}
                <Accordion defaultExpanded>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Folder />
                      <Typography variant="subtitle1" fontWeight="bold">
                        Uploaded Files (Firestore) ({uploadedFiles.length})
                      </Typography>
                      {isLoadingFiles && (
                        <Chip label="Loading..." size="small" />
                      )}
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    {uploadedFiles.length === 0 ? (
                      <Typography variant="body2" color="text.secondary">
                        No uploaded files found. Upload a GLB file to get started.
                      </Typography>
                    ) : (
                      <List dense>
                        {uploadedFiles.map((file) => {
                          const isGLB = file.filename.toLowerCase().endsWith('.glb') || file.filename.toLowerCase().endsWith('.gltf');
                          const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
                          
                          return (
                            <ListItem key={file.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 1 }}>
                              <ListItemText
                                primary={
                                  <Box display="flex" alignItems="center" gap={1}>
                                    <Typography variant="subtitle2">
                                      {file.filename}
                                    </Typography>
                                    {isGLB && (
                                      <Chip label="3D Model" color="primary" size="small" />
                                    )}
                                    {file.isChunked && (
                                      <Chip label="Chunked" color="warning" size="small" />
                                    )}
                                    <Chip label={`${fileSizeMB}MB`} size="small" variant="outlined" />
                                  </Box>
                                }
                                secondary={
                                  <Box>
                                    <Typography variant="caption" color="text.secondary" display="block">
                                      Name: {file.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" display="block">
                                      ID: {file.id}
                                    </Typography>
                                    {file.isChunked && (
                                      <Typography variant="caption" color="text.secondary" display="block">
                                        Storage: Chunked (large file)
                                      </Typography>
                                    )}
                                    {file.uploadedAt && (
                                      <Typography variant="caption" color="text.secondary" display="block">
                                        Uploaded: {file.uploadedAt.toDate?.() ? file.uploadedAt.toDate().toLocaleString() : 'Unknown'}
                                      </Typography>
                                    )}
                                  </Box>
                                }
                              />
                              <ListItemSecondaryAction>
                                <Box display="flex" gap={1}>
                                  <Tooltip title="Delete File">
                                    <IconButton
                                      onClick={() => {
                                        if (window.confirm(`Are you sure you want to delete "${file.filename}"?`)) {
                                          handleDeleteFile(file.id);
                                        }
                                      }}
                                      color="error"
                                      size="small"
                                    >
                                      <Delete />
                                    </IconButton>
                                  </Tooltip>
                                </Box>
                              </ListItemSecondaryAction>
                            </ListItem>
                          );
                        })}
                      </List>
                    )}
                  </AccordionDetails>
                </Accordion>

                {/* Static Models */}
                <Accordion defaultExpanded>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Static Models ({activeStaticModels.length})
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Alert severity="info" sx={{ mb: 2 }}>
                      Static models are built into the app. You can only toggle their visibility.
                    </Alert>
                    <List dense>
                      {activeStaticModels.map((model) => (
                        <ListItem key={model.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 1 }}>
                          <ListItemText
                            primary={
                              <Box display="flex" alignItems="center" gap={1}>
                                <Typography variant="subtitle2">
                                  {model.name}
                                </Typography>
                                <Chip label="Static" color="info" size="small" />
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
                                  onClick={() => toggleStaticModelActive(model.id)}
                                  color="success"
                                  size="small"
                                >
                                  <Visibility />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </ListItemSecondaryAction>
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>

                {/* Inactive Static Models */}
                {inactiveStaticModels.length > 0 && (
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        Inactive Static Models ({inactiveStaticModels.length})
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <List dense>
                        {inactiveStaticModels.map((model) => (
                          <ListItem key={model.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 1 }}>
                            <ListItemText
                              primary={
                                <Box display="flex" alignItems="center" gap={1}>
                                  <Typography variant="subtitle2">
                                    {model.name}
                                  </Typography>
                                  <Chip label="Static" color="info" size="small" />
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
                                    onClick={() => toggleStaticModelActive(model.id)}
                                    color="default"
                                    size="small"
                                  >
                                    <VisibilityOff />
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