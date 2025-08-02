import React, { useEffect, useState, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useStore from '@/store/useStore';

export function ScreenModel() {
  const { selectedModel, texture, imageRotation, imageScale } = useStore();
  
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
  
  // Reset loading state when selectedModel changes
  useEffect(() => {
    if (selectedModel) {
      setIsLoading(true);
      setError(null);
      setLoadAttempts(prev => prev + 1);
      
      // Add a timeout to handle loading issues
      const timeout = setTimeout(() => {
        if (isLoading) {
          console.warn('Model loading timeout');
          setError('Model loading timeout');
          setIsLoading(false);
        }
      }, 30000); // 30 second timeout
      
      return () => clearTimeout(timeout);
    }
  }, [selectedModel, isLoading]);
  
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
  
  try {
    console.log('Attempting to load model from path:', modelPath);
    
    // Try to load the model
    const gltf = useGLTF(modelPath);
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
          <meshStandardMaterial color="blue" />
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
      
      // Store model size in store for camera positioning
      useStore.getState().setModelSize(scaledSize);
      
      // Ensure model is properly centered after scaling
      const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
      if (scaledCenter.length() > 0.1) {
        cloned.position.sub(scaledCenter);
      }

      cloned.traverse((child: THREE.Object3D) => {
        console.log('Traversing child:', child.name, child.type);
        if (child instanceof THREE.Mesh && child.material) {
          console.log('Found mesh with material:', child.name, child.material);
          
          
          if (Array.isArray(child.material)) {
            child.material.forEach(mat => {
              if (mat instanceof THREE.MeshStandardMaterial) {
                if (texture) {
                  mat.map = texture;
                  mat.map.rotation = imageRotation * (Math.PI / 180);
                  mat.map.flipY = true;
                  

                  

                } else {
                  mat.map = null;
                }
                mat.needsUpdate = true;
              }
            });
          } else if (child.material instanceof THREE.MeshStandardMaterial) {
            if (texture) {
              console.log('Applying texture to material:', child.name, texture);
              child.material.map = texture;
              child.material.map.rotation = imageRotation * (Math.PI / 180);
              child.material.map.flipY = true;
              if (texture) {
                texture.wrapS = THREE.ClampToEdgeWrapping;
                texture.wrapT = THREE.ClampToEdgeWrapping;
                texture.needsUpdate = true;
              }
              

              

            } else {
              child.material.map = null;
            }
            child.material.needsUpdate = true;
          }
        }
      });
      
      return cloned;
    }, [scene, texture, imageRotation, imageScale]);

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
    setError(error instanceof Error ? error.message : 'Unknown error loading model');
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