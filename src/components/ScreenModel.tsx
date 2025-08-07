import React, { useEffect, useState, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useStore from '@/store/useStore';
import { getGLBFileData } from '@/services/firebaseFirestore';

export function ScreenModel() {
  const { selectedModel, texture, imageRotation, imageScale, highlightedMesh, hiddenMeshes } = useStore();
  
  // Debug logging
  console.log('ScreenModel render:', {
    selectedModel: selectedModel?.name,
    hasTexture: !!texture,
    textureUrl: texture?.image?.src,
    imageRotation,
    imageScale
  });

  // Debug mode: Show textured cube when texture is loaded
  const debugMode = false; // Set to true to test texture application
  if (debugMode && texture) {
    return (
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial 
          map={texture}
          color="white"
        />
      </mesh>
    );
  }

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadAttempts, setLoadAttempts] = useState(0);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [modelDataUrl, setModelDataUrl] = useState<string | null>(null);
  
  // Reset loading state when selectedModel changes
  useEffect(() => {
    if (selectedModel) {
      setIsLoading(true);
      setError(null);
      setLoadAttempts(prev => prev + 1);
      setModelLoaded(false);
      setModelDataUrl(null);
    }
  }, [selectedModel]);
  
  // Handle Firestore-based model loading
  useEffect(() => {
    const loadModelFromFirestore = async () => {
      if (!selectedModel?.modelPath) return;
      
      console.log('Loading model with path:', selectedModel.modelPath);
      
      // Check if this is a Firestore URL (firestore://)
      if (selectedModel.modelPath.startsWith('firestore://')) {
        try {
          const docId = selectedModel.modelPath.replace('firestore://', '');
          console.log('Loading model from Firestore with ID:', docId);
          
          const base64Data = await getGLBFileData(docId);
          if (base64Data) {
            // Convert base64 to data URL
            const dataUrl = `data:application/octet-stream;base64,${base64Data}`;
            setModelDataUrl(dataUrl);
            console.log('Model data loaded from Firestore successfully');
          } else {
            console.error('Model data not found in Firestore');
            setError('Model data not found in Firestore. The file may have been deleted or corrupted.');
            
            // Try to fallback to a default model if available
            const fallbackModel = useStore.getState().selectedModel;
            if (fallbackModel && fallbackModel.modelPath && !fallbackModel.modelPath.startsWith('firestore://')) {
              console.log('Attempting to use fallback model:', fallbackModel.modelPath);
              setModelDataUrl(null); // Clear the Firestore URL to use local path
            }
          }
        } catch (error) {
          console.error('Error loading model from Firestore:', error);
          setError('Failed to load model from Firestore. Please try refreshing or re-uploading the model.');
          
          // Try to fallback to a default model if available
          const fallbackModel = useStore.getState().selectedModel;
          if (fallbackModel && fallbackModel.modelPath && !fallbackModel.modelPath.startsWith('firestore://')) {
            console.log('Attempting to use fallback model:', fallbackModel.modelPath);
            setModelDataUrl(null); // Clear the Firestore URL to use local path
          }
        }
      } else {
        console.log('Using local model path:', selectedModel.modelPath);
        setModelDataUrl(null); // Clear any previous Firestore URL
      }
    };

    loadModelFromFirestore();
  }, [selectedModel]);
  
  // Cleanup effect for texture disposal
  useEffect(() => {
    return () => {
      if (texture) {
        texture.dispose();
      }
    };
  }, [texture]);
  
  if (!selectedModel) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="purple" />
      </mesh>
    );
  }

  // Test texture application with a simple cube when no model is selected
  if (texture && !selectedModel) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    );
  }
  
  const { modelPath } = selectedModel;
  
  // Determine the model URL to use
  const modelUrl = modelDataUrl || modelPath;
  
  // Check if this is a Firestore URL that we need to handle specially
  const isFirestoreUrl = modelPath && modelPath.startsWith('firestore://');
  
  // Only use useGLTF for non-Firestore URLs or when we have the data URL
  const gltf = !isFirestoreUrl || modelDataUrl ? useGLTF(modelUrl) : null;
  
  try {
    console.log('Attempting to load model from path:', modelUrl);
    console.log('Is Firestore URL:', isFirestoreUrl);
    console.log('Has model data URL:', !!modelDataUrl);
    
    // If this is a Firestore URL and we don't have the data yet, show loading
    if (isFirestoreUrl && !modelDataUrl) {
      console.log('Waiting for Firestore data to load...');
      
      // If there's an error loading from Firestore, show error state
      if (error) {
        console.log('Error loading from Firestore:', error);
        return (
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="red" />
          </mesh>
        );
      }
      
      return (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="orange" />
        </mesh>
      );
    }
    
    // Try to load the model
    console.log('GLTF loaded:', gltf);
    
    // Set loading to false when model is loaded
    useEffect(() => {
      const scene = Array.isArray(gltf) ? gltf[0]?.scene : gltf?.scene;
      if (gltf && scene) {
        console.log('Model loaded successfully, setting loading to false');
        setIsLoading(false);
        setError(null);
        setModelLoaded(true);
      }
    }, [gltf]);
    
    // Check if GLTF is still loading
    if (!gltf) {
      console.log('GLTF is still loading...');
      return (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="orange" />
        </mesh>
      );
    }
    
    // Extract scene from GLTF
    const scene = Array.isArray(gltf) ? gltf[0]?.scene : gltf?.scene;
    console.log('Scene extracted:', scene);
    
    if (!scene) {
      console.error('Scene is null or undefined');
      setError('Failed to extract scene from GLTF');
      return (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="yellow" />
        </mesh>
      );
    }
    
    console.log('Model loaded successfully! Scene:', scene);
    
    // Use useMemo to prevent unnecessary re-cloning
    const clonedScene = useMemo(() => {
      const cloned = scene.clone();

      // Calculate model bounds for better centering
      const box = new THREE.Box3().setFromObject(cloned);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      
      // Center the model at origin
      cloned.position.sub(center);
      
      // Apply user's manual scale adjustment
      cloned.scale.setScalar(imageScale);
      
      // Recalculate bounds after scaling
      const scaledBox = new THREE.Box3().setFromObject(cloned);
      const scaledSize = scaledBox.getSize(new THREE.Vector3());
      
      // Store model size in store for camera positioning (moved outside render cycle)
      setTimeout(() => {
        useStore.getState().setModelSize(scaledSize);
      }, 0);
      
      // Ensure model is properly centered after scaling
      const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
      if (scaledCenter.length() > 0.1) {
        cloned.position.sub(scaledCenter);
      }

      cloned.traverse((child: THREE.Object3D) => {
        console.log('Traversing child:', child.name, child.type);
        if (child instanceof THREE.Mesh && child.material) {
          console.log('Found mesh with material:', child.name, child.material);
          console.log('Material type:', child.material.constructor.name);
          console.log('Material properties:', {
            hasMap: !!child.material.map,
            mapType: child.material.map?.constructor.name,
            color: child.material.color,
            transparent: child.material.transparent,
            opacity: child.material.opacity
          });
          
          // Handle mesh visibility - hide meshes that are in hiddenMeshes array
          const isHidden = hiddenMeshes.includes(child.name);
          if (isHidden) {
            console.log('Hiding mesh:', child.name);
            child.visible = false;
            return; // Skip further processing for hidden meshes
          } else {
            child.visible = true;
          }
          
          // Handle mesh highlighting FIRST (before texture application)
          const isHighlighted = highlightedMesh === child.name;
          console.log('Mesh highlighting check:', child.name, 'isHighlighted:', isHighlighted, 'highlightedMesh:', highlightedMesh);
          
          // Skip texture application for Cylinder meshes (structural parts)
          const isCylinderMesh = child.name.toLowerCase().includes('cylinder');
          if (isCylinderMesh) {
            console.log('Skipping texture application for Cylinder mesh:', child.name);
            // Only apply highlighting to Cylinder meshes, no textures
            if (isHighlighted) {
              console.log('Highlighting Cylinder mesh:', child.name);
              if (Array.isArray(child.material)) {
                child.material.forEach(mat => {
                  if (mat instanceof THREE.MeshStandardMaterial) {
                    mat.emissive = new THREE.Color(0xffff00);
                    mat.emissiveIntensity = 0.8;
                    mat.needsUpdate = true;
                  }
                });
              } else if (child.material instanceof THREE.MeshStandardMaterial) {
                child.material.emissive = new THREE.Color(0xffff00);
                child.material.emissiveIntensity = 0.8;
                child.material.needsUpdate = true;
              }
            } else {
              // Reset highlighting for non-selected Cylinder meshes
              if (Array.isArray(child.material)) {
                child.material.forEach(mat => {
                  if (mat instanceof THREE.MeshStandardMaterial) {
                    mat.emissive = new THREE.Color(0x000000);
                    mat.emissiveIntensity = 0;
                    mat.needsUpdate = true;
                  }
                });
              } else if (child.material instanceof THREE.MeshStandardMaterial) {
                child.material.emissive = new THREE.Color(0x000000);
                child.material.emissiveIntensity = 0;
                child.material.needsUpdate = true;
              }
            }
            return; // Skip further processing for Cylinder meshes
          }
          
          if (isHighlighted) {
            console.log('Highlighting mesh:', child.name);
            // Add a bright glow effect for highlighted mesh
            if (Array.isArray(child.material)) {
              child.material.forEach(mat => {
                if (mat instanceof THREE.MeshStandardMaterial) {
                  mat.emissive = new THREE.Color(0xffff00);
                  mat.emissiveIntensity = 0.8; // Increased intensity
                  mat.needsUpdate = true;
                }
              });
            } else if (child.material instanceof THREE.MeshStandardMaterial) {
              child.material.emissive = new THREE.Color(0xffff00);
              child.material.emissiveIntensity = 0.8; // Increased intensity
              child.material.needsUpdate = true;
            }
          } else {
            // Reset highlighting for non-selected meshes
            if (Array.isArray(child.material)) {
              child.material.forEach(mat => {
                if (mat instanceof THREE.MeshStandardMaterial) {
                  mat.emissive = new THREE.Color(0x000000);
                  mat.emissiveIntensity = 0;
                  mat.needsUpdate = true;
                }
              });
            } else if (child.material instanceof THREE.MeshStandardMaterial) {
              child.material.emissive = new THREE.Color(0x000000);
              child.material.emissiveIntensity = 0;
              child.material.needsUpdate = true;
            }
          }
          
          // Apply texture to other meshes (excluding Cylinder and Plane)
          if (texture && !isCylinderMesh && !child.name.toLowerCase().includes('plane')) {
            console.log('Applying texture to mesh:', child.name);
            
            // Handle array of materials
            if (Array.isArray(child.material)) {
              child.material.forEach((mat, index) => {
                if (mat instanceof THREE.MeshStandardMaterial || 
                    mat instanceof THREE.MeshBasicMaterial || 
                    mat instanceof THREE.MeshLambertMaterial ||
                    mat instanceof THREE.MeshPhongMaterial) {
                  console.log('Applying texture to material array:', child.name, 'index:', index, texture);
                  mat.map = texture;
                  mat.map.rotation = imageRotation * (Math.PI / 180);
                  mat.map.flipY = false;
                  mat.map.wrapS = THREE.ClampToEdgeWrapping;
                  mat.map.wrapT = THREE.ClampToEdgeWrapping;
                  mat.map.repeat.set(1, 1);
                  mat.map.offset.set(0, 0);
                  mat.map.center.set(0.5, 0.5);
                  mat.map.needsUpdate = true;
                  
                  // Add some self-illumination for better visibility
                  if (mat instanceof THREE.MeshStandardMaterial) {
                    mat.emissive = new THREE.Color(0xffffff);
                    mat.emissiveIntensity = 0.1;
                  }
                  mat.needsUpdate = true;
                }
              });
            } else if (child.material instanceof THREE.MeshStandardMaterial || 
                       child.material instanceof THREE.MeshBasicMaterial || 
                       child.material instanceof THREE.MeshLambertMaterial ||
                       child.material instanceof THREE.MeshPhongMaterial) {
              console.log('Applying texture to single material:', child.name, texture);
              child.material.map = texture;
              child.material.map.rotation = imageRotation * (Math.PI / 180);
              child.material.map.flipY = false;
              child.material.map.wrapS = THREE.ClampToEdgeWrapping;
              child.material.map.wrapT = THREE.ClampToEdgeWrapping;
              child.material.map.repeat.set(1, 1);
              child.material.map.offset.set(0, 0);
              child.material.map.center.set(0.5, 0.5);
              child.material.map.needsUpdate = true;
              
              // Add some self-illumination for better visibility
              if (child.material instanceof THREE.MeshStandardMaterial) {
                child.material.emissive = new THREE.Color(0xffffff);
                child.material.emissiveIntensity = 0.1;
              }
              child.material.needsUpdate = true;
            }
          } else if (texture && (isCylinderMesh || child.name.toLowerCase().includes('plane'))) {
            console.log('Skipping texture application for structural mesh:', child.name);
          }
        }
      });
      
      return cloned;
    }, [scene, texture, imageRotation, imageScale, highlightedMesh, hiddenMeshes]);

    return (
      <>
        {isLoading && !modelLoaded && (
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="blue" />
          </mesh>
        )}
        {error && (
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="red" />
          </mesh>
        )}
        {modelLoaded && !error && (
          <primitive 
            object={clonedScene} 
            position={[0, 0, 0]} 
            rotation={[0, 0, 0]}
          />
        )}
      </>
    );
  } catch (error) {
    console.error('Error loading 3D model:', error);
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="red" />
      </mesh>
    );
  }
}

// Preload the models to avoid loading delays
useGLTF.preload('/Screen.glb');
useGLTF.preload('/Table-stand.glb');
useGLTF.preload('/Banner1.glb');
useGLTF.preload('/Main Panel- Feet Version 2.glb');
useGLTF.preload('/Main Panel- Version 2.glb'); 