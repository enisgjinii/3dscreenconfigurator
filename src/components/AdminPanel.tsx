import React, { useState, useEffect } from 'react';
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
  Tabs,
  Tab,
} from '@mui/material';
import {
  Delete,
  Edit,
  Add,
  Save,
  Cancel,
  Settings,
  Download,
  Upload,
  Logout,
} from '@mui/icons-material';
import { useAdminStore } from '@/store/adminStore';
import type { ModelData, AppSettings } from '@/lib/database';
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
    setModelVisibility,
    exportDatabaseToFile,
    importDatabaseFromFile,
    resetDatabase,
    updateAdminProfile,
    changeAdminPassword,
    completeFirstTimeSetup,
    logout,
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
  const [fileInputKey, setFileInputKey] = useState(0);

  // Admin profile state
  const [adminProfile, setAdminProfile] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
  });

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // First-time setup state
  const [showFirstTimeSetup, setShowFirstTimeSetup] = useState(false);

  // Tab state
  const [activeTab, setActiveTab] = useState<'models' | 'settings' | 'profile'>('models');

  // Load admin profile data when panel opens
  useEffect(() => {
    if (isAdminPanelOpen && settings) {
      setAdminProfile({
        name: settings.adminName || '',
        email: settings.adminEmail || '',
        phone: settings.adminPhone || '',
        company: settings.adminCompany || '',
      });
      setShowFirstTimeSetup(settings.firstTimeSetup || false);
    }
  }, [isAdminPanelOpen, settings]);

  // Admin profile handlers
  const handleUpdateProfile = async () => {
    try {
      await updateAdminProfile(adminProfile);
      enqueueSnackbar('Admin profile updated successfully!', { variant: 'success' });
    } catch (error) {
      enqueueSnackbar('Failed to update admin profile', { variant: 'error' });
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      enqueueSnackbar('New passwords do not match', { variant: 'error' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      enqueueSnackbar('Password must be at least 6 characters long', { variant: 'error' });
      return;
    }

    try {
      const success = await changeAdminPassword(passwordData.currentPassword, passwordData.newPassword);
      if (success) {
        enqueueSnackbar('Password changed successfully!', { variant: 'success' });
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      } else {
        enqueueSnackbar('Current password is incorrect', { variant: 'error' });
      }
    } catch (error) {
      enqueueSnackbar('Failed to change password', { variant: 'error' });
    }
  };

  const handleCompleteFirstTimeSetup = async () => {
    try {
      await completeFirstTimeSetup();
      setShowFirstTimeSetup(false);
      enqueueSnackbar('First-time setup completed!', { variant: 'success' });
    } catch (error) {
      enqueueSnackbar('Failed to complete setup', { variant: 'error' });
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
      enqueueSnackbar('Model updated successfully!', { variant: 'success' });
    }
  };

  const handleExportDatabase = () => {
    try {
      exportDatabaseToFile();
      enqueueSnackbar('Database exported to database.json successfully!', { variant: 'success' });
    } catch (error) {
      enqueueSnackbar('Failed to export database', { variant: 'error' });
    }
  };

  const handleImportDatabase = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const success = await importDatabaseFromFile(file);
      if (success) {
        enqueueSnackbar('Database imported successfully!', { variant: 'success' });
        setFileInputKey(prev => prev + 1); // Reset file input
      } else {
        enqueueSnackbar('Failed to import database', { variant: 'error' });
      }
    } catch (error) {
      enqueueSnackbar('Error importing database', { variant: 'error' });
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      enqueueSnackbar('Logged out successfully', { variant: 'success' });
      // Redirect to main application
      window.location.href = '/3d/';
    } catch (error) {
      enqueueSnackbar('Error logging out', { variant: 'error' });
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
        <Box display="flex" alignItems="center" gap={1}>
          <Settings />
          <Typography variant="h6">Admin Panel</Typography>
          <Chip label={`${models.length} Models`} color="primary" size="small" />
        </Box>
      </DialogTitle>
      
            <DialogContent>
        {/* First Time Setup Alert */}
        {showFirstTimeSetup && (
            <Alert severity="info" sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Welcome to your 3D Screen Configurator Admin Panel!
              </Typography>
              <Typography variant="body2">
                This appears to be your first time using the admin panel.
                Please update your admin profile and change the password for security.
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={handleCompleteFirstTimeSetup}
                >
                  I've Set Up My Profile
                </Button>
              </Box>
            </Alert>
        )}

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={activeTab} onChange={(_, newValue) => setActiveTab(newValue)}>
            <Tab label="Models" value="models" />
            <Tab label="Settings" value="settings" />
            <Tab label="Admin Profile" value="profile" />
          </Tabs>
        </Box>

        {/* Tab Content */}
        {activeTab === 'models' && (
          <>
            {/* Database Operations */}
            <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1" gutterBottom>
                Database Operations
              </Typography>
              <Box display="flex" gap={2}>
                <Button
                  startIcon={<Download />}
                  variant="contained"
                  onClick={handleExportDatabase}
                  color="primary"
                  size="small"
                >
                  Export Database
                </Button>
                <Button
                  startIcon={<Upload />}
                  variant="outlined"
                  component="label"
                  color="primary"
                  size="small"
                >
                  Import Database
                  <input
                    key={fileInputKey}
                    type="file"
                    accept=".json"
                    hidden
                    onChange={handleImportDatabase}
                  />
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={resetDatabase}
                >
                  Reset Database
                </Button>
              </Box>
            </Box>

            {/* Add Model Button */}
            <Box sx={{ mb: 3 }}>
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
              <Typography variant="h6" gutterBottom textAlign="center">
                Models ({models.length})
              </Typography>
          
          {models.length === 0 ? (
            <Alert severity="info" sx={{ textAlign: 'center' }}>
              No models found. Add your first model above.
            </Alert>
          ) : (
            <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
              {models.map((model) => (
                <Card 
                  key={model.id} 
                  sx={{ 
                    width: '100%',
                    maxWidth: 600,
                    border: '1px solid', 
                    borderColor: 'divider', 
                    borderRadius: 1,
                  }}
                >
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={2}>
                      <Box flex={1}>
                        <Box display="flex" alignItems="center" gap={1} mb={1}>
                          <Typography variant="h6">
                            {model.name}
                          </Typography>
                          {model.category && (
                            <Chip label={model.category} size="small" variant="outlined" />
                          )}
                          {!model.visibleToUsers && (
                            <Chip label="Hidden" size="small" color="warning" />
                          )}
                        </Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Path: {model.modelPath}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Size: {model.requiredDimensions.width}×{model.requiredDimensions.height}px
                        </Typography>
                        {model.description && (
                          <Typography variant="body2" color="text.secondary">
                            {model.description}
                          </Typography>
                        )}
                      </Box>
                      <Box display="flex" flexDirection="column" gap={1} alignItems="flex-end">
                        <FormControlLabel
                          control={
                            <Switch
                              size="small"
                              checked={model.visibleToUsers}
                              onChange={(e) => setModelVisibility(model.id, e.target.checked)}
                            />
                          }
                          label={model.visibleToUsers ? 'Shown' : 'Hidden'}
                          labelPlacement="start"
                        />
                        <Box display="flex" gap={1}>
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
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
            </Box>
          </>
        )}

        {/* Admin Profile Tab */}
        {activeTab === 'profile' && (
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Admin Profile
            </Typography>

            {/* Admin Profile Form */}
            <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1" gutterBottom>
                Personal Information
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box display="flex" gap={2}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={adminProfile.name}
                    onChange={(e) => setAdminProfile({ ...adminProfile, name: e.target.value })}
                    size="small"
                    placeholder="Enter your full name"
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={adminProfile.email}
                    onChange={(e) => setAdminProfile({ ...adminProfile, email: e.target.value })}
                    size="small"
                    placeholder="Enter your email"
                  />
                </Box>

                <Box display="flex" gap={2}>
                  <TextField
                    fullWidth
                    label="Phone"
                    value={adminProfile.phone}
                    onChange={(e) => setAdminProfile({ ...adminProfile, phone: e.target.value })}
                    size="small"
                    placeholder="Enter your phone number"
                  />
                  <TextField
                    fullWidth
                    label="Company"
                    value={adminProfile.company}
                    onChange={(e) => setAdminProfile({ ...adminProfile, company: e.target.value })}
                    size="small"
                    placeholder="Enter your company name"
                  />
                </Box>

                <Box display="flex" gap={1} sx={{ mt: 2 }}>
                  <Button
                    startIcon={<Save />}
                    variant="contained"
                    onClick={handleUpdateProfile}
                    size="small"
                  >
                    Update Profile
                  </Button>
                </Box>
              </Box>
            </Box>

            {/* Password Change Form */}
            <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1" gutterBottom>
                Change Password
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Secure your admin account by changing the default password
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <TextField
                  fullWidth
                  label="Current Password"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  size="small"
                  required
                />

                <TextField
                  fullWidth
                  label="New Password"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  size="small"
                  required
                  helperText="Password must be at least 6 characters long"
                  error={passwordData.newPassword.length > 0 && passwordData.newPassword.length < 6}
                />

                <TextField
                  fullWidth
                  label="Confirm New Password"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  size="small"
                  required
                  error={passwordData.confirmPassword.length > 0 && passwordData.newPassword !== passwordData.confirmPassword}
                  helperText={passwordData.confirmPassword.length > 0 && passwordData.newPassword !== passwordData.confirmPassword ? "Passwords do not match" : ""}
                />

                <Box display="flex" gap={1} sx={{ mt: 2 }}>
                  <Button
                    startIcon={<Save />}
                    variant="contained"
                    color="primary"
                    onClick={handleChangePassword}
                    disabled={!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword || passwordData.newPassword !== passwordData.confirmPassword || passwordData.newPassword.length < 6}
                    size="small"
                  >
                    Change Password
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Application Settings
            </Typography>

            {/* Database Operations */}
            <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1" gutterBottom>
                Database Operations
              </Typography>
              <Box display="flex" gap={2}>
                <Button
                  startIcon={<Download />}
                  variant="contained"
                  onClick={handleExportDatabase}
                  color="primary"
                  size="small"
                >
                  Export Database
                </Button>
                <Button
                  startIcon={<Upload />}
                  variant="outlined"
                  component="label"
                  color="primary"
                  size="small"
                >
                  Import Database
                  <input
                    key={fileInputKey}
                    type="file"
                    accept=".json"
                    hidden
                    onChange={handleImportDatabase}
                  />
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={resetDatabase}
                >
                  Reset Database
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </DialogContent>
      
      <DialogActions>
        <Button
          onClick={handleLogout}
          startIcon={<Logout />}
          color="error"
          variant="outlined"
        >
          Logout
        </Button>
        <Button onClick={closeAdminPanel}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}; 