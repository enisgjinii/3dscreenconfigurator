import * as pdfjsLib from 'pdfjs-dist';
import { createPDFDocument, initializePDFWorker, isWorkerAvailable } from './pdfWorkerSetup';

export interface PDFPageData {
  canvas: HTMLCanvasElement;
  pageNumber: number;
  totalPages: number;
  width: number;
  height: number;
}

export interface PDFRenderOptions {
  enableTextLayer?: boolean;
  enableAnnotations?: boolean;
  backgroundColor?: string;
  quality?: 'low' | 'medium' | 'high' | 'ultra';
  format?: 'jpeg' | 'png' | 'webp';
  enhanceForTexture?: boolean;
  targetAspectRatio?: number;
}

export class PDFRenderer {
  private static instance: PDFRenderer;
  
  private constructor() {
    // Initialize worker setup when renderer is created
    if (typeof window !== 'undefined') {
      initializePDFWorker().catch(error => {
        console.warn('PDF worker initialization failed:', error);
      });
    }
  }
  
  static getInstance(): PDFRenderer {
    if (!PDFRenderer.instance) {
      PDFRenderer.instance = new PDFRenderer();
    }
    return PDFRenderer.instance;
  }

  /**
   * Convert PDF file to canvas texture with advanced processing
   */
  async renderPDFToCanvas(
    file: File, 
    pageNumber: number = 1,
    scale: number = 2.0,
    options: PDFRenderOptions = {}
  ): Promise<PDFPageData> {
    const {
      enableTextLayer = false,
      enableAnnotations = false,
      backgroundColor = '#ffffff',
      quality = 'high',
      format = 'jpeg',
      enhanceForTexture = true,
      targetAspectRatio
    } = options;

    // Adjust scale based on quality setting
    const qualityScales = {
      low: 1.0,
      medium: 1.5,
      high: 2.0,
      ultra: 3.0
    };
    const finalScale = scale * qualityScales[quality];

    try {
      console.log(`Starting PDF rendering with quality: ${quality}, scale: ${finalScale}...`);
      
      // Convert file to ArrayBuffer
      const arrayBuffer = await file.arrayBuffer();
      console.log('File converted to ArrayBuffer, loading PDF...');
      
      // Load PDF document using the robust worker setup
      console.log('PDF loading task created, waiting for promise...');
      const pdf = await createPDFDocument(arrayBuffer, {
        cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/cmaps/`,
        cMapPacked: true,
        standardFontDataUrl: `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/standard_fonts/`,
        useSystemFonts: true,
        disableFontFace: false,
        disableRange: false,
        disableStream: false,
        disableAutoFetch: false,
        pdfBug: false,
      });
      console.log(`PDF loaded successfully with ${pdf.numPages} pages`);
      
      // Validate page number
      if (pageNumber < 1 || pageNumber > pdf.numPages) {
        throw new Error(`Invalid page number: ${pageNumber}. PDF has ${pdf.numPages} pages.`);
      }
      
      // Get the specified page
      const page = await pdf.getPage(pageNumber);
      console.log(`Page ${pageNumber} loaded successfully`);
      
      // Calculate viewport with rotation support
      let viewport = page.getViewport({ 
        scale: finalScale,
        rotation: 0
      });

      // Adjust viewport for target aspect ratio if specified
      if (targetAspectRatio) {
        const currentRatio = viewport.width / viewport.height;
        if (Math.abs(currentRatio - targetAspectRatio) > 0.1) {
          // Adjust scale to match target aspect ratio
          if (currentRatio > targetAspectRatio) {
            // PDF is wider, adjust height
            const newHeight = viewport.width / targetAspectRatio;
            const scaleAdjust = newHeight / viewport.height;
            viewport = page.getViewport({ 
              scale: finalScale * scaleAdjust,
              rotation: 0
            });
          } else {
            // PDF is taller, adjust width
            const newWidth = viewport.height * targetAspectRatio;
            const scaleAdjust = newWidth / viewport.width;
            viewport = page.getViewport({ 
              scale: finalScale * scaleAdjust,
              rotation: 0
            });
          }
        }
      }
      
      // Create high-quality canvas
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d', {
        alpha: format === 'png',
        willReadFrequently: false,
        desynchronized: false
      })!;
      
      // Set canvas dimensions
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      
      // Set high-quality rendering settings
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      
      // Fill background if specified
      if (backgroundColor && format !== 'png') {
        context.fillStyle = backgroundColor;
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      // Prepare render context with advanced options
      const renderContext: any = {
        canvasContext: context,
        viewport: viewport,
        enableWebGL: false, // Disable WebGL for better compatibility
        renderInteractiveForms: enableAnnotations,
        optionalContentConfigPromise: null,
        annotationMode: enableAnnotations ? pdfjsLib.AnnotationMode.ENABLE : pdfjsLib.AnnotationMode.DISABLE,
        printAnnotationStorage: null,
      };
      
      // Render PDF page to canvas
      console.log('Starting page render...');
      const renderTask = page.render(renderContext);
      await renderTask.promise;
      console.log('Page rendered successfully');
      
      // Optionally render text layer for better quality
      if (enableTextLayer) {
        try {
          const textContent = await page.getTextContent();
          console.log('Text layer processed');
        } catch (textError) {
          console.warn('Text layer processing failed:', textError);
        }
      }
      
      // Apply post-processing for better texture quality
      if (enhanceForTexture) {
        await this.enhanceCanvasForTexture(canvas, context);
      }
      
      return {
        canvas,
        pageNumber,
        totalPages: pdf.numPages,
        width: viewport.width,
        height: viewport.height,
      };
      
    } catch (error) {
      console.error('Error rendering PDF:', error);
      
      // Enhanced fallback with better error handling
      return this.createFallbackCanvas(error, pageNumber);
    }
  }

  /**
   * Enhance canvas for better 3D texture quality
   */
  private async enhanceCanvasForTexture(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D): Promise<void> {
    try {
      // Get image data for processing
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      // Apply contrast enhancement for better visibility on 3D models
      for (let i = 0; i < data.length; i += 4) {
        // Enhance contrast slightly
        data[i] = Math.min(255, Math.max(0, (data[i] - 128) * 1.1 + 128));     // Red
        data[i + 1] = Math.min(255, Math.max(0, (data[i + 1] - 128) * 1.1 + 128)); // Green
        data[i + 2] = Math.min(255, Math.max(0, (data[i + 2] - 128) * 1.1 + 128)); // Blue
        // Alpha remains unchanged
      }
      
      // Put enhanced image data back
      context.putImageData(imageData, 0, 0);
      
    } catch (enhanceError) {
      console.warn('Canvas enhancement failed:', enhanceError);
      // Continue without enhancement
    }
  }

  /**
   * Create fallback canvas with informative error display
   */
  private createFallbackCanvas(error: any, pageNumber: number): PDFPageData {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    canvas.width = 1920;
    canvas.height = 1080;
    
    // Create gradient background
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#f8f9fa');
    gradient.addColorStop(1, '#e9ecef');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add border
    context.strokeStyle = '#dee2e6';
    context.lineWidth = 4;
    context.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
    
    // Add PDF icon (simplified)
    context.fillStyle = '#dc3545';
    context.fillRect(canvas.width / 2 - 60, 200, 120, 160);
    context.fillStyle = '#ffffff';
    context.font = 'bold 24px Arial';
    context.textAlign = 'center';
    context.fillText('PDF', canvas.width / 2, 290);
    
    // Add error message
    context.fillStyle = '#495057';
    context.font = 'bold 32px Arial';
    context.fillText('PDF Processing Issue', canvas.width / 2, 420);
    
    context.font = '24px Arial';
    context.fillText(`Page ${pageNumber} could not be rendered`, canvas.width / 2, 460);
    
    context.font = '20px Arial';
    context.fillStyle = '#6c757d';
    context.fillText('This may be due to:', canvas.width / 2, 520);
    context.fillText('• Complex PDF structure', canvas.width / 2, 550);
    context.fillText('• Unsupported PDF features', canvas.width / 2, 580);
    context.fillText('• Network connectivity issues', canvas.width / 2, 610);
    
    context.fillText('Try uploading an image file instead', canvas.width / 2, 680);
    
    // Add retry suggestion
    context.fillStyle = '#007bff';
    context.font = 'bold 18px Arial';
    context.fillText('Supported formats: JPG, PNG, WebP', canvas.width / 2, 750);
    
    return {
      canvas,
      pageNumber,
      totalPages: 1,
      width: canvas.width,
      height: canvas.height,
    };
  }

  /**
   * Get all pages from PDF with enhanced error handling
   */
  async getPDFPages(file: File): Promise<number> {
    try {
      console.log('Starting PDF page count...');
      const arrayBuffer = await file.arrayBuffer();
      console.log('File converted to ArrayBuffer, loading PDF...');
      
      // Load PDF document using the robust worker setup
      console.log('PDF loading task created, waiting for promise...');
      const pdf = await createPDFDocument(arrayBuffer, {
        cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/cmaps/`,
        cMapPacked: true,
      });
      console.log(`PDF loaded successfully with ${pdf.numPages} pages`);
      return pdf.numPages;
    } catch (error) {
      console.error('Error getting PDF pages:', error);
      
      // If PDF.js fails, try a fallback approach
      console.log('PDF.js failed, trying fallback approach...');
      try {
        // Simple fallback: just return 1 page as default
        console.log('Using fallback: assuming 1 page');
        return 1;
      } catch (fallbackError) {
        throw new Error(`Failed to get PDF pages: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }
  }

  /**
   * Convert canvas to data URL with format options
   */
  canvasToDataURL(canvas: HTMLCanvasElement, quality: number = 0.9, format: string = 'jpeg'): string {
    const mimeType = format === 'png' ? 'image/png' : 
                    format === 'webp' ? 'image/webp' : 'image/jpeg';
    return canvas.toDataURL(mimeType, quality);
  }

  /**
   * Convert canvas to blob with format options
   */
  async canvasToBlob(canvas: HTMLCanvasElement, quality: number = 0.9, format: string = 'jpeg'): Promise<Blob> {
    const mimeType = format === 'png' ? 'image/png' : 
                    format === 'webp' ? 'image/webp' : 'image/jpeg';
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob!);
      }, mimeType, quality);
    });
  }

  /**
   * Batch process multiple PDF pages
   */
  async renderMultiplePages(
    file: File,
    pageNumbers: number[],
    scale: number = 2.0,
    options: PDFRenderOptions = {}
  ): Promise<PDFPageData[]> {
    const results: PDFPageData[] = [];
    
    for (const pageNumber of pageNumbers) {
      try {
        const pageData = await this.renderPDFToCanvas(file, pageNumber, scale, options);
        results.push(pageData);
      } catch (error) {
        console.error(`Failed to render page ${pageNumber}:`, error);
        // Continue with other pages
      }
    }
    
    return results;
  }

  /**
   * Get PDF metadata
   */
  async getPDFMetadata(file: File): Promise<any> {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await createPDFDocument(arrayBuffer);
      const metadata = await pdf.getMetadata();
      
      return {
        numPages: pdf.numPages,
        info: metadata.info,
        metadata: metadata.metadata,
        fingerprints: pdf.fingerprints,
      };
    } catch (error) {
      console.error('Error getting PDF metadata:', error);
      return null;
    }
  }
}

export default PDFRenderer.getInstance();