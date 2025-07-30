import * as pdfjsLib from 'pdfjs-dist';

// Set up PDF.js worker - use a more reliable configuration
if (typeof window !== 'undefined') {
  // In browser environment, use a local worker or disable worker
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`;
}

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
      // Convert file to ArrayBuffer
      const arrayBuffer = await file.arrayBuffer();
      
      // Load PDF document
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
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
      throw new Error(`Failed to render PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get all pages from PDF
   */
  async getPDFPages(file: File): Promise<number> {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      return pdf.numPages;
    } catch (error) {
      console.error('Error getting PDF pages:', error);
      throw new Error(`Failed to get PDF pages: ${error instanceof Error ? error.message : 'Unknown error'}`);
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