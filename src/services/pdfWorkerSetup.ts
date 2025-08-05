import * as pdfjsLib from 'pdfjs-dist';
import { GlobalWorkerOptions } from 'pdfjs-dist';

let workerInitialized = false;
let workerFailed = false;

/**
 * Initialize PDF.js worker with local worker
 */
export async function initializePDFWorker(): Promise<boolean> {
  if (workerInitialized) return true;
  if (workerFailed) return false;

  if (typeof window === 'undefined') return false;

  try {
    // Use a simple inline worker or disable worker entirely to avoid CORS issues
    console.log('Initializing PDF.js worker with local configuration');
    
    // Option 1: Disable worker entirely (simpler, no CORS issues)
    GlobalWorkerOptions.workerSrc = '';
    workerInitialized = true;
    console.log('PDF.js worker disabled - using main thread for PDF processing');
    return true;
    
    // Option 2: If you want to use a worker, you'd need to bundle it locally
    // This would require additional build configuration
    // For now, we'll disable the worker to avoid CORS issues
    
  } catch (error) {
    console.warn('Failed to initialize PDF worker:', error);
    workerFailed = true;
    return false;
  }
}

/**
 * Create PDF document with proper worker handling
 */
export async function createPDFDocument(data: ArrayBuffer, options: any = {}) {
  const workerAvailable = await initializePDFWorker();

  const documentOptions = {
    data,
    verbosity: 0,
    disableWorker: true, // Always disable worker to avoid CORS issues
    ...options,
  };

  console.log('Creating PDF document without worker (main thread processing)');

  try {
    const loadingTask = pdfjsLib.getDocument(documentOptions);
    return await loadingTask.promise;
  } catch (error) {
    console.error('Error creating PDF document:', error);
    throw error;
  }
}

/**
 * Check if PDF.js worker is available and working
 */
export function isWorkerAvailable(): boolean {
  return workerInitialized && !workerFailed;
}

/**
 * Reset worker state (useful for testing)
 */
export function resetWorkerState(): void {
  workerInitialized = false;
  workerFailed = false;
}

/**
 * Get current worker status for debugging
 */
export function getWorkerStatus(): { initialized: boolean; failed: boolean; available: boolean } {
  return {
    initialized: workerInitialized,
    failed: workerFailed,
    available: workerInitialized && !workerFailed,
  };
}