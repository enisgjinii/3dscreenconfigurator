import * as pdfjsLib from 'pdfjs-dist';
import { GlobalWorkerOptions } from 'pdfjs-dist';

let workerInitialized = false;
let workerFailed = false;

/**
 * Initialize PDF.js worker with multiple fallback options
 */
export async function initializePDFWorker(): Promise<boolean> {
  if (workerInitialized) return true;
  if (workerFailed) return false;

  if (typeof window === 'undefined') return false;

  const workerSources = [
    // Try unpkg first (usually more reliable)
    `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`,
    // Try jsdelivr as backup
    `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`,
    // Try cdnjs as last resort
    `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`,
  ];

  for (const workerSrc of workerSources) {
    try {
      console.log(`Trying PDF.js worker from: ${workerSrc}`);

      // Test if the worker URL is accessible
      const response = await fetch(workerSrc, { method: 'HEAD' });
      if (response.ok) {
        GlobalWorkerOptions.workerSrc = workerSrc;
        console.log(`PDF.js worker successfully configured with: ${workerSrc}`);
        workerInitialized = true;
        return true;
      }
    } catch (error) {
      console.warn(`Failed to load worker from ${workerSrc}:`, error);
      continue;
    }
  }

  // If all worker sources fail, disable worker entirely
  console.warn('All PDF.js worker sources failed, disabling worker');
  workerFailed = true;
  return false;
}

/**
 * Create PDF document with proper worker handling
 */
export async function createPDFDocument(data: ArrayBuffer, options: any = {}) {
  const workerAvailable = await initializePDFWorker();

  const documentOptions = {
    data,
    verbosity: 0,
    ...options,
  };

  if (!workerAvailable) {
    // Disable worker if initialization failed
    documentOptions.disableWorker = true;
    console.log('Creating PDF document without worker');
  } else {
    console.log('Creating PDF document with worker');
  }

  try {
    const loadingTask = pdfjsLib.getDocument(documentOptions);
    return await loadingTask.promise;
  } catch (error) {
    if (!workerFailed && error instanceof Error && error.message?.includes('worker')) {
      console.warn('Worker failed during document creation, retrying without worker');
      workerFailed = true;

      // Retry without worker
      const fallbackOptions = {
        ...documentOptions,
        disableWorker: true,
      };

      const fallbackTask = pdfjsLib.getDocument(fallbackOptions);
      return await fallbackTask.promise;
    }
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