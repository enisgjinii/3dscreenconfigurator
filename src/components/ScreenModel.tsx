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
    const cloned = scene.clone();
    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    cloned.position.sub(center);
    cloned.scale.setScalar(imageScale);
    const scaledBox = new THREE.Box3().setFromObject(cloned);
    const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
    setTimeout(() => useStore.getState().setModelSize(scaledBox.getSize(new THREE.Vector3())), 0);
    if (scaledCenter.length() > 0.1) cloned.position.sub(scaledCenter);

    let appliedCount = 0;
    cloned.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh && child.material) {
        const isHidden = hiddenMeshes.includes(child.name);
        child.visible = !isHidden;

        const isHighlighted = highlightedMesh === child.name;
        const isCylinderMesh = child.name.toLowerCase().includes('cylinder');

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

        if (texture && !isCylinderMesh) {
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
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.emissive = new THREE.Color(0xffffff);
                mat.emissiveIntensity = 0.1;
              }
              mat.needsUpdate = true;
              appliedCount += 1;
            }
          };

          if (Array.isArray(child.material)) child.material.forEach(applyTexture);
          else applyTexture(child.material);
        }
      }
    });

    // Fallback: if no materials received the texture, apply to the first mesh we find
    if (texture && appliedCount === 0) {
      let applied = false;
      cloned.traverse((child: THREE.Object3D) => {
        if (applied) return;
        if (child instanceof THREE.Mesh && child.material) {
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

    return cloned;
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
    <primitive object={clonedScene} position={[0, 0, 0]} rotation={[0, 0, 0]} />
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
useGLTF.preload('/Screen.glb');
useGLTF.preload('/Table-stand.glb');
useGLTF.preload('/Banner1.glb');
useGLTF.preload('/Main Panel- Feet Version 2.glb');
useGLTF.preload('/Main Panel- Version 2.glb'); 