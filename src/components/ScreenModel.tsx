import React, { useEffect, useState, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useStore from '@/store/useStore';

function ModelFromUrl({ url }: { url: string }) {
  const gltf: any = useGLTF(url);
  const { texture, imageRotation, imageScale, highlightedMesh, hiddenMeshes } = useStore();

  // Compute scene once
  const scene = Array.isArray(gltf) ? gltf[0]?.scene : gltf?.scene;
  const clonedScene = useMemo(() => {
    if (!scene) return null;
    // Root group to manage pivot/scale cleanly
    const rootGroup = new THREE.Group();
    const model = scene.clone();

    // Center XZ and ground Y=0 using original bounds
    const originalBox = new THREE.Box3().setFromObject(model);
    const originalCenter = originalBox.getCenter(new THREE.Vector3());
    const originalMin = originalBox.min.clone();
    // Move geometry so that:
    // - X/Z are centered at 0
    // - bottom rests on Y=0
    model.position.set(-originalCenter.x, -originalMin.y, -originalCenter.z);
    

    
    // Position table model for better camera viewing
    if (url.includes('Table.glb')) {
      // Move table further away from camera to make it appear smaller
      model.position.z -= 5.0; // Move back
      model.position.y += 0.5; // Slightly raise
      model.scale.set(0.8, 0.8, 0.8); // Scale down the model
    }
    
    // Position 4x3 banner model for better camera viewing
    if (url.includes('4 x 3 Banner.glb')) {
      // Move banner back and adjust for better viewing
      model.position.z -= 3.0; // Move back
      model.position.y += 0.3; // Slightly raise
      model.scale.set(0.9, 0.9, 0.9); // Slightly scale down
    }
    


    // Apply texture/highlight/visibility on the inner model
    let appliedCount = 0;
    const is4x3Banner = url.includes('4 x 3 Banner.glb');
    
    // Debug logging for 4x3 Banner
    if (is4x3Banner) {
      console.log('4x3 Banner model detected, checking meshes...');
    }
    
    model.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh && child.material) {
        const isHidden = hiddenMeshes.includes(child.name);
        child.visible = !isHidden;

        const isHighlighted = highlightedMesh === child.name;
        const nameLc = child.name.toLowerCase();
        const isExcludedByName = nameLc.includes('cylinder') || nameLc.includes('plane');
        
        // Special handling for 4x3 Banner model - allow texture on Plane.001
        const isPlane001 = child.name === 'Plane.001';
        const shouldApplyTexture = is4x3Banner && isPlane001 ? true : !isExcludedByName;
        
        // Debug logging for 4x3 Banner meshes
        if (is4x3Banner) {
          console.log(`Mesh: ${child.name}, shouldApplyTexture: ${shouldApplyTexture}, isPlane001: ${isPlane001}`);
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

        if (texture && shouldApplyTexture) {
          // Debug logging for texture application
          if (is4x3Banner) {
            console.log(`Applying texture to mesh: ${child.name}`);
          }
          
          const applyTexture = (mat: any) => {
            if (
              mat instanceof THREE.MeshStandardMaterial ||
              mat instanceof THREE.MeshBasicMaterial ||
              mat instanceof THREE.MeshLambertMaterial ||
              mat instanceof THREE.MeshPhongMaterial
            ) {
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
              if ('color' in mat) mat.color = new THREE.Color(0xffffff);
              if ('transparent' in mat) mat.transparent = false;
              if ('opacity' in mat) mat.opacity = 1;

              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.metalness = 0.02; // minimal metallic tint
                mat.roughness = 0.5;  // slightly glossier to boost vibrancy
                mat.emissive = new THREE.Color(0x000000);
                mat.emissiveIntensity = 0.0;
                // Ensure texture drives color fully
                mat.envMapIntensity = 0.3;
              }
              mat.needsUpdate = true;
              appliedCount += 1;
              
              // Debug logging for successful texture application
              if (is4x3Banner) {
                console.log(`Successfully applied texture to ${child.name}`);
              }
            }
          };

          if (Array.isArray(child.material)) child.material.forEach(applyTexture);
          else applyTexture(child.material);
        }
      }
    });

    // Debug logging for 4x3 Banner
    if (is4x3Banner) {
      console.log(`4x3 Banner - Total textures applied: ${appliedCount}`);
    }
    
    // Fallback: if no materials received the texture, apply to the first mesh we find
    if (texture && appliedCount === 0) {
      let applied = false;
      model.traverse((child: THREE.Object3D) => {
        if (applied) return;
        if (child instanceof THREE.Mesh && child.material) {
          const nameLc = child.name.toLowerCase();
          const isExcludedByName = nameLc.includes('cylinder') || nameLc.includes('plane');
          
                      // Apply texture to first available mesh in fallback
            const shouldApplyTexture = !isExcludedByName;
          if (!shouldApplyTexture) return;
          const applyTexture = (mat: any) => {
            if (
              mat instanceof THREE.MeshStandardMaterial ||
              mat instanceof THREE.MeshBasicMaterial ||
              mat instanceof THREE.MeshLambertMaterial ||
              mat instanceof THREE.MeshPhongMaterial
            ) {
              mat.map = texture;
              mat.map.flipY = false;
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
    setTimeout(() => useStore.getState().setModelSize(scaledSize), 0);

    return rootGroup;
  }, [scene, texture, imageRotation, imageScale, highlightedMesh, hiddenMeshes]);

  if (!scene) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    );
  }

  return clonedScene ? (
    <primitive object={clonedScene} />
  ) : (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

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
  const modelUrl = modelDataUrl || modelPath;
  
  if (!modelUrl) {
      return (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="yellow" />
        </mesh>
      );
    }
    
  return <ModelFromUrl url={modelUrl} />;
}

// Preload the models to avoid loading delays
useGLTF.preload('/models/Screen.glb');

useGLTF.preload('/models/Table.glb');
useGLTF.preload('/models/Banner1.glb');
useGLTF.preload('/models/4 x 3 Banner.glb');
useGLTF.preload('/models/Pop-up Banner.glb');
useGLTF.preload('/models/Main Panel- Feet Version 2.glb');
useGLTF.preload('/models/Main Panel- Version 2.glb'); 