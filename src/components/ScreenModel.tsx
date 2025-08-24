import React, { useEffect, useState, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';
import { AdvancedCameraController } from '@/services/cameraController';

// Advanced centering logic for different model types
interface CenteringConfig {
  scale: number;
  position: THREE.Vector3;
  cameraDistance: number;
  cameraHeight: number;
}

function getCenteringConfig(modelUrl: string, modelSize: THREE.Vector3): CenteringConfig {
  const maxDimension = Math.max(modelSize.x, modelSize.y, modelSize.z);
  const baseScale = 2.0 / maxDimension; // Normalize to 2 units
  
  if (modelUrl.includes('Table.glb')) {
    return {
      scale: baseScale * 0.8,
      position: new THREE.Vector3(0, 0, 0),
      cameraDistance: 4.0,
      cameraHeight: 1.5
    };
  }
  
  if (modelUrl.includes('4 x 3 Banner.glb')) {
    return {
      scale: baseScale * 0.8, // Reduced scale to keep in view
      position: new THREE.Vector3(0, 0, 0),
      cameraDistance: 4.0, // Increased distance for better framing
      cameraHeight: 1.5 // Adjusted height for better centering
    };
  }
  
  if (modelUrl.includes('Pop-up Banner.glb')) {
    return {
      scale: baseScale * 1.0,
      position: new THREE.Vector3(0, 0, 0),
      cameraDistance: 4.5,
      cameraHeight: 1.8
    };
  }
  
  // Default configuration
  return {
    scale: baseScale,
    position: new THREE.Vector3(0, 0, 0),
    cameraDistance: 4.0,
    cameraHeight: 1.5
  };
}

function ModelFromUrl({ url }: { url: string }) {
  const gltf: any = useGLTF(url);
  const { texture, imageRotation, imageScale, highlightedMesh, hiddenMeshes, setModelSize } = useStore();
  const { isAdminAuthenticated } = useAdminStore();

  // Compute scene once
  const scene = Array.isArray(gltf) ? gltf[0]?.scene : gltf?.scene;
  const clonedScene = useMemo(() => {
    if (!scene) return null;
    
    // Root group to manage pivot/scale cleanly
    const rootGroup = new THREE.Group();
    const model = scene.clone();

    // Calculate original bounding box
    const originalBox = new THREE.Box3().setFromObject(model);
    const originalSize = originalBox.getSize(new THREE.Vector3());
    const originalCenter = originalBox.getCenter(new THREE.Vector3());
    const originalMin = originalBox.min.clone();

    // Get centering configuration based on model type
    const centeringConfig = getCenteringConfig(url, originalSize);
    
    // Advanced centering logic
    // 1. Center the model perfectly at origin (0,0,0)
    model.position.set(-originalCenter.x, -originalCenter.y, -originalCenter.z);
    
    // 2. Apply model-specific adjustments for optimal viewing
    if (url.includes('Table.glb')) {
      // Table: Ground at Y=0, keep centered
      model.position.y = -originalMin.y;
    } else if (url.includes('4 x 3 Banner.glb')) {
      // 4x3 Banner: Position higher for users vs admin
      if (isAdminAuthenticated) {
        model.position.y += 0.7; // Admin: Move up by 0.7 units (reduced from 0.8)
        model.position.x -= 0.1; // Admin: Move slightly to the left (reduced from 0.2)
      } else {
        model.position.y += 1.3; // User: Move up by 1.3 units (reduced from 1.4)
        model.position.x -= 0.1; // User: Move slightly to the left (reduced from 0.2)
      }
    } else if (url.includes('Pop-up Banner.glb')) {
      // Pop-up Banner: Move up and back
      model.position.y += 1.0; // Move model up
      model.position.z -= 0.5; // Move model back in Z direction
    }

    // 3. Apply base scaling for consistent size
    const baseScale = centeringConfig.scale;
    model.scale.setScalar(baseScale);

    // 4. Apply texture/highlight/visibility on the inner model
    let appliedCount = 0;
    const is4x3Banner = url.includes('4 x 3 Banner.glb');
    const isPopUpBanner = url.includes('Pop-up Banner.glb');
    const isTable = url.includes('Table.glb');
    
    // Debug logging for models
    if (is4x3Banner) {
      console.log('4x3 Banner model detected, checking meshes...');
      console.log('4x3 Banner positioning:', {
        originalSize: originalSize.toArray(),
        originalCenter: originalCenter.toArray(),
        finalPosition: model.position.toArray(),
        scale: baseScale
      });
    }
    if (isPopUpBanner) {
      console.log('Pop-up Banner model detected, checking meshes...');
      // Debug: Log all mesh names for Pop-up Banner to find the correct texture target
      console.log('Pop-up Banner - All mesh names:');
      model.traverse((child: THREE.Object3D) => {
        if (child instanceof THREE.Mesh) {
          console.log(`  - ${child.name}`);
        }
      });
    }
    if (isTable) {
      console.log('Table model detected, checking meshes...');
      // Debug: Log all mesh names for Table to find the correct texture target
      console.log('Table - All mesh names:');
      model.traverse((child: THREE.Object3D) => {
        if (child instanceof THREE.Mesh) {
          console.log(`  - ${child.name}`);
        }
      });
    }
    
    model.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh && child.material) {
        const isHidden = hiddenMeshes.includes(child.name);
        child.visible = !isHidden;
        
        // Disable shadows for admin users
        if (isAdminAuthenticated) {
          child.castShadow = false;
          child.receiveShadow = false;
        }

        const isHighlighted = highlightedMesh === child.name;
        const nameLc = child.name.toLowerCase();
        const isExcludedByName = nameLc.includes('cylinder') || nameLc.includes('plane');
        
        // Hide floor/base meshes for 4x3 Banner
        if (is4x3Banner && (nameLc.includes('floor') || nameLc.includes('base') || nameLc.includes('ground'))) {
          child.visible = false;
        }
        
        // Special handling for different models
        const isPlane001 = child.name === 'Plane001' || child.name === 'Plane.001';
        const isMaterial001 = child.name === 'Material001' || child.name === 'Material.001';
        const isCube002 = child.name === 'Cube002' || child.name === 'Cube.002';
        const isCube003 = child.name === 'Cube003' || child.name === 'Cube.003';
        const isCurvedPlane = child.name === 'Curved_Plane';
        
        let shouldApplyTexture = !isExcludedByName;
        
        if (is4x3Banner && isCurvedPlane) {
          shouldApplyTexture = true; // 4x3 Banner: apply to Curved_Plane
        } else if (isPopUpBanner) {
          shouldApplyTexture = isCube003; // Pop-up Banner: apply only to Cube003
        } else if (isTable) {
          shouldApplyTexture = isCube002; // Table: apply only to Cube.002
        }
        
        // Debug logging for model meshes
        if (is4x3Banner) {
          console.log(`4x3 Banner Mesh: ${child.name}, shouldApplyTexture: ${shouldApplyTexture}, isCurvedPlane: ${isCurvedPlane}`);
        }
        if (isPopUpBanner) {
          console.log(`Pop-up Banner Mesh: ${child.name}, shouldApplyTexture: ${shouldApplyTexture}, isMaterial001: ${isMaterial001}`);
        }
        if (isTable) {
          console.log(`Table Mesh: ${child.name}, shouldApplyTexture: ${shouldApplyTexture}, isCube002: ${isCube002}`);
        }

        const applyHighlight = (mat: any, on: boolean) => {
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.emissive = new THREE.Color(on ? 0xffff00 : 0x000000);
            mat.emissiveIntensity = on ? 0.8 : 0;
            mat.needsUpdate = true;
          }
        };

        if (Array.isArray(child.material)) {
          child.material.forEach((m) => applyHighlight(m, isHighlighted));
        } else {
          applyHighlight(child.material, isHighlighted);
        }

        // Set material colors based on model type and user/admin status
        const setMaterialColor = (mat: any) => {
          if (
            mat instanceof THREE.MeshStandardMaterial ||
            mat instanceof THREE.MeshBasicMaterial ||
            mat instanceof THREE.MeshLambertMaterial ||
            mat instanceof THREE.MeshPhongMaterial
          ) {
            // Determine color based on model type and mesh
            let materialColor = 0xffffff; // Default white
            
            if (isTable) {
              // For table model: make non-texture meshes black for users
              if (!isAdminAuthenticated && !isCube002) {
                materialColor = 0x000000; // Black for non-texture meshes (users only)
              }
            }
            
            // For 4x3 Banner: make specific cylinder meshes black
            if (is4x3Banner) {
              const cylinderMeshes = ['Cylinder', 'Cylinder001', 'Cylinder002'];
              if (cylinderMeshes.includes(child.name)) {
                materialColor = 0x000000; // Black for cylinder meshes
              }
            }
            
            // Set the determined color
            if ('color' in mat) mat.color = new THREE.Color(materialColor);
            if ('transparent' in mat) mat.transparent = false;
            if ('opacity' in mat) mat.opacity = 1;

            // Set consistent material properties for MeshStandardMaterial
            if (mat instanceof THREE.MeshStandardMaterial) {
              mat.metalness = 0.0;
              mat.roughness = 0.7;
              mat.emissive = new THREE.Color(0x000000);
              mat.emissiveIntensity = 0.0;
              mat.envMapIntensity = 0.1;
            }
            
            // Remove any existing texture maps to clear default textures
            if ('map' in mat) mat.map = null;
            if ('normalMap' in mat) mat.normalMap = null;
            if ('roughnessMap' in mat) mat.roughnessMap = null;
            if ('metalnessMap' in mat) mat.metalnessMap = null;
            if ('emissiveMap' in mat) mat.emissiveMap = null;
            if ('aoMap' in mat) mat.aoMap = null;
            
            mat.needsUpdate = true;
          }
        };

        // Apply color to all materials
        if (Array.isArray(child.material)) {
          child.material.forEach(setMaterialColor);
        } else {
          setMaterialColor(child.material);
        }

        if (texture && shouldApplyTexture) {
          // Debug logging for texture application
          if (is4x3Banner) {
            console.log(`Applying texture to mesh: ${child.name}`);
          }
          if (isTable) {
            console.log(`Applying texture to mesh: ${child.name}`);
          }
          
          const applyTexture = (mat: any) => {
            if (
              mat instanceof THREE.MeshStandardMaterial ||
              mat instanceof THREE.MeshBasicMaterial ||
              mat instanceof THREE.MeshLambertMaterial ||
              mat instanceof THREE.MeshPhongMaterial
            ) {
              // Clear any existing texture maps first
              if ('map' in mat) mat.map = null;
              if ('normalMap' in mat) mat.normalMap = null;
              if ('roughnessMap' in mat) mat.roughnessMap = null;
              if ('metalnessMap' in mat) mat.metalnessMap = null;
              if ('emissiveMap' in mat) mat.emissiveMap = null;
              if ('aoMap' in mat) mat.aoMap = null;
              
              // Apply the new texture
              mat.map = texture;
              mat.map.rotation = imageRotation * (Math.PI / 180);
              mat.map.flipY = false;
              mat.map.wrapS = THREE.ClampToEdgeWrapping;
              mat.map.wrapT = THREE.ClampToEdgeWrapping;
              mat.map.repeat.set(1, 1);
              mat.map.offset.set(0, 0);
              mat.map.center.set(0.5, 0.5);
              mat.map.needsUpdate = true;

              // Ensure full albedo and no accidental dimming
              // Set appropriate color based on model type and user status
              let materialColor = 0xffffff; // Default white
              if (isTable && !isAdminAuthenticated && child.name !== 'Cube002' && child.name !== 'Cube.002') {
                materialColor = 0x000000; // Black for non-texture table meshes (users only)
              }
              if ('color' in mat) mat.color = new THREE.Color(materialColor);
              if ('transparent' in mat) mat.transparent = false;
              if ('opacity' in mat) mat.opacity = 1;

              if (mat instanceof THREE.MeshStandardMaterial) {
                // Set all models to white with consistent material properties
                mat.metalness = 0.0; // no metallic properties
                mat.roughness = 0.7; // matte finish
                mat.emissive = new THREE.Color(0x000000);
                mat.emissiveIntensity = 0.0;
                mat.envMapIntensity = 0.1; // reduced environment reflection
              }
              mat.needsUpdate = true;
              appliedCount += 1;
              
              // Debug logging for successful texture application
              if (is4x3Banner) {
                console.log(`Successfully applied texture to ${child.name}`);
              }
              if (isTable) {
                console.log(`Successfully applied texture to ${child.name}`);
              }
            }
          };

          if (Array.isArray(child.material)) child.material.forEach(applyTexture);
          else applyTexture(child.material);
        }
      }
    });

    // Debug logging for models
    if (is4x3Banner) {
      console.log(`4x3 Banner - Total textures applied: ${appliedCount}`);
    }
    if (isTable) {
      console.log(`Table - Total textures applied: ${appliedCount}`);
    }
    
    // Fallback: if no materials received the texture, apply to the first mesh we find
    if (texture && appliedCount === 0) {
      let applied = false;
      model.traverse((child: THREE.Object3D) => {
        if (applied) return;
        if (child instanceof THREE.Mesh && child.material) {
          const nameLc = child.name.toLowerCase();
          const isExcludedByName = nameLc.includes('cylinder') || nameLc.includes('plane');
          
          // Apply texture to first available mesh in fallback, respecting model-specific rules
          let shouldApplyTexture = !isExcludedByName;
          
          if (isPopUpBanner) {
            shouldApplyTexture = child.name === 'Material.001'; // Pop-up Banner: only Material.001
          } else if (is4x3Banner) {
            shouldApplyTexture = child.name === 'Curved_Plane'; // 4x3 Banner: only Curved_Plane
          } else if (isTable) {
            shouldApplyTexture = child.name === 'Cube002' || child.name === 'Cube.002'; // Table: only Cube002
          }
          
          if (!shouldApplyTexture) return;
          
          const applyTexture = (mat: any) => {
            if (
              mat instanceof THREE.MeshStandardMaterial ||
              mat instanceof THREE.MeshBasicMaterial ||
              mat instanceof THREE.MeshLambertMaterial ||
              mat instanceof THREE.MeshPhongMaterial
            ) {
              // Clear any existing texture maps first
              if ('map' in mat) mat.map = null;
              if ('normalMap' in mat) mat.normalMap = null;
              if ('roughnessMap' in mat) mat.roughnessMap = null;
              if ('metalnessMap' in mat) mat.metalnessMap = null;
              if ('emissiveMap' in mat) mat.emissiveMap = null;
              if ('aoMap' in mat) mat.aoMap = null;
              
              // Apply the new texture
              mat.map = texture;
              mat.map.flipY = false;

              // Apply appropriate color based on model type and user status
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.metalness = 0.0;
                mat.roughness = 0.7;
                mat.envMapIntensity = 0.1;
                
                // Determine color for fallback application
                let materialColor = 0xffffff; // Default white
                if (isTable && !isAdminAuthenticated && child.name !== 'Cube002' && child.name !== 'Cube.002') {
                  materialColor = 0x000000; // Black for non-texture table meshes (users only)
                }
                mat.color = new THREE.Color(materialColor);
              }

              mat.map.needsUpdate = true;
              applied = true;
            }
          };
          if (Array.isArray(child.material)) child.material.forEach(applyTexture);
          else applyTexture(child.material);
        }
      });
    }

    // Add inner model under a root group so scaling keeps ground at y=0
    rootGroup.add(model);
    rootGroup.scale.setScalar(imageScale);

    // Compute size after scale and expose for camera framing
    const scaledBox = new THREE.Box3().setFromObject(rootGroup);
    const scaledSize = scaledBox.getSize(new THREE.Vector3());
    setTimeout(() => setModelSize(scaledSize), 0);

    return rootGroup;
  }, [scene, texture, imageRotation, imageScale, highlightedMesh, hiddenMeshes]);

  if (!scene) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="white" />
      </mesh>
    );
  }

  return clonedScene ? (
    <primitive object={clonedScene} />
  ) : (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="white" />
    </mesh>
  );
}

