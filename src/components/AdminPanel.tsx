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
  Tabs,
  Tab,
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
  Slider,
  InputAdornment,
} from '@mui/material';
import {
  Delete,
  Edit,
  Visibility,
  VisibilityOff,
  DragIndicator,
  Add,
  Save,
  Cancel,
  Settings,
  Category,
} from '@mui/icons-material';
import { useAdminStore, ModelData } from '@/store/adminStore';
import { enqueueSnackbar } from 'notistack';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`admin-tabpanel-${index}`}
      aria-labelledby={`admin-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

// Sortable item component
function SortableModelItem({ model, index }: { model: ModelData; index: number }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: model.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const { updateModel, toggleModelActive, deleteModel } = useAdminStore();

  return (
    <ListItem ref={setNodeRef} style={style} {...attributes}>
      <Box {...listeners} sx={{ mr: 1, cursor: 'grab' }}>
        <DragIndicator />
      </Box>
      <ListItemText
        primary={
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="subtitle1">
              {model.name}
            </Typography>
            <Chip
              label={model.isActive ? 'Active' : 'Inactive'}
              color={model.isActive ? 'success' : 'default'}
              size="small"
            />
            {model.category && (
              <Chip label={model.category} size="small" variant="outlined" />
            )}
          </Box>
        }
        secondary={
          <Box>
            <Typography variant="body2" color="text.secondary">
              Path: {model.modelPath}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Required size: {model.requiredDimensions.width} × {model.requiredDimensions.height} px
            </Typography>
            {model.description && (
              <Typography variant="body2" color="text.secondary">
                {model.description}
              </Typography>
            )}
            <FormControlLabel
              control={<Switch checked={!!model.allowCameraControls} onChange={e => updateModel(model.id, { allowCameraControls: e.target.checked })} />}
              label="Allow camera controls for users"
              sx={{ mt: 1 }}
            />
          </Box>
        }
      />
      <ListItemSecondaryAction>
        <IconButton
          onClick={() => toggleModelActive(model.id)}
          color={model.isActive ? 'success' : 'default'}
        >
          {model.isActive ? <Visibility /> : <VisibilityOff />}
        </IconButton>
        <IconButton
          onClick={() => {
            // Handle edit - you might want to add state for editing
            enqueueSnackbar('Edit functionality to be implemented', { variant: 'info' });
          }}
          color="primary"
        >
          <Edit />
        </IconButton>
        <IconButton
          onClick={() => deleteModel(model.id)}
          color="error"
        >
          <Delete />
        </IconButton>
      </ListItemSecondaryAction>
    </ListItem>
  );
}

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
    reorderModels,
    updateSettings,
    previewAsUser,
    setPreviewAsUser,
    exportJSON,
    importJSON,
  } = useAdminStore();

  const [tabValue, setTabValue] = useState(0);
  const [editingModel, setEditingModel] = useState<ModelData | null>(null);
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
  const [importJSONText, setImportJSONText] = useState('');
  const [importError, setImportError] = useState('');

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleSaveModel = () => {
    if (editingModel) {
      updateModel(editingModel.id, editingModel);
      setEditingModel(null);
      enqueueSnackbar('Model updated successfully!', { variant: 'success' });
    } else if (newModel.name && newModel.value && newModel.modelPath) {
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
        category: '',
        allowCameraControls: true,
      });
      enqueueSnackbar('Model added successfully!', { variant: 'success' });
    }
  };

  const handleDeleteModel = (id: string) => {
    deleteModel(id);
    enqueueSnackbar('Model deleted successfully!', { variant: 'success' });
  };

  const activeModels = models.filter(model => model.isActive);

  // Drag-and-drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Drag-and-drop handler
  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = models.findIndex(model => model.id === active.id);
      const newIndex = models.findIndex(model => model.id === over.id);
      reorderModels(oldIndex, newIndex);
    }
  };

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
          <FormControlLabel
            control={<Switch checked={previewAsUser} onChange={e => setPreviewAsUser(e.target.checked)} />}
            label="Preview as User"
          />
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Models" />
            <Tab label="Settings" />
            <Tab label="Overview" />
            <Tab label="Export/Import" />
          </Tabs>
        </Box>

        {/* Models Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Manage 3D Models
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Add, edit, remove, or reorder 3D models. Only active models will be shown to users.
            </Typography>
          </Box>

          {/* Add New Model */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Add New Model
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Model Name"
                    value={newModel.name}
                    onChange={(e) => setNewModel({ ...newModel, name: e.target.value })}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Model Value (unique identifier)"
                    value={newModel.value}
                    onChange={(e) => setNewModel({ ...newModel, value: e.target.value })}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Model Path (e.g., /model.glb)"
                    value={newModel.modelPath}
                    onChange={(e) => setNewModel({ ...newModel, modelPath: e.target.value })}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Category"
                    value={newModel.category}
                    onChange={(e) => setNewModel({ ...newModel, category: e.target.value })}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Required Width (px)"
                    type="number"
                    value={newModel.requiredDimensions?.width}
                    onChange={(e) => setNewModel({
                      ...newModel,
                      requiredDimensions: {
                        ...newModel.requiredDimensions!,
                        width: parseInt(e.target.value) || 1024
                      }
                    })}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Required Height (px)"
                    type="number"
                    value={newModel.requiredDimensions?.height}
                    onChange={(e) => setNewModel({
                      ...newModel,
                      requiredDimensions: {
                        ...newModel.requiredDimensions!,
                        height: parseInt(e.target.value) || 1024
                      }
                    })}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    value={newModel.description}
                    onChange={(e) => setNewModel({ ...newModel, description: e.target.value })}
                    margin="normal"
                    multiline
                    rows={2}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={newModel.isActive}
                        onChange={(e) => setNewModel({ ...newModel, isActive: e.target.checked })}
                      />
                    }
                    label="Active (visible to users)"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={newModel.allowCameraControls}
                        onChange={(e) => setNewModel({ ...newModel, allowCameraControls: e.target.checked })}
                      />
                    }
                    label="Allow camera controls for users"
                  />
                </Grid>
              </Grid>
            </CardContent>
            <CardActions>
              <Button
                startIcon={<Add />}
                variant="contained"
                onClick={handleSaveModel}
                disabled={!newModel.name || !newModel.value || !newModel.modelPath}
              >
                Add Model
              </Button>
            </CardActions>
          </Card>

          {/* Existing Models with Drag-and-Drop */}
          <Typography variant="h6" gutterBottom>
            Existing Models ({models.filter(m => m.isActive).length} active)
          </Typography>
          
          {/* Debug Information */}
          <Alert severity="info" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Debug Info:</strong><br />
              Total models: {models.length}<br />
              Active models: {models.filter(m => m.isActive).length}<br />
              Inactive models: {models.filter(m => !m.isActive).length}
            </Typography>
          </Alert>
          
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={models.map(model => model.id)}
              strategy={verticalListSortingStrategy}
            >
              <List>
                {models.map((model, index) => (
                  <SortableModelItem key={model.id} model={model} index={index} />
                ))}
              </List>
            </SortableContext>
          </DndContext>
        </TabPanel>

        {/* Settings Tab */}
        <TabPanel value={tabValue} index={1}>
          <Typography variant="h6" gutterBottom>
            Application Settings
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    User Experience
                  </Typography>
                  
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.allowUserCameraControls}
                        onChange={(e) => updateSettings({ allowUserCameraControls: e.target.checked })}
                      />
                    }
                    label="Allow user camera controls"
                  />
                  
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.enableUndoRedo}
                        onChange={(e) => updateSettings({ enableUndoRedo: e.target.checked })}
                      />
                    }
                    label="Enable undo/redo functionality"
                  />
                  
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.enableImageValidation}
                        onChange={(e) => updateSettings({ enableImageValidation: e.target.checked })}
                      />
                    }
                    label="Validate image dimensions"
                  />
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    File Upload Settings
                  </Typography>
                  
                  <TextField
                    fullWidth
                    label="Maximum file size (MB)"
                    type="number"
                    value={settings.maxFileSize / (1024 * 1024)}
                    onChange={(e) => updateSettings({ maxFileSize: (parseInt(e.target.value) || 10) * 1024 * 1024 })}
                    margin="normal"
                    InputProps={{
                      endAdornment: <InputAdornment position="end">MB</InputAdornment>,
                    }}
                  />
                  
                  <FormControl fullWidth margin="normal">
                    <InputLabel>Default lighting preset</InputLabel>
                    <Select
                      value={settings.defaultLightingPreset}
                      onChange={(e) => updateSettings({ defaultLightingPreset: e.target.value })}
                      label="Default lighting preset"
                    >
                      <MenuItem value="studio">Studio</MenuItem>
                      <MenuItem value="sunset">Sunset</MenuItem>
                      <MenuItem value="night">Night</MenuItem>
                      <MenuItem value="dramatic">Dramatic</MenuItem>
                    </Select>
                  </FormControl>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Admin Security
                  </Typography>
                  
                  <TextField
                    fullWidth
                    label="Admin password"
                    type="password"
                    value={settings.adminPassword}
                    onChange={(e) => updateSettings({ adminPassword: e.target.value })}
                    margin="normal"
                    helperText="Change this password for security"
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Overview Tab */}
        <TabPanel value={tabValue} index={2}>
          <Typography variant="h6" gutterBottom>
            Application Overview
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Models
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {models.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total models ({activeModels.length} active)
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    User Controls
                  </Typography>
                  <Typography variant="h4" color={settings.allowUserCameraControls ? "success" : "warning"}>
                    {settings.allowUserCameraControls ? "Enabled" : "Disabled"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Camera controls for users
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Image Validation
                  </Typography>
                  <Typography variant="h4" color={settings.enableImageValidation ? "success" : "warning"}>
                    {settings.enableImageValidation ? "Enabled" : "Disabled"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Dimension validation
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          
          <Alert severity="info" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <strong>Tip:</strong> Changes are automatically saved to your browser's local storage. 
              For production, consider backing up these settings or implementing a server-side database.
            </Typography>
          </Alert>
        </TabPanel>

        {/* Export/Import Tab */}
        <TabPanel value={tabValue} index={3}>
          <Typography variant="h6" gutterBottom>
            Export/Import JSON
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Button
              variant="outlined"
              onClick={() => {
                navigator.clipboard.writeText(exportJSON());
                enqueueSnackbar('Exported JSON copied to clipboard!', { variant: 'success' });
              }}
            >
              Copy Export JSON
            </Button>
          </Box>
          <TextField
            label="Import JSON"
            multiline
            minRows={6}
            fullWidth
            value={importJSONText}
            onChange={e => setImportJSONText(e.target.value)}
            error={!!importError}
            helperText={importError || 'Paste exported JSON here to import.'}
          />
          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={() => {
              const ok = importJSON(importJSONText);
              if (ok) {
                setImportError('');
                enqueueSnackbar('Imported JSON successfully!', { variant: 'success' });
              } else {
                setImportError('Invalid JSON or structure.');
                enqueueSnackbar('Failed to import JSON.', { variant: 'error' });
              }
            }}
          >
            Import JSON
          </Button>
        </TabPanel>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={closeAdminPanel}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}; 