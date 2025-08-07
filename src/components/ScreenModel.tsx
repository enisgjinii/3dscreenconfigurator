import React, { useEffect, useState, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useStore from '@/store/useStore';
import { getGLBFileData } from '@/services/firebaseFirestore';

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

        if (texture && !isCylinderMesh && !child.name.toLowerCase().includes('plane')) {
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
            }
          };

          if (Array.isArray(child.material)) child.material.forEach(applyTexture);
          else applyTexture(child.material);
        }
      }
    });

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
  const isFirestoreUrl = modelPath && modelPath.startsWith('firestore://');
  const modelUrl = modelDataUrl || (!isFirestoreUrl ? modelPath : '');

  // Loading state for Firestore until we have data URL
  if (isFirestoreUrl && !modelDataUrl) {
    return error ? (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="red" />
      </mesh>
    ) : (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    );
  }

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