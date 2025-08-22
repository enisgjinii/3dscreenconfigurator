export interface VideoExportOptions {
  format: 'mp4' | 'webm';
  quality: 'high' | 'medium' | 'low';
  fps: number;
  duration: number;
  width: number;
  height: number;
}

export interface VideoExportProgress {
  currentFrame: number;
  totalFrames: number;
  percentage: number;
  status: 'preparing' | 'capturing' | 'encoding' | 'complete' | 'error';
}

export class VideoExportService {
  private static instance: VideoExportService;
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private isRecording = false;

  static getInstance(): VideoExportService {
    if (!VideoExportService.instance) {
      VideoExportService.instance = new VideoExportService();
    }
    return VideoExportService.instance;
  }

  async startRecording(
    canvas: HTMLCanvasElement,
    options: VideoExportOptions,
    onProgress?: (progress: VideoExportProgress) => void
  ): Promise<Blob | null> {
    if (this.isRecording) {
      throw new Error('Recording already in progress');
    }

    this.isRecording = true;
    this.recordedChunks = [];

    try {
      // Validate canvas first
      const validation = this.validateCanvas(canvas);
      if (!validation.isValid) {
        throw new Error(`Canvas validation failed: ${validation.error}`);
      }

      // Get canvas stream with proper settings
      let stream: MediaStream;
      
      try {
        // Ensure canvas is properly rendered before capturing
        if (canvas.width === 0 || canvas.height === 0) {
          throw new Error('Canvas has no dimensions');
        }

        // Add a small delay for WebGL context to stabilize
        await new Promise(resolve => setTimeout(resolve, 100));

        stream = canvas.captureStream(options.fps);
        console.log('Canvas stream created successfully with fps:', options.fps);
        console.log('Stream tracks:', stream.getTracks().length);
      } catch (streamError) {
        const streamErrMsg = streamError instanceof Error ? streamError.message : String(streamError);
        console.error('Canvas captureStream failed:', streamErrMsg);

        // For WebGL canvases, try with a longer delay
        if (typeof streamErrMsg === 'string' && streamErrMsg.includes('existing context')) {
          console.log('WebGL context conflict detected, trying with longer delay...');
          try {
            await new Promise(resolve => setTimeout(resolve, 300));
            stream = canvas.captureStream(options.fps);
            console.log('Canvas stream created after WebGL context stabilization');
          } catch (delayedError) {
            const delayedMsg = delayedError instanceof Error ? delayedError.message : String(delayedError);
            console.error('Delayed captureStream also failed:', delayedMsg);
            throw new Error(`WebGL canvas capture failed after stabilization attempt: ${delayedMsg}`);
          }
        } else {
          // Fallback: try with default fps
          try {
            stream = canvas.captureStream();
            console.log('Using fallback canvas stream');
          } catch (fallbackError) {
            const fallbackMsg = fallbackError instanceof Error ? fallbackError.message : String(fallbackError);
            console.error('Fallback canvas stream also failed:', fallbackMsg);
            throw new Error(`Canvas capture failed: ${streamErrMsg}. Fallback also failed: ${fallbackMsg}`);
          }
        }
      }
      
      // Force WebM format for better compatibility
      const actualFormat = 'webm' as const; // Always use WebM for better browser support
      const mimeType = this.getMimeType(actualFormat);
      const recorderOptions: MediaRecorderOptions = {
        mimeType,
        videoBitsPerSecond: this.getBitrate(options.quality, options.width, options.height),
      };

      console.log('Creating MediaRecorder with options:', recorderOptions);
      this.mediaRecorder = new MediaRecorder(stream, recorderOptions);

      this.mediaRecorder.ondataavailable = (event) => {
        console.log('Data available:', event.data.size, 'bytes');
        if (event.data.size > 0) {
          this.recordedChunks.push(event.data);
        }
      };

      this.mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        this.isRecording = false;
        onProgress?.({
          currentFrame: 0,
          totalFrames: options.fps * options.duration,
          percentage: 0,
          status: 'error'
        });
      };

      // Return a promise that resolves with the recorded Blob when recording stops
      const recordingPromise: Promise<Blob | null> = new Promise((resolve) => {
        // Start recording
        onProgress?.({
          currentFrame: 0,
          totalFrames: options.fps * options.duration,
          percentage: 0,
          status: 'preparing'
        });

        // Request data more frequently to ensure we get chunks
        this.mediaRecorder!.start(500); // Request data every 500ms for more frequent chunks

        // Set up progress tracking
        const totalFrames = options.fps * options.duration;
        let currentFrame = 0;

        const progressInterval = setInterval(() => {
          if (!this.isRecording) {
            clearInterval(progressInterval);
            return;
          }

          currentFrame += options.fps;
          const percentage = Math.min((currentFrame / totalFrames) * 100, 99);

          onProgress?.({
            currentFrame,
            totalFrames,
            percentage,
            status: 'capturing'
          });
        }, 1000);

        this.mediaRecorder!.onstop = () => {
          console.log('Recording stopped, chunks:', this.recordedChunks.length);
          this.isRecording = false;
          clearInterval(progressInterval);

          onProgress?.({
            currentFrame: options.fps * options.duration,
            totalFrames: options.fps * options.duration,
            percentage: 100,
            status: 'complete'
          });

          if (this.recordedChunks.length > 0) {
            const blob = new Blob(this.recordedChunks, { type: this.mediaRecorder!.mimeType });
            resolve(blob);
          } else {
            resolve(null);
          }
        };

        // Stop recording after duration
        setTimeout(() => {
          if (this.mediaRecorder && this.isRecording) {
            console.log('Stopping recording after duration');
            try {
              this.mediaRecorder!.stop();
            } catch (e) {
              console.error('Error stopping MediaRecorder:', e);
            }
          }
        }, options.duration * 1000);
      });

      // Mark recording active after starting MediaRecorder so progressInterval works
      this.isRecording = true;

      // Start the recording flow and return the recording promise
      return recordingPromise;
    } catch (error) {
      console.error('Recording start error:', error);
      this.isRecording = false;
      throw error;
    }
  }

  async stopRecording(): Promise<Blob | null> {
    if (!this.mediaRecorder || !this.isRecording) {
      console.log('No active recording to stop');
      return null;
    }

    return new Promise((resolve) => {
      const originalOnStop = this.mediaRecorder!.onstop;
      
      this.mediaRecorder!.onstop = () => {
        console.log('Stop recording callback, chunks:', this.recordedChunks.length);
        this.isRecording = false;
        
        if (this.recordedChunks.length > 0) {
          const blob = new Blob(this.recordedChunks, { 
            type: this.mediaRecorder!.mimeType 
          });
          console.log('Created blob:', blob.size, 'bytes');
          resolve(blob);
        } else {
          console.log('No recorded chunks available');
          resolve(null);
        }
        
        // Restore original onstop if it existed
        if (originalOnStop) {
          this.mediaRecorder!.onstop = originalOnStop;
        }
      };

      console.log('Stopping MediaRecorder...');
      this.mediaRecorder!.stop();
    });
  }

  async downloadVideo(blob: Blob, filename: string): Promise<void> {
    // Always use .webm extension for better compatibility
    const webmFilename = filename.replace(/\.(mp4|webm)$/, '.webm');
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = webmFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  private getMimeType(format: 'mp4' | 'webm'): string {
    console.log('Checking supported formats...');
    
    // Test all possible formats and log what's supported
    const testFormats = [
      'video/mp4;codecs=h264',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/mp4',
      'video/webm'
    ];
    
    const supportedFormats = testFormats.filter(fmt => {
      const supported = MediaRecorder.isTypeSupported(fmt);
      console.log(`${fmt}: ${supported ? 'SUPPORTED' : 'NOT SUPPORTED'}`);
      return supported;
    });
    
    console.log('Supported formats:', supportedFormats);

    const mimeTypes = {
      mp4: 'video/mp4;codecs=h264',
      webm: 'video/webm;codecs=vp9'
    };

    // Check if the browser supports the preferred codec
    if (MediaRecorder.isTypeSupported(mimeTypes[format])) {
      console.log(`Using preferred format: ${mimeTypes[format]}`);
      return mimeTypes[format];
    }

    // Fallback options
    const fallbacks = {
      mp4: ['video/mp4', 'video/webm'],
      webm: ['video/webm', 'video/mp4']
    };

    for (const fallback of fallbacks[format]) {
      if (MediaRecorder.isTypeSupported(fallback)) {
        console.log(`Using fallback format: ${fallback}`);
        return fallback;
      }
    }

    // If no specific format is supported, try any supported format
    if (supportedFormats.length > 0) {
      console.log(`Using any supported format: ${supportedFormats[0]}`);
      return supportedFormats[0];
    }

    throw new Error(`No supported video format found for ${format}. Supported formats: ${supportedFormats.join(', ')}`);
  }

  private getBitrate(quality: 'high' | 'medium' | 'low', width: number, height: number): number {
    const pixels = width * height;
    const bitrates = {
      high: pixels * 0.1,    // ~10 bits per pixel
      medium: pixels * 0.05, // ~5 bits per pixel
      low: pixels * 0.02     // ~2 bits per pixel
    };

    return Math.round(bitrates[quality]);
  }

  getRecordingStatus(): boolean {
    return this.isRecording;
  }

  getSupportedFormats(): string[] {
    const formats = [
      'video/mp4;codecs=h264',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/mp4',
      'video/webm'
    ];

    return formats.filter(format => MediaRecorder.isTypeSupported(format));
  }

  // Get canvas context info without causing conflicts
  getCanvasContextInfo(canvas: HTMLCanvasElement): object {
    const info: any = {
      width: canvas.width,
      height: canvas.height,
      contextTypes: []
    };

    // Check what contexts are available without creating them
    try {
      // Try to detect existing WebGL context by attempting 2D context
      const context2d = canvas.getContext('2d');
      if (context2d) {
        info.contextTypes.push('2d');
        // If we can get 2D context, it's likely a 2D canvas
      } else {
        // If we can't get 2D context, it's likely already a WebGL canvas
        info.contextTypes.push('webgl');
        info.notes = 'Cannot get 2D context, likely WebGL canvas';
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      info.contextTypes.push('unknown');
      info.error = errMsg;
    }

    return info;
  }

  // Validate canvas before recording
  validateCanvas(canvas: HTMLCanvasElement): { isValid: boolean; error?: string } {
    try {
      if (!canvas) {
        return { isValid: false, error: 'Canvas is null or undefined' };
      }

      if (canvas.width === 0 || canvas.height === 0) {
        return { isValid: false, error: `Canvas has invalid dimensions: ${canvas.width}x${canvas.height}` };
      }

      // Canvas validation - for React Three Fiber canvases, we assume WebGL
      // The real test is whether we can create a stream from it (tested separately)
      console.log(`Canvas validation: ${canvas.width}x${canvas.height} pixels`);

      // Try to get context info without causing conflicts
      try {
        const contextInfo = this.getCanvasContextInfo(canvas);
        console.log('Canvas context info:', contextInfo);
      } catch (infoError) {
        const infoErrMsg = infoError instanceof Error ? infoError.message : String(infoError);
        console.log('Could not get canvas context info:', infoErrMsg);
      }

      return { isValid: true };
    } catch (error) {
      return {
        isValid: false,
        error: `Canvas validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  // Test method to verify video export capabilities
  async testVideoExport(canvas: HTMLCanvasElement): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        console.log('Testing video export capabilities...');

        // Test canvas stream with WebGL context handling
        let stream: MediaStream;
        try {
          stream = canvas.captureStream(30);
          console.log('Canvas stream test: PASSED');
        } catch (streamError) {
          const streamErrMsg = streamError instanceof Error ? streamError.message : String(streamError);
          if (typeof streamErrMsg === 'string' && streamErrMsg.includes('existing context')) {
              console.log('WebGL context conflict in test, trying with delay...');
              await new Promise(resolveTimeout => setTimeout(resolveTimeout, 300));
              stream = canvas.captureStream(30);
              console.log('Canvas stream test: PASSED after delay');
            } else {
              throw streamError;
            }
        }
        
        // Test MediaRecorder
        const testOptions = {
          format: 'webm' as const,
          quality: 'low' as const,
          fps: 30,
          duration: 1,
          width: 640,
          height: 480
        };
        
        const mimeType = this.getMimeType(testOptions.format);
        const recorder = new MediaRecorder(stream, { mimeType });
        
        const testChunks: Blob[] = [];
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            testChunks.push(event.data);
          }
        };
        
        recorder.onstop = () => {
          console.log('MediaRecorder test: PASSED');
          resolve(testChunks.length > 0);
        };
        
        recorder.onerror = () => {
          console.log('MediaRecorder test: FAILED');
          resolve(false);
        };
        
        recorder.start(100);
        setTimeout(() => {
          recorder.stop();
        }, 1000);
        
      } catch (error) {
        console.error('Video export test failed:', error);
        resolve(false);
      }
    });
  }
}

// Export singleton instance
export const videoExportService = VideoExportService.getInstance();
