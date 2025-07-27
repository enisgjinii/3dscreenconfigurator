export interface ImageAnalysis {
  width: number;
  height: number;
  aspectRatio: number;
  fileSize: number;
  format: string;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
  brightness: number;
  contrast: number;
  sharpness: number;
  colorDepth: number;
  compression: number;
  isOptimized: boolean;
  recommendations: string[];
}

export interface ImageOptimization {
  originalSize: number;
  optimizedSize: number;
  compressionRatio: number;
  qualityScore: number;
  optimizationApplied: boolean;
}

export class SmartImageProcessor {
  private static readonly QUALITY_THRESHOLDS = {
    excellent: { minWidth: 1920, minHeight: 1080, maxFileSize: 5 * 1024 * 1024 },
    good: { minWidth: 1280, minHeight: 720, maxFileSize: 10 * 1024 * 1024 },
    fair: { minWidth: 800, minHeight: 600, maxFileSize: 15 * 1024 * 1024 },
    poor: { minWidth: 0, minHeight: 0, maxFileSize: Infinity }
  };

  private static readonly FORMAT_WEIGHTS = {
    'image/png': 1.0,
    'image/jpeg': 0.9,
    'image/webp': 0.95,
    'application/pdf': 0.8
  };

  /**
   * Analyze image quality and provide recommendations
   */
  static async analyzeImage(file: File): Promise<ImageAnalysis> {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        const analysis = this.performAnalysis(file, img, imageData);
        resolve(analysis);
      };
      
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Perform comprehensive image analysis
   */
  private static performAnalysis(file: File, img: HTMLImageElement, imageData: ImageData): ImageAnalysis {
    const width = img.width;
    const height = img.height;
    const aspectRatio = width / height;
    const fileSize = file.size;
    const format = file.type;
    
    // Calculate quality metrics
    const brightness = this.calculateBrightness(imageData);
    const contrast = this.calculateContrast(imageData);
    const sharpness = this.calculateSharpness(imageData);
    const colorDepth = this.calculateColorDepth(imageData);
    const compression = this.calculateCompression(fileSize, width * height);
    
    // Determine quality level
    const quality = this.determineQuality(width, height, fileSize, format);
    
    // Generate recommendations
    const recommendations = this.generateRecommendations(width, height, fileSize, format, quality);
    
    return {
      width,
      height,
      aspectRatio,
      fileSize,
      format,
      quality,
      brightness,
      contrast,
      sharpness,
      colorDepth,
      compression,
      isOptimized: this.isOptimized(fileSize, width, height, format),
      recommendations
    };
  }

  /**
   * Calculate image brightness (0-1)
   */
  private static calculateBrightness(imageData: ImageData): number {
    let total = 0;
    const data = imageData.data;
    
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      total += (r + g + b) / 3;
    }
    
