import React, { useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useStore from '@/store/useStore';

export function ScreenModel() {
  const { selectedModel, texture, imageRotation, imageScale, brightness, contrast, saturation } = useStore();
  
  if (!selectedModel) return null;
  
  const { modelPath } = selectedModel;
  const gltf = useGLTF(modelPath);
  const scene = Array.isArray(gltf) ? gltf[0].scene : gltf.scene;
  const clonedScene = scene.clone();

  useEffect(() => {
    clonedScene.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach(mat => {
            if (mat instanceof THREE.MeshStandardMaterial) {
              if (texture) {
                mat.map = texture;
                mat.map.rotation = imageRotation * (Math.PI / 180);
                mat.map.flipY = false;
                mat.onBeforeCompile = (shader) => {
                  shader.uniforms.brightness = { value: brightness };
                  shader.uniforms.contrast = { value: contrast };
                  shader.uniforms.saturation = { value: saturation };
                  shader.fragmentShader = `
                    uniform float brightness;
                    uniform float contrast;
                    uniform float saturation;
                    ${shader.fragmentShader}
                  `.replace(
                    'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
                    `
                    vec3 finalColor = outgoingLight;
                    finalColor = (finalColor - 0.5) * contrast + 0.5;
                    finalColor += brightness - 1.0;
                    vec3 gray = vec3(dot(finalColor, vec3(0.299, 0.587, 0.114)));
                    finalColor = mix(gray, finalColor, saturation);
                    gl_FragColor = vec4(finalColor, diffuseColor.a);
                    `
                  );
                };
              } else {
                mat.map = null;
              }
              mat.needsUpdate = true;
            }
          });
        } else if (child.material instanceof THREE.MeshStandardMaterial) {
          if (texture) {
            child.material.map = texture;
            child.material.map.rotation = imageRotation * (Math.PI / 180);
            child.material.map.flipY = false;
            child.material.onBeforeCompile = (shader) => {
              shader.uniforms.brightness = { value: brightness };
              shader.uniforms.contrast = { value: contrast };
              shader.uniforms.saturation = { value: saturation };
              shader.fragmentShader = `
                uniform float brightness;
                uniform float contrast;
                uniform float saturation;
                ${shader.fragmentShader}
              `.replace(
                'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
                `
                vec3 finalColor = outgoingLight;
                finalColor = (finalColor - 0.5) * contrast + 0.5;
                finalColor += brightness - 1.0;
                vec3 gray = vec3(dot(finalColor, vec3(0.299, 0.587, 0.114)));
                finalColor = mix(gray, finalColor, saturation);
                gl_FragColor = vec4(finalColor, diffuseColor.a);
                `
              );
            };
          } else {
            child.material.map = null;
          }
          child.material.needsUpdate = true;
        }
      }
    });
  }, [texture, imageRotation, clonedScene, brightness, contrast, saturation]);

  return (
    <primitive 
      object={clonedScene} 
      scale={[imageScale, imageScale, imageScale]} 
      position={[0, 0, 0]} 
      rotation={[0, 0, 0]}
    />
  );
} 