export function ScreenModel() {
  const { selectedModel, texture, imageRotation, imageScale, highlightedMesh, hiddenMeshes, modelSize } = useStore();
  
  // Debug logging
  console.log('ScreenModel render:', {
    selectedModel: selectedModel?.name,
    hasTexture: !!texture,
    textureUrl: texture?.image?.src,
    imageRotation,
    imageScale,
    modelSize
  });

  // Dynamic camera positioning effect
  useEffect(() => {
    if (selectedModel && modelSize) {
      const modelUrl = selectedModel.modelPath;
      const autoCamera = AdvancedCameraController.getAutoCenteredCamera(modelUrl, modelSize);
      
      // Apply camera positioning with a slight delay to ensure model is loaded
      setTimeout(() => {
        // This will be handled by the camera controller in the main scene
        console.log('Auto-centering camera for model:', selectedModel.name, 'with size:', modelSize);
        console.log('Camera config:', autoCamera);
      }, 100);
    }
  }, [selectedModel, modelSize]);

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
  
  // Determine model URL from local path (Firebase removed)
  useEffect(() => {
      if (!selectedModel?.modelPath) return;
    setModelDataUrl(null);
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
        <meshStandardMaterial color="white" />
      </mesh>
    );
  }

  // Test texture application with a simple cube when no model is selected
  if (texture && !selectedModel) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial map={texture} color="white" />
      </mesh>
    );
  }
  
  const { modelPath } = selectedModel;
  const modelUrl = modelDataUrl || modelPath;
  
  if (!modelUrl) {
      return (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="white" />
        </mesh>
      );
    }
    
  return <ModelFromUrl url={modelUrl} />;
}

// Preload the models to avoid loading delays
useGLTF.preload('/models/Table.glb');
useGLTF.preload('/models/4 x 3 Banner.glb');
useGLTF.preload('/models/Pop-up Banner.glb'); 