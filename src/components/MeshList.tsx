import React, { useEffect, useState } from 'react';
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Box,
  Typography,
  CircularProgress,
  Alert,
  IconButton,
} from '@mui/material';
import { ViewInAr, Visibility, VisibilityOff } from '@mui/icons-material';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface MeshListProps {
  modelPath: string;
  highlightedMesh: string | null;
  onMeshSelect: (meshName: string | null) => void;
  hiddenMeshes: string[];
  onToggleVisibility: (meshName: string) => void;
}

// Utility to extract mesh names from a scene
const getMeshNames = (scene: THREE.Object3D) => {
  const names: string[] = [];
  scene.traverse(obj => {
    if (obj instanceof THREE.Mesh) names.push(obj.name || 'Unnamed Mesh');
  });
  return names;
};

export const MeshList: React.FC<MeshListProps> = ({ 
  modelPath, 
  highlightedMesh, 
  onMeshSelect,
  hiddenMeshes,
  onToggleVisibility
}) => {
  const [meshNames, setMeshNames] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if this is a Firestore URL
  const isFirestoreUrl = modelPath.startsWith('firestore://');

  useEffect(() => {
    if (isFirestoreUrl) {
      // For Firestore URLs, we can't extract mesh names directly
      // This would require loading the model data first
      setMeshNames([]);
      setError('Mesh list not available for Firestore models');
      setIsLoading(false);
    } else {
      // For local URLs, we can use useGLTF
      setIsLoading(true);
      setError(null);
    }
  }, [modelPath, isFirestoreUrl]);

  // Only use useGLTF for non-Firestore URLs
  const gltf = !isFirestoreUrl ? useGLTF(modelPath) : null;

  useEffect(() => {
    if (gltf && gltf.scene && !isFirestoreUrl) {
      setMeshNames(getMeshNames(gltf.scene));
      setIsLoading(false);
    }
  }, [gltf, isFirestoreUrl]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" p={1}>
        <CircularProgress size={20} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="info">
        {error}
      </Alert>
    );
  }

  if (meshNames.length === 0) {
    return (
      <Alert severity="info">No meshes found.</Alert>
    );
  }

  const handleMeshClick = (name: string) => {
    onMeshSelect(highlightedMesh === name ? null : name);
  };

  const handleVisibilityToggle = (e: React.MouseEvent, name: string) => {
    e.stopPropagation(); // Prevent triggering mesh selection
    onToggleVisibility(name);
  };

  return (
    <List dense>
      {meshNames.map(name => {
        const isHidden = hiddenMeshes.includes(name);
        const isHighlighted = highlightedMesh === name;
        
        return (
          <ListItem key={name} disablePadding>
            <ListItemButton 
              selected={isHighlighted} 
              onClick={() => handleMeshClick(name)}
              sx={{
                opacity: isHidden ? 0.5 : 1,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                {isHighlighted ? <Visibility /> : <ViewInAr />}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography 
                    fontFamily="monospace" 
                    variant="body2"
                    sx={{ 
                      textDecoration: isHidden ? 'line-through' : 'none',
                      color: isHidden ? 'text.disabled' : 'inherit'
                    }}
                  >
                    {name}
                  </Typography>
                }
              />
              <Box display="flex" alignItems="center" gap={1}>
                {isHighlighted && <Chip label="highlighted" size="small" color="primary" />}
                <IconButton
                  size="small"
                  onClick={(e) => handleVisibilityToggle(e, name)}
                  sx={{ 
                    color: isHidden ? 'error.main' : 'success.main',
                    '&:hover': {
                      backgroundColor: 'rgba(0,0,0,0.1)'
                    }
                  }}
                >
                  {isHidden ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </Box>
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
};

// Preload helper - only for local models
useGLTF.preload('/3d/models/Screen.glb');
