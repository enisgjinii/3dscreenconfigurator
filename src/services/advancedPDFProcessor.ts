import PDFRenderer, { PDFRenderOptions } from './pdfRenderer';
import { enqueueSnackbar } from 'notistack';

export interface PDFProcessingOptions {
  quality?: 'low' | 'medium' | 'high' | 'ultra';
  targetWidth?: number;
  targetHeight?: number;
  maintainAspectRatio?: boolean;
  enhanceForTexture?: boolean;
  backgroundColor?: string;
  format?: 'jpeg' | 'png' | 'webp';
  enableTextLayer?: boolean;
  enableAnnotations?: boolean;
}

export interface PDFTextureResult {
  dataURL: string;
  canvas: HTMLCanvasElement;
  pageNumber: number;
  totalPages: number;
  originalWidth: number;
  originalHeight: number;
  processedWidth: number;
  processedHeight: number;
  processingTime: number;
  metadata?: any;
}

export class AdvancedPDFProcessor {
  private static instance: AdvancedPDFProcessor;
  
  private constructor() {}
  
  static getInstance(): AdvancedPDFProcessor {
    if (!AdvancedPDFProcessor.instance) {
      AdvancedPDFProcessor.instance = new AdvancedPDFProcessor();
    }
    return AdvancedPDFProcessor.instance;
  }

  /**
   * Process PDF file into optimized texture for 3D models
   */
  async processPDFForTexture(
    file: File,
    pageNumber: number = 1,
    options: PDFProcessingOptions = {}
  ): Promise<PDFTextureResult> {
    const startTime = performance.now();
    
    const {
      quality = 'high',
      targetWidth = 1920,
      targetHeight = 1080,
      maintainAspectRatio = true,
      enhanceForTexture = true,
      backgroundColor = '#ffffff',
      format = 'jpeg',
      enableTextLayer = false,
      enableAnnotations = false
    } = options;

    try {
      console.log(`Processing PDF for texture: page ${pageNumber}, quality ${quality}`);
      
      // Calculate optimal scale based on target dimensions
      const scale = this.calculateOptimalScale(targetWidth, targetHeight, quality);
      
      // Calculate target aspect ratio
      const targetAspectRatio = maintainAspectRatio ? targetWidth / targetHeight : undefined;
      
      // Prepare render options
      const renderOptions: PDFRenderOptions = {
        quality,
        backgroundColor,
        format,
        enableTextLayer,
        enableAnnotations,
        enhanceForTexture,
        targetAspectRatio
      };
      
      // Render PDF page
      const pdfData = await PDFRenderer.renderPDFToCanvas(file, pageNumber, scale, renderOptions);
      
      // Post-process canvas for optimal texture quality
      const processedCanvas = await this.postProcessCanvas(
        pdfData.canvas,
        targetWidth,
        targetHeight,
        maintainAspectRatio,
        backgroundColor
      );
      
      // Convert to data URL
      const dataURL = PDFRenderer.canvasToDataURL(processedCanvas, 0.9, format);
      
      // Get metadata if available
      let metadata;
      try {
        metadata = await PDFRenderer.getPDFMetadata(file);
      } catch (metaError) {
        console.warn('Could not get PDF metadata:', metaError);
      }
      
      const processingTime = performance.now() - startTime;
      
      console.log(`PDF processing completed in ${processingTime.toFixed(2)}ms`);
      
      return {
        dataURL,
        canvas: processedCanvas,
        pageNumber,
        totalPages: pdfData.totalPages,
        originalWidth: pdfData.width,
        originalHeight: pdfData.height,
        processedWidth: processedCanvas.width,
        processedHeight: processedCanvas.height,
        processingTime,
        metadata
      };
      
    } catch (error) {
      const processingTime = performance.now() - startTime;
      console.error('PDF processing failed:', error);
      
      // Create fallback result
      return this.createFallbackResult(file, pageNumber, error, processingTime);
    }
  }

  /**
   * Calculate optimal scale based on target dimensions and quality
   */
  private calculateOptimalScale(targetWidth: number, targetHeight: number, quality: string): number {
    const baseScale = Math.max(targetWidth, targetHeight) / 1000; // Base scale calculation
    
    const qualityMultipliers = {
      low: 0.8,
      medium: 1.0,
      high: 1.5,
      ultra: 2.0
    };
    
    return baseScale * qualityMultipliers[quality as keyof typeof qualityMultipliers];
  }

  /**
   * Post-process canvas for optimal texture quality
   */
  private async postProcessCanvas(
    originalCanvas: HTMLCanvasElement,
    targetWidth: number,
    targetHeight: number,
    maintainAspectRatio: boolean,
    backgroundColor: string
  ): Promise<HTMLCanvasElement> {
    
    // If canvas is already the target size, return as-is
    if (originalCanvas.width === targetWidth && originalCanvas.height === targetHeight) {
      return originalCanvas;
    }
    
    // Create new canvas with target dimensions
    const processedCanvas = document.createElement('canvas');
    const context = processedCanvas.getContext('2d', {
      alpha: false,
      willReadFrequently: false,
      desynchronized: false
    })!;
    
    processedCanvas.width = targetWidth;
    processedCanvas.height = targetHeight;
    
    // Set high-quality rendering
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    
    // Fill background
    context.fillStyle = backgroundColor;
    context.fillRect(0, 0, targetWidth, targetHeight);
    
    if (maintainAspectRatio) {
      // Calculate scaling to fit within target dimensions while maintaining aspect ratio
      const scaleX = targetWidth / originalCanvas.width;
      const scaleY = targetHeight / originalCanvas.height;
      const scale = Math.min(scaleX, scaleY);
      
      const scaledWidth = originalCanvas.width * scale;
      const scaledHeight = originalCanvas.height * scale;
      
      // Center the image
      const offsetX = (targetWidth - scaledWidth) / 2;
      const offsetY = (targetHeight - scaledHeight) / 2;
      
      context.drawImage(
        originalCanvas,
        0, 0, originalCanvas.width, originalCanvas.height,
        offsetX, offsetY, scaledWidth, scaledHeight
      );
    } else {
      // Stretch to fill target dimensions
      context.drawImage(
        originalCanvas,
        0, 0, originalCanvas.width, originalCanvas.height,
        0, 0, targetWidth, targetHeight
      );
    }
    
    // Apply additional texture enhancements
    await this.applyTextureEnhancements(processedCanvas, context);
    
    return processedCanvas;
  }

