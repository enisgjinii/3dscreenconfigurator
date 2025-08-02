import * as pdfjsLib from 'pdfjs-dist';

// Note: We'll handle PDF processing without worker configuration
// to avoid CDN loading issues

export interface PDFPageData {
  canvas: HTMLCanvasElement;
  pageNumber: number;
  totalPages: number;
  width: number;
  height: number;
}

export class PDFRenderer {
  private static instance: PDFRenderer;
  
  private constructor() {}
  
  static getInstance(): PDFRenderer {
    if (!PDFRenderer.instance) {
      PDFRenderer.instance = new PDFRenderer();
    }
    return PDFRenderer.instance;
  }

  /**
   * Convert PDF file to canvas texture
   */
  async renderPDFToCanvas(
    file: File, 
    pageNumber: number = 1,
    scale: number = 2.0
  ): Promise<PDFPageData> {
    try {
      console.log('Starting PDF rendering...');
      // Convert file to ArrayBuffer
      const arrayBuffer = await file.arrayBuffer();
      console.log('File converted to ArrayBuffer, loading PDF...');
      
      // Load PDF document with basic configuration
      const loadingTask = pdfjsLib.getDocument({ 
        data: arrayBuffer
      });
      console.log('PDF loading task created, waiting for promise...');
      const pdf = await loadingTask.promise;
      
      // Get the specified page
      const page = await pdf.getPage(pageNumber);
      
      // Calculate viewport
      const viewport = page.getViewport({ scale });
      
      // Create canvas
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d')!;
      
      // Set canvas dimensions
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      
      // Render PDF page to canvas
      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };
      
      await page.render(renderContext).promise;
      
      return {
        canvas,
        pageNumber,
        totalPages: pdf.numPages,
        width: viewport.width,
        height: viewport.height,
      };
    } catch (error) {
      console.error('Error rendering PDF:', error);
      
      // If PDF.js fails, try a fallback approach
      console.log('PDF.js rendering failed, trying fallback approach...');
      try {
        // Create a simple fallback canvas with error message
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d')!;
        canvas.width = 800;
        canvas.height = 600;
        
        // Draw error message on canvas
        context.fillStyle = '#f0f0f0';
        context.fillRect(0, 0, 800, 600);
        context.fillStyle = '#333';
        context.font = '16px Arial';
        context.textAlign = 'center';
        context.fillText('PDF processing failed', 400, 280);
        context.fillText('Please try an image file instead', 400, 310);
        
        return {
          canvas,
          pageNumber: 1,
          totalPages: 1,
          width: 800,
          height: 600,
        };
      } catch (fallbackError) {
        throw new Error(`Failed to render PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }
  }

  /**
   * Get all pages from PDF
   */
  async getPDFPages(file: File): Promise<number> {
    try {
      console.log('Starting PDF page count...');
      const arrayBuffer = await file.arrayBuffer();
      console.log('File converted to ArrayBuffer, loading PDF...');
      
      // Load PDF document with basic configuration
      const loadingTask = pdfjsLib.getDocument({ 
        data: arrayBuffer
      });
      
      console.log('PDF loading task created, waiting for promise...');
      const pdf = await loadingTask.promise;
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
   * Convert canvas to data URL
   */
  canvasToDataURL(canvas: HTMLCanvasElement, quality: number = 0.9): string {
    return canvas.toDataURL('image/jpeg', quality);
  }

  /**
   * Convert canvas to blob
   */
  async canvasToBlob(canvas: HTMLCanvasElement, quality: number = 0.9): Promise<Blob> {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob!);
      }, 'image/jpeg', quality);
    });
  }
}

export default PDFRenderer.getInstance(); 