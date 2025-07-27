export interface ValidationResult {
  isValid: boolean;
  score: number;
  errors: string[];
  warnings: string[];
  suggestions: string[];
  metadata: {
    fileSize: number;
    format: string;
    dimensions: { width: number; height: number };
    quality: 'excellent' | 'good' | 'fair' | 'poor';
  };
}

export interface ValidationRule {
  id: string;
  name: string;
  description: string;
  validate: (file: File) => Promise<{ passed: boolean; message?: string }>;
  weight: number;
}

export class SmartValidationService {
  private static readonly VALIDATION_RULES: ValidationRule[] = [
    {
      id: 'file-size',
      name: 'File Size Check',
      description: 'Validates file size is within acceptable limits',
      validate: async (file: File) => {
        const maxSize = 20 * 1024 * 1024; // 20MB
        const passed = file.size <= maxSize;
        return {
          passed,
          message: passed ? undefined : `File size (${(file.size / 1024 / 1024).toFixed(1)}MB) exceeds maximum (20MB)`
        };
      },
      weight: 0.2
    },
    {
      id: 'format-support',
      name: 'Format Support',
      description: 'Checks if file format is supported',
      validate: async (file: File) => {
        const supportedFormats = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
        const passed = supportedFormats.includes(file.type);
        return {
          passed,
          message: passed ? undefined : `Unsupported format: ${file.type}`
        };
      },
      weight: 0.3
    },
    {
      id: 'dimensions',
      name: 'Image Dimensions',
      description: 'Validates image dimensions are appropriate',
      validate: async (file: File) => {
        if (file.type === 'application/pdf') {
          return { passed: true }; // PDFs are handled separately
        }

        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            const minWidth = 200;
            const minHeight = 200;
            const maxWidth = 8000;
            const maxHeight = 8000;
            
            const passed = img.width >= minWidth && img.height >= minHeight && 
                         img.width <= maxWidth && img.height <= maxHeight;
            
            resolve({
              passed,
              message: passed ? undefined : 
                `Dimensions (${img.width}x${img.height}) must be between ${minWidth}x${minHeight} and ${maxWidth}x${maxHeight}`
            });
          };
          img.onerror = () => {
            resolve({
              passed: false,
              message: 'Unable to read image dimensions'
            });
          };
          img.src = URL.createObjectURL(file);
        });
      },
      weight: 0.25
    },
    {
      id: 'aspect-ratio',
      name: 'Aspect Ratio',
      description: 'Checks if aspect ratio is reasonable',
      validate: async (file: File) => {
        if (file.type === 'application/pdf') {
          return { passed: true };
        }

        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            const aspectRatio = img.width / img.height;
            const minRatio = 0.1; // Very tall images
            const maxRatio = 10;   // Very wide images
            
            const passed = aspectRatio >= minRatio && aspectRatio <= maxRatio;
            
            resolve({
              passed,
              message: passed ? undefined : 
                `Aspect ratio (${aspectRatio.toFixed(2)}) is outside acceptable range (${minRatio}-${maxRatio})`
            });
          };
          img.onerror = () => {
            resolve({
              passed: false,
              message: 'Unable to calculate aspect ratio'
            });
          };
          img.src = URL.createObjectURL(file);
        });
      },
      weight: 0.15
    },
    {
      id: 'image-quality',
      name: 'Image Quality',
      description: 'Analyzes image quality for 3D rendering',
      validate: async (file: File) => {
        if (file.type === 'application/pdf') {
          return { passed: true };
        }

        return new Promise((resolve) => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d')!;
          const img = new Image();
          
          img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            
            const imageData = ctx.getImageData(0, 0, img.width, img.height);
            const brightness = this.calculateBrightness(imageData);
            const contrast = this.calculateContrast(imageData);
            
            // Quality thresholds
            const minBrightness = 0.1;
            const maxBrightness = 0.9;
            const minContrast = 0.05;
            
            const brightnessOk = brightness >= minBrightness && brightness <= maxBrightness;
            const contrastOk = contrast >= minContrast;
            
            const passed = brightnessOk && contrastOk;
            
            resolve({
              passed,
              message: passed ? undefined : 
                `Image quality issues: ${!brightnessOk ? 'Brightness outside range' : ''}${!brightnessOk && !contrastOk ? ', ' : ''}${!contrastOk ? 'Low contrast' : ''}`
            });
          };
          
          img.onerror = () => {
            resolve({
              passed: false,
              message: 'Unable to analyze image quality'
            });
          };
          
          img.src = URL.createObjectURL(file);
        });
      },
      weight: 0.1
    }
  ];

  /**
   * Validate a file comprehensively
   */
  static async validateFile(file: File): Promise<ValidationResult> {
    const errors: string[] = [];
    const warnings: string[] = [];
    const suggestions: string[] = [];
    let totalScore = 0;
    let totalWeight = 0;

    // Run all validation rules
    for (const rule of this.VALIDATION_RULES) {
      try {
        const result = await rule.validate(file);
        totalWeight += rule.weight;
        
        if (result.passed) {
          totalScore += rule.weight;
        } else {
          errors.push(`${rule.name}: ${result.message}`);
        }
      } catch (error) {
        errors.push(`${rule.name}: Validation failed`);
      }
    }

    // Calculate final score
    const score = totalWeight > 0 ? totalScore / totalWeight : 0;

    // Generate metadata
    const metadata = await this.generateMetadata(file);

    // Generate suggestions based on validation results
    this.generateSuggestions(metadata, errors, warnings, suggestions);

    return {
      isValid: errors.length === 0,
      score,
      errors,
      warnings,
      suggestions,
      metadata
    };
  }

  /**
   * Generate file metadata
   */
  private static async generateMetadata(file: File): Promise<ValidationResult['metadata']> {
    const format = file.type;
    const fileSize = file.size;
    
    let width = 0;
    let height = 0;
    let quality: ValidationResult['metadata']['quality'] = 'poor';

    if (format.startsWith('image/')) {
      const dimensions = await this.getImageDimensions(file);
      width = dimensions.width;
      height = dimensions.height;
      quality = this.determineQuality(width, height, fileSize, format);
    } else if (format === 'application/pdf') {
      width = 800; // Default PDF dimensions
      height = 600;
      quality = 'good';
    }

    return {
      fileSize,
      format,
      dimensions: { width, height },
      quality
    };
  }

  /**
   * Get image dimensions
   */
  private static getImageDimensions(file: File): Promise<{ width: number; height: number }> {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.onerror = () => {
        resolve({ width: 0, height: 0 });
      };
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Determine image quality level
   */
  private static determineQuality(width: number, height: number, fileSize: number, format: string): ValidationResult['metadata']['quality'] {
    const pixelCount = width * height;
    const formatWeight = format === 'image/png' ? 1.0 : format === 'image/webp' ? 0.95 : 0.9;
    const sizeScore = pixelCount * formatWeight;
    const fileSizeScore = fileSize <= 5 * 1024 * 1024 ? 1 : 
                         fileSize <= 10 * 1024 * 1024 ? 0.7 :
                         fileSize <= 15 * 1024 * 1024 ? 0.4 : 0.1;
    
    const totalScore = sizeScore * fileSizeScore;
    
    if (totalScore >= 2000000) return 'excellent';
    if (totalScore >= 1000000) return 'good';
    if (totalScore >= 500000) return 'fair';
    return 'poor';
  }

  /**
   * Generate suggestions based on validation results
   */
  private static generateSuggestions(
    metadata: ValidationResult['metadata'],
    errors: string[],
    warnings: string[],
    suggestions: string[]
  ): void {
    // File size suggestions
    if (metadata.fileSize > 10 * 1024 * 1024) {
      suggestions.push('Consider compressing the image to improve loading speed');
    }

    // Format suggestions
    if (metadata.format === 'image/jpeg' && metadata.quality === 'excellent') {
      suggestions.push('Consider using PNG format for better quality');
    }

    // Dimension suggestions
    if (metadata.dimensions.width < 800 || metadata.dimensions.height < 600) {
      suggestions.push('Low resolution may affect render quality');
    }

    if (metadata.dimensions.width > 4000 || metadata.dimensions.height > 3000) {
      suggestions.push('Very high resolution may impact performance');
    }

    // Quality suggestions
    if (metadata.quality === 'poor') {
      suggestions.push('Consider using a higher quality image for better results');
    }

    // General suggestions
    if (errors.length === 0 && warnings.length === 0) {
      suggestions.push('File is well-optimized for 3D rendering');
    }
  }

  /**
   * Calculate image brightness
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
   * Calculate image contrast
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
   * Validate file for specific model requirements
   */
  static async validateForModel(file: File, modelRequirements: { width: number; height: number }): Promise<ValidationResult> {
    const baseValidation = await this.validateFile(file);
    
    // Add model-specific validation
    if (file.type.startsWith('image/')) {
      const dimensions = await this.getImageDimensions(file);
      const aspectRatio = dimensions.width / dimensions.height;
      const targetAspectRatio = modelRequirements.width / modelRequirements.height;
      
      const aspectRatioDiff = Math.abs(aspectRatio - targetAspectRatio);
      if (aspectRatioDiff > 0.1) {
        baseValidation.warnings.push(
          `Aspect ratio (${aspectRatio.toFixed(2)}) differs from model requirement (${targetAspectRatio.toFixed(2)})`
        );
        baseValidation.suggestions.push('Consider cropping the image to match the model aspect ratio');
      }
      
      if (dimensions.width < modelRequirements.width || dimensions.height < modelRequirements.height) {
        baseValidation.warnings.push(
          `Image resolution (${dimensions.width}x${dimensions.height}) is lower than recommended (${modelRequirements.width}x${modelRequirements.height})`
        );
        baseValidation.suggestions.push('Consider using a higher resolution image for better quality');
      }
    }
    
    return baseValidation;
  }

  /**
   * Get validation rules
   */
  static getValidationRules(): ValidationRule[] {
    return this.VALIDATION_RULES;
  }

  /**
   * Add custom validation rule
   */
  static addValidationRule(rule: ValidationRule): void {
    this.VALIDATION_RULES.push(rule);
  }
} 