  /**
   * Apply texture-specific enhancements
   */
  private async applyTextureEnhancements(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D): Promise<void> {
    try {
      // Get image data
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      // Apply subtle sharpening and contrast enhancement
      for (let i = 0; i < data.length; i += 4) {
        // Enhance contrast for better 3D visibility
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Apply contrast enhancement
        data[i] = Math.min(255, Math.max(0, (r - 128) * 1.15 + 128));
        data[i + 1] = Math.min(255, Math.max(0, (g - 128) * 1.15 + 128));
        data[i + 2] = Math.min(255, Math.max(0, (b - 128) * 1.15 + 128));
        
        // Slightly increase saturation for better visibility
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const saturation = max === 0 ? 0 : (max - min) / max;
        
        if (saturation > 0.1) {
          const factor = 1.1;
          data[i] = Math.min(255, r + (r - (r + g + b) / 3) * factor * 0.1);
          data[i + 1] = Math.min(255, g + (g - (r + g + b) / 3) * factor * 0.1);
          data[i + 2] = Math.min(255, b + (b - (r + g + b) / 3) * factor * 0.1);
        }
      }
      
      // Put enhanced image data back
      context.putImageData(imageData, 0, 0);
      
    } catch (error) {
      console.warn('Texture enhancement failed:', error);
    }
  }

  /**
   * Create fallback result when processing fails
   */
  private createFallbackResult(
    file: File,
    pageNumber: number,
    error: any,
    processingTime: number
  ): PDFTextureResult {
    // Create a fallback canvas
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    canvas.width = 1920;
    canvas.height = 1080;
    
    // Create error display
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#ff6b6b');
    gradient.addColorStop(1, '#ee5a52');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add error text
    context.fillStyle = '#ffffff';
    context.font = 'bold 48px Arial';
    context.textAlign = 'center';
    context.fillText('PDF Processing Failed', canvas.width / 2, canvas.height / 2 - 50);
    
    context.font = '24px Arial';
    context.fillText(`Page ${pageNumber} - ${file.name}`, canvas.width / 2, canvas.height / 2 + 20);
    
    context.font = '18px Arial';
    context.fillText('Try uploading an image file instead', canvas.width / 2, canvas.height / 2 + 60);
    
    const dataURL = canvas.toDataURL('image/jpeg', 0.9);
    
    return {
      dataURL,
      canvas,
      pageNumber,
      totalPages: 1,
      originalWidth: canvas.width,
      originalHeight: canvas.height,
      processedWidth: canvas.width,
      processedHeight: canvas.height,
      processingTime,
      metadata: null
    };
  }

  /**
   * Batch process multiple pages
   */
  async processMultiplePages(
    file: File,
    pageNumbers: number[],
    options: PDFProcessingOptions = {}
  ): Promise<PDFTextureResult[]> {
    const results: PDFTextureResult[] = [];
    
    for (const pageNumber of pageNumbers) {
      try {
        const result = await this.processPDFForTexture(file, pageNumber, options);
        results.push(result);
        
        // Show progress
        enqueueSnackbar(`Processed page ${pageNumber} of ${pageNumbers.length}`, { 
          variant: 'info',
          autoHideDuration: 2000
        });
      } catch (error) {
        console.error(`Failed to process page ${pageNumber}:`, error);
      }
    }
    
    return results;
  }

  /**
   * Get optimal processing options for a specific 3D model
   */
  getOptimalOptionsForModel(modelType: string): PDFProcessingOptions {
    const modelConfigs = {
      'screen': {
        targetWidth: 1920,
        targetHeight: 1080,
        quality: 'high' as const,
        maintainAspectRatio: true,
        enhanceForTexture: true,
        backgroundColor: '#000000'
      },
      'banner': {
        targetWidth: 1200,
        targetHeight: 900,
        quality: 'high' as const,
        maintainAspectRatio: true,
        enhanceForTexture: true,
        backgroundColor: '#ffffff'
      },
      'table-stand': {
        targetWidth: 1200,
        targetHeight: 1200,
        quality: 'medium' as const,
        maintainAspectRatio: true,
        enhanceForTexture: true,
        backgroundColor: '#ffffff'
      },
      'main-panel': {
        targetWidth: 1920,
        targetHeight: 1080,
        quality: 'ultra' as const,
        maintainAspectRatio: true,
        enhanceForTexture: true,
        backgroundColor: '#000000'
      },
      'main-panel-feet': {
        targetWidth: 1920,
        targetHeight: 1080,
        quality: 'ultra' as const,
        maintainAspectRatio: true,
        enhanceForTexture: true,
        backgroundColor: '#000000'
      }
    };
    
    return modelConfigs[modelType as keyof typeof modelConfigs] || {
      targetWidth: 1920,
      targetHeight: 1080,
      quality: 'high' as const,
      maintainAspectRatio: true,
      enhanceForTexture: true,
      backgroundColor: '#ffffff'
    };
  }
}

export default AdvancedPDFProcessor.getInstance();