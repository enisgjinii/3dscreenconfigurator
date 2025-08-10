import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Chip,
  Alert,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Delete,
  Edit,
  Add,
  Save,
  Cancel,
  Settings,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import type { ModelData } from '@/lib/database';
import { enqueueSnackbar } from 'notistack';

export const AdminPanel: React.FC = () => {
  const {
    models,
    isAdminPanelOpen,
    closeAdminPanel,
    addModel,
    updateModel,
    deleteModel,
    setModelVisibility,
  } = useAdminStore();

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
      addModel(model);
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
      enqueueSnackbar('Model added successfully!', { variant: 'success' });
    }
  };

  const handleDeleteModel = (id: string, name: string) => {
    if (window.confirm(`Delete "${name}"?`)) {
      deleteModel(id);
      enqueueSnackbar('Model deleted!', { variant: 'success' });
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
      enqueueSnackbar('Model updated!', { variant: 'success' });
    }
  };

  return (
    <Dialog
      open={isAdminPanelOpen}
      onClose={closeAdminPanel}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1}>
            <Settings />
            <Typography variant="h6">Admin Panel</Typography>
            <Chip label={`${models.length} Models`} color="primary" size="small" />
          </Box>
          <Button
            startIcon={<Add />}
            variant="contained"
            onClick={() => setShowAddForm(!showAddForm)}
            size="small"
          >
            {showAddForm ? 'Cancel' : 'Add Model'}
          </Button>
        </Box>
      </DialogTitle>
      
            <DialogContent>
        {/* Add New Model Form */}
        {showAddForm && (
          <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="subtitle1" gutterBottom>
              Add New Model
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <Box display="flex" gap={2}>
                <TextField
                  fullWidth
                  label="Model Name"
                  value={newModel.name}
                  onChange={(e) => setNewModel({ ...newModel, name: e.target.value })}
                  size="small"
                />
                <TextField
                  fullWidth
                  label="Model Value"
                  value={newModel.value}
                  onChange={(e) => setNewModel({ ...newModel, value: e.target.value })}
                  size="small"
                />
              </Box>
              
              <TextField
                fullWidth
                label="Model Path (e.g. /MyModel.glb)"
                value={newModel.modelPath}
                onChange={(e) => setNewModel({ ...newModel, modelPath: e.target.value })}
                size="small"
                placeholder="Path to your .glb file in public folder"
              />
              
              <Box display="flex" gap={2}>
                <TextField
                  fullWidth
                  label="Category"
                  value={newModel.category}
                  onChange={(e) => setNewModel({ ...newModel, category: e.target.value })}
                  size="small"
                />
                <TextField
                  fullWidth
                  label="Description"
                  value={newModel.description}
                  onChange={(e) => setNewModel({ ...newModel, description: e.target.value })}
                  size="small"
                />
              </Box>
              
              <Box display="flex" gap={2}>
                <Box flex={1}>
                  <TextField
                    fullWidth
                    label="Required Width"
                    type="number"
                    value={newModel.requiredDimensions?.width || 1024}
                    onChange={(e) => setNewModel({ 
                      ...newModel, 
                      requiredDimensions: { 
                        ...newModel.requiredDimensions, 
                        width: parseInt(e.target.value) || 1024,
                        height: newModel.requiredDimensions?.height || 1024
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
                    value={newModel.requiredDimensions?.height || 1024}
                    onChange={(e) => setNewModel({ 
                      ...newModel, 
                      requiredDimensions: { 
                        ...newModel.requiredDimensions, 
                        width: newModel.requiredDimensions?.width || 1024,
                        height: parseInt(e.target.value) || 1024 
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
          </Box>
        )}

        {/* Edit Model Form */}
        {showEditForm && editingModel && (
          <Box sx={{ mb: 3, p: 2, bgcolor: 'blue.50', borderRadius: 1, border: '1px solid', borderColor: 'primary.main' }}>
            <Typography variant="subtitle1" gutterBottom>
              Edit Model: {editingModel.name}
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <Box display="flex" gap={2}>
                <TextField
                  fullWidth
                  label="Model Name"
                  value={editingModel.name}
                  onChange={(e) => setEditingModel({ ...editingModel, name: e.target.value })}
                  size="small"
                />
                <TextField
                  fullWidth
                  label="Model Value"
                  value={editingModel.value}
                  onChange={(e) => setEditingModel({ ...editingModel, value: e.target.value })}
                  size="small"
                />
              </Box>
              
              <TextField
                fullWidth
                label="Model Path"
                value={editingModel.modelPath}
                onChange={(e) => setEditingModel({ ...editingModel, modelPath: e.target.value })}
                size="small"
              />
              
              <Box display="flex" gap={2}>
                <TextField
                  fullWidth
                  label="Category"
                  value={editingModel.category || ''}
                  onChange={(e) => setEditingModel({ ...editingModel, category: e.target.value })}
                  size="small"
                />
                <TextField
                  fullWidth
                  label="Description"
                  value={editingModel.description || ''}
                  onChange={(e) => setEditingModel({ ...editingModel, description: e.target.value })}
                  size="small"
                />
              </Box>
              
              <Box display="flex" gap={2}>
                <Box flex={1}>
                  <TextField
                    fullWidth
                    label="Required Width"
                    type="number"
                    value={editingModel.requiredDimensions?.width || 1024}
                    onChange={(e) => setEditingModel({ 
                      ...editingModel, 
                      requiredDimensions: { 
                        ...editingModel.requiredDimensions, 
                        width: parseInt(e.target.value) || 1024,
                        height: editingModel.requiredDimensions?.height || 1024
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
                    value={editingModel.requiredDimensions?.height || 1024}
                    onChange={(e) => setEditingModel({ 
                      ...editingModel, 
                      requiredDimensions: { 
                        ...editingModel.requiredDimensions, 
                        width: editingModel.requiredDimensions?.width || 1024,
                        height: parseInt(e.target.value) || 1024 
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
                  onClick={() => {
                    setEditingModel(null);
                    setShowEditForm(false);
                  }}
                  size="small"
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          </Box>
        )}

        {/* Models List */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Models ({models.length})
          </Typography>
          
          {models.length === 0 ? (
            <Alert severity="info">
              No models found. Add your first model above.
            </Alert>
          ) : (
            <List dense>
              {models.map((model) => (
                <ListItem 
                  key={model.id} 
                  sx={{ 
                    border: '1px solid', 
                    borderColor: 'divider', 
                    borderRadius: 1, 
                    mb: 1 
                  }}
                  secondaryAction={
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
                      <IconButton 
                        onClick={() => handleEditModel(model)} 
                        color="primary" 
                        size="small"
                      >
                        <Edit />
                      </IconButton>
                      <IconButton 
                        onClick={() => handleDeleteModel(model.id, model.name)} 
                        color="error" 
                        size="small"
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  }
                >
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="subtitle2">
                          {model.name}
                        </Typography>
                        {model.category && (
                          <Chip label={model.category} size="small" variant="outlined" />
                        )}
                        {!model.visibleToUsers && (
                          <Chip label="Hidden" size="small" color="warning" />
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
          )}
        </Box>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={closeAdminPanel}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}; 