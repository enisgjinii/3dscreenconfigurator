import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import useStore from '@/store/useStore';
import { useAdminStore } from '@/store/adminStore';

// Event types sent between admin and guest
export type ServerToClientEvents = {
  // Admin uploads or changes image/texture
  texture_update: { dataUrl: string | null };
  // Admin changes selected model
  model_update: { modelValue: string | null };
  // Admin toggles camera preset or position
  camera_preset_update: { presetId: string };
};

export type ClientToServerEvents = {
  // Admin emits these events
  texture_update: { dataUrl: string | null };
  model_update: { modelValue: string | null };
  camera_preset_update: { presetId: string };
};

// Hook to establish socket connection and sync store state between roles
export default function useSocket() {
  const socketRef = useRef<Socket<ServerToClientEvents, ClientToServerEvents> | null>(null);
  const store = useStore();
  const adminStore = useAdminStore();

  useEffect(() => {
    // Only create socket once in client environment
    if (socketRef.current) return;

    // Use same origin for socket; assumes backend running on same host with /socket.io endpoint
    const socket = io('/', {
      transports: ['websocket'],
    });
    socketRef.current = socket;

    // ========== Broadcast admin store changes to guests ==========
    // Subscribe to key state changes
    const unsubTexture = useStore.subscribe(state => state.uploadedImage, (texture) => {
      if (adminStore.isAdminAuthenticated) {
        socket.emit('texture_update', { dataUrl: texture });
      }
    });

    const unsubModel = useStore.subscribe(state => state.selectedModel, (model) => {
      if (adminStore.isAdminAuthenticated) {
        socket.emit('model_update', { modelValue: model?.value || null });
      }
    });

    const unsubPreset = useStore.subscribe(state => state.currentCameraPreset, (presetId) => {
      if (adminStore.isAdminAuthenticated) {
        socket.emit('camera_preset_update', { presetId });
      }
    });

    /**************************
     * CLIENT LISTENERS
     *************************/
    socket.on('texture_update', ({ dataUrl }) => {
      // Guests receive admin texture updates
      if (!adminStore.isAdminAuthenticated) {
        store.setUploadedImage(dataUrl);
      }
    });

    socket.on('model_update', ({ modelValue }) => {
      if (!adminStore.isAdminAuthenticated && modelValue) {
        store.setSelectedModel(modelValue);
      }
    });

    socket.on('camera_preset_update', ({ presetId }) => {
      if (!adminStore.isAdminAuthenticated) {
        store.switchCameraPreset(presetId);
      }
    });

    return () => {
      socket.disconnect();
      unsubTexture();
      unsubModel();
      unsubPreset();
    };
  }, []);

  /***********************
   * ADMIN EMITTERS
   **********************/

  const emitTextureUpdate = (dataUrl: string | null) => {
    if (adminStore.isAdminAuthenticated) {
      socketRef.current?.emit('texture_update', { dataUrl });
    }
  };

  const emitModelUpdate = (modelValue: string | null) => {
    if (adminStore.isAdminAuthenticated) {
      socketRef.current?.emit('model_update', { modelValue });
    }
  };

  const emitCameraPresetUpdate = (presetId: string) => {
    if (adminStore.isAdminAuthenticated) {
      socketRef.current?.emit('camera_preset_update', { presetId });
    }
  };

  return {
    emitTextureUpdate,
    emitModelUpdate,
    emitCameraPresetUpdate,
  };
}