    return total / (data.length / 4) / 255;
  }

  /**
   * Calculate image contrast (0-1)
   */
  private static calculateContrast(imageData: ImageData): number {
    const data = imageData.data;
    const pixels = data.length / 4;
    let sum = 0;
    let sumSq = 0;
    
    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      sum += brightness;
      sumSq += brightness * brightness;
    }
    
    const mean = sum / pixels;
    const variance = (sumSq / pixels) - (mean * mean);
    return Math.sqrt(variance) / 255;
  }

  /**
   * Calculate image sharpness using edge detection
   */
  private static calculateSharpness(imageData: ImageData): number {
    const data = imageData.data;
    const width = imageData.width;
    const height = imageData.height;
    let edgeSum = 0;
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        const current = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
        const right = (data[idx + 4] + data[idx + 5] + data[idx + 6]) / 3;
        const bottom = (data[idx + width * 4] + data[idx + width * 4 + 1] + data[idx + width * 4 + 2]) / 3;
        
        const edgeX = Math.abs(current - right);
        const edgeY = Math.abs(current - bottom);
        edgeSum += Math.sqrt(edgeX * edgeX + edgeY * edgeY);
      }
    }
    
    return Math.min(edgeSum / (width * height) / 255, 1);
  }

  /**
   * Calculate color depth
   */
  private static calculateColorDepth(imageData: ImageData): number {
    const data = imageData.data;
    const uniqueColors = new Set<string>();
    
    for (let i = 0; i < data.length; i += 4) {
      const color = `${data[i]},${data[i + 1]},${data[i + 2]}`;
      uniqueColors.add(color);
    }
    
    return Math.log2(uniqueColors.size);
  }

  /**
   * Calculate compression ratio
   */
  private static calculateCompression(fileSize: number, pixelCount: number): number {
    const theoreticalSize = pixelCount * 3; // RGB
    return Math.max(0, 1 - (fileSize / theoreticalSize));
  }

  /**
   * Determine image quality level
   */
  private static determineQuality(width: number, height: number, fileSize: number, format: string): ImageAnalysis['quality'] {
    const formatWeight = this.FORMAT_WEIGHTS[format as keyof typeof this.FORMAT_WEIGHTS] || 0.5;
    const sizeScore = width * height * formatWeight;
    const fileSizeScore = fileSize <= this.QUALITY_THRESHOLDS.excellent.maxFileSize ? 1 : 
                         fileSize <= this.QUALITY_THRESHOLDS.good.maxFileSize ? 0.7 :
                         fileSize <= this.QUALITY_THRESHOLDS.fair.maxFileSize ? 0.4 : 0.1;
    
    const totalScore = sizeScore * fileSizeScore;
    
    if (totalScore >= 2000000) return 'excellent';
    if (totalScore >= 1000000) return 'good';
    if (totalScore >= 500000) return 'fair';
    return 'poor';
  }

  /**
   * Check if image is optimized
   */
  private static isOptimized(fileSize: number, width: number, height: number, format: string): boolean {
    const pixelCount = width * height;
    const expectedSize = pixelCount * 3; // Uncompressed RGB
    const compressionRatio = fileSize / expectedSize;
    
    return compressionRatio < 0.8; // 20% compression or better
  }

  /**
   * Generate optimization recommendations
   */
  private static generateRecommendations(width: number, height: number, fileSize: number, format: string, quality: ImageAnalysis['quality']): string[] {
    const recommendations: string[] = [];
    
    if (quality === 'poor') {
      recommendations.push('Consider using a higher resolution image for better quality');
      recommendations.push('Image may appear pixelated on 3D models');
    }
    
    if (fileSize > 10 * 1024 * 1024) {
      recommendations.push('Large file size may affect loading performance');
      recommendations.push('Consider compressing the image');
    }
    
    if (format === 'image/jpeg' && quality === 'excellent') {
      recommendations.push('Consider using PNG format for better quality');
    }
    
    if (width < 800 || height < 600) {
      recommendations.push('Low resolution may affect render quality');
    }
    
    if (width > 4000 || height > 3000) {
      recommendations.push('Very high resolution may impact performance');
      recommendations.push('Consider resizing for optimal performance');
    }
    
    return recommendations;
  }

  /**
   * Optimize image for 3D rendering
   */
  static async optimizeForRendering(file: File, targetWidth?: number, targetHeight?: number): Promise<ImageOptimization> {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const img = new Image();
      
      img.onload = () => {
        const originalSize = file.size;
        
        // Calculate optimal dimensions
        const optimalWidth = targetWidth || Math.min(img.width, 1920);
        const optimalHeight = targetHeight || Math.min(img.height, 1080);
        
        // Maintain aspect ratio
        const aspectRatio = img.width / img.height;
        const finalWidth = Math.min(optimalWidth, optimalHeight * aspectRatio);
        const finalHeight = Math.min(optimalHeight, optimalWidth / aspectRatio);
        
        canvas.width = finalWidth;
        canvas.height = finalHeight;
        
        // High-quality scaling
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, finalWidth, finalHeight);
        
        // Convert to optimized format
        canvas.toBlob((blob) => {
          if (blob) {
            const optimizedSize = blob.size;
            const compressionRatio = optimizedSize / originalSize;
            const qualityScore = Math.max(0, 1 - compressionRatio);
            
            resolve({
              originalSize,
              optimizedSize,
              compressionRatio,
              qualityScore,
              optimizationApplied: optimizedSize < originalSize
            });
          }
        }, 'image/webp', 0.9);
      };
      
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Auto-crop image to fit model requirements
   */
  static async autoCrop(file: File, targetAspectRatio: number): Promise<Blob> {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const img = new Image();
      
      img.onload = () => {
        const imgAspectRatio = img.width / img.height;
        
        let cropWidth, cropHeight, cropX, cropY;
        
        if (imgAspectRatio > targetAspectRatio) {
          // Image is wider than target
          cropHeight = img.height;
          cropWidth = img.height * targetAspectRatio;
          cropX = (img.width - cropWidth) / 2;
          cropY = 0;
        } else {
          // Image is taller than target
          cropWidth = img.width;
          cropHeight = img.width / targetAspectRatio;
          cropX = 0;
          cropY = (img.height - cropHeight) / 2;
        }
        
        canvas.width = cropWidth;
        canvas.height = cropHeight;
        
        ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
        
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
        }, 'image/webp', 0.9);
      };
      
      img.src = URL.createObjectURL(file);
    });
  }
} 