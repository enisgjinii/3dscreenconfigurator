import * as THREE from 'three';
import AdvancedPDFProcessor, { PDFProcessingOptions } from './advancedPDFProcessor';

export interface TextureOptimizationOptions {
    minFilter?: THREE.TextureFilter;
    magFilter?: THREE.MagnificationTextureFilter;
    wrapS?: THREE.Wrapping;
    wrapT?: THREE.Wrapping;
    generateMipmaps?: boolean;
    flipY?: boolean;
    format?: any; // Handle both PixelFormat and AnyPixelFormat
    type?: THREE.TextureDataType;
    anisotropy?: number;
    colorSpace?: string;
}

export interface OptimizedPDFTexture {
    texture: THREE.Texture;
    dataURL: string;
    metadata: {
        originalWidth: number;
        originalHeight: number;
        processedWidth: number;
        processedHeight: number;
        processingTime: number;
        quality: string;
        pageNumber: number;
        totalPages: number;
        fileSize: number;
        compressionRatio: number;
    };
}

export class PDFTextureOptimizer {
    private static instance: PDFTextureOptimizer;

    private constructor() { }

    static getInstance(): PDFTextureOptimizer {
        if (!PDFTextureOptimizer.instance) {
            PDFTextureOptimizer.instance = new PDFTextureOptimizer();
        }
        return PDFTextureOptimizer.instance;
    }

    /**
     * Create optimized 3D texture from PDF file
     */
    async createOptimizedTexture(
        file: File,
        pageNumber: number = 1,
        processingOptions: PDFProcessingOptions = {},
        textureOptions: TextureOptimizationOptions = {}
    ): Promise<OptimizedPDFTexture> {

        const startTime = performance.now();

        // Process PDF with advanced processor
        const result = await AdvancedPDFProcessor.processPDFForTexture(
            file,
            pageNumber,
            processingOptions
        );

        // Create THREE.js texture from processed canvas
        const texture = new THREE.CanvasTexture(result.canvas);

        // Apply texture optimizations
        this.applyTextureOptimizations(texture, textureOptions);

        // Calculate compression ratio
        const originalSize = file.size;
        const processedSize = this.estimateTextureSize(result.canvas);
        const compressionRatio = processedSize / originalSize;

        const totalTime = performance.now() - startTime;

        return {
            texture,
            dataURL: result.dataURL,
            metadata: {
                originalWidth: result.originalWidth,
                originalHeight: result.originalHeight,
                processedWidth: result.processedWidth,
                processedHeight: result.processedHeight,
                processingTime: totalTime,
                quality: processingOptions.quality || 'high',
                pageNumber: result.pageNumber,
                totalPages: result.totalPages,
                fileSize: originalSize,
                compressionRatio,
            }
        };
    }

    /**
     * Apply advanced texture optimizations for 3D rendering
     */
    private applyTextureOptimizations(
        texture: THREE.Texture,
        options: TextureOptimizationOptions
    ): void {

        const {
            minFilter = THREE.LinearMipmapLinearFilter,
            magFilter = THREE.LinearFilter,
            wrapS = THREE.ClampToEdgeWrapping,
            wrapT = THREE.ClampToEdgeWrapping,
            generateMipmaps = true,
            flipY = false,
            format = THREE.RGBAFormat,
            type = THREE.UnsignedByteType,
            anisotropy = 16,
            colorSpace = 'srgb',
        } = options;

        // Basic texture settings with safe assignments
        texture.minFilter = minFilter;
        texture.magFilter = magFilter;
        texture.wrapS = wrapS;
        texture.wrapT = wrapT;
        texture.generateMipmaps = generateMipmaps;
        texture.flipY = flipY;

        // Safely assign format and type
        try {
            // Use type assertion to handle different format types
            (texture as any).format = format;
            texture.type = type;
        } catch (formatError) {
            console.warn('Failed to set texture format/type:', formatError);
            // Use safe defaults
            texture.format = THREE.RGBAFormat;
            texture.type = THREE.UnsignedByteType;
        }

        // Set color space
        texture.colorSpace = colorSpace;

        // Advanced settings for better quality
        if (texture.image && texture.image.width && texture.image.height) {
            // Enable anisotropic filtering for better quality at angles
            try {
                const renderer = this.getRenderer();
                if (renderer && renderer.capabilities) {
                    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
                    texture.anisotropy = Math.min(anisotropy, maxAnisotropy);
                } else {
                    // Fallback to a reasonable default if renderer is not available
                    texture.anisotropy = Math.min(anisotropy, 16);
                }
            } catch (anisotropyError) {
                console.warn('Failed to set anisotropy:', anisotropyError);
                texture.anisotropy = 1; // Safe fallback
            }
        } else {
            // Set a default anisotropy value
            texture.anisotropy = Math.min(anisotropy, 4);
        }

        // Force texture update
        texture.needsUpdate = true;

        console.log('Applied texture optimizations:', {
            minFilter: this.getFilterName(minFilter),
            magFilter: this.getFilterName(magFilter as THREE.TextureFilter),
            wrapS: this.getWrapName(wrapS),
            wrapT: this.getWrapName(wrapT),
            anisotropy: texture.anisotropy,
            generateMipmaps,
            flipY,
            colorSpace,
            textureSize: texture.image ? `${texture.image.width}x${texture.image.height}` : 'unknown',
        });
    }

    /**
     * Get optimal texture settings for different model types
     */
    getOptimalTextureSettings(modelType: string): TextureOptimizationOptions {
        const settings = {
            'screen': {
                minFilter: THREE.LinearMipmapLinearFilter,
                magFilter: THREE.LinearFilter,
                wrapS: THREE.ClampToEdgeWrapping,
                wrapT: THREE.ClampToEdgeWrapping,
                generateMipmaps: true,
                flipY: false,
                anisotropy: 16,
                colorSpace: 'srgb',
            },
            'banner': {
                minFilter: THREE.LinearMipmapLinearFilter,
                magFilter: THREE.LinearFilter,
                wrapS: THREE.RepeatWrapping,
                wrapT: THREE.RepeatWrapping,
                generateMipmaps: true,
                flipY: false,
                anisotropy: 8,
                colorSpace: 'srgb',
            },
            'table-stand': {
                minFilter: THREE.LinearMipmapLinearFilter,
                magFilter: THREE.LinearFilter,
                wrapS: THREE.ClampToEdgeWrapping,
                wrapT: THREE.ClampToEdgeWrapping,
                generateMipmaps: true,
                flipY: false,
                anisotropy: 4,
                colorSpace: 'srgb',
            },
            'main-panel': {
                minFilter: THREE.LinearMipmapLinearFilter,
                magFilter: THREE.LinearFilter,
                wrapS: THREE.ClampToEdgeWrapping,
                wrapT: THREE.ClampToEdgeWrapping,
                generateMipmaps: true,
                flipY: false,
                anisotropy: 16,
                colorSpace: 'srgb',
            },
            'main-panel-feet': {
                minFilter: THREE.LinearMipmapLinearFilter,
                magFilter: THREE.LinearFilter,
                wrapS: THREE.ClampToEdgeWrapping,
                wrapT: THREE.ClampToEdgeWrapping,
                generateMipmaps: true,
                flipY: false,
                anisotropy: 16,
                colorSpace: 'srgb',
            },
        };

        return settings[modelType as keyof typeof settings] || settings['screen'];
    }

    /**
     * Batch process multiple PDF pages with optimization
     */
    async createOptimizedTextureSet(
        file: File,
        pageNumbers: number[],
        processingOptions: PDFProcessingOptions = {},
        textureOptions: TextureOptimizationOptions = {}
    ): Promise<OptimizedPDFTexture[]> {

        const results: OptimizedPDFTexture[] = [];

        for (const pageNumber of pageNumbers) {
            try {
                const optimizedTexture = await this.createOptimizedTexture(
                    file,
                    pageNumber,
                    processingOptions,
                    textureOptions
                );
                results.push(optimizedTexture);
            } catch (error) {
                console.error(`Failed to optimize texture for page ${pageNumber}:`, error);
            }
        }

        return results;
    }

    /**
     * Estimate texture memory usage
     */
    private estimateTextureSize(canvas: HTMLCanvasElement): number {
        const width = canvas.width;
        const height = canvas.height;
        const bytesPerPixel = 4; // RGBA
        return width * height * bytesPerPixel;
    }

    /**
     * Get current WebGL renderer (if available)
     */
    private getRenderer(): THREE.WebGLRenderer | null {
        // Try to get renderer from global context or canvas
        const canvas = document.querySelector('canvas');
        if (canvas && (canvas as any).__three_renderer) {
            return (canvas as any).__three_renderer;
        }
        return null;
    }

    /**
     * Get human-readable filter name for debugging
     */
    private getFilterName(filter: THREE.TextureFilter | THREE.MagnificationTextureFilter): string {
        const filterNames: Record<number, string> = {
            [THREE.NearestFilter]: 'Nearest',
            [THREE.LinearFilter]: 'Linear',
            [THREE.NearestMipmapNearestFilter]: 'NearestMipmapNearest',
            [THREE.NearestMipmapLinearFilter]: 'NearestMipmapLinear',
            [THREE.LinearMipmapNearestFilter]: 'LinearMipmapNearest',
            [THREE.LinearMipmapLinearFilter]: 'LinearMipmapLinear',
        };
        return filterNames[filter as number] || 'Unknown';
    }

    /**
     * Get human-readable wrap name for debugging
     */
    private getWrapName(wrap: THREE.Wrapping): string {
        const wrapNames = {
            [THREE.RepeatWrapping]: 'Repeat',
            [THREE.ClampToEdgeWrapping]: 'ClampToEdge',
            [THREE.MirroredRepeatWrapping]: 'MirroredRepeat',
        };
        return wrapNames[wrap] || 'Unknown';
    }

    /**
     * Dispose of texture resources properly
     */
    disposeTexture(texture: THREE.Texture): void {
        if (texture) {
            texture.dispose();
            console.log('Texture disposed properly');
        }
    }

    /**
     * Validate that PDF texture processing is working correctly
     */
    async validatePDFProcessing(): Promise<{ success: boolean; message: string; details?: any }> {
        try {
            // Create a simple test PDF blob
            const testPDFData = new Uint8Array([
                0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x34, // %PDF-1.4
                0x0A, 0x31, 0x20, 0x30, 0x20, 0x6F, 0x62, 0x6A, // \n1 0 obj
                0x0A, 0x3C, 0x3C, 0x2F, 0x54, 0x79, 0x70, 0x65, // \n<</Type
                0x2F, 0x43, 0x61, 0x74, 0x61, 0x6C, 0x6F, 0x67, // /Catalog
                0x2F, 0x50, 0x61, 0x67, 0x65, 0x73, 0x20, 0x32, // /Pages 2
                0x20, 0x30, 0x20, 0x52, 0x3E, 0x3E, 0x0A, 0x65, //  0 R>>\ne
                0x6E, 0x64, 0x6F, 0x62, 0x6A, 0x0A, 0x78, 0x72, // ndobj\nxr
                0x65, 0x66, 0x0A, 0x30, 0x20, 0x33, 0x0A, 0x30, // ef\n0 3\n0
                0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x30, // 00000000
                0x30, 0x20, 0x36, 0x35, 0x35, 0x33, 0x35, 0x20, // 0 65535 
                0x66, 0x20, 0x0A, 0x74, 0x72, 0x61, 0x69, 0x6C, // f \ntrail
                0x65, 0x72, 0x0A, 0x3C, 0x3C, 0x2F, 0x53, 0x69, // er\n<</Si
                0x7A, 0x65, 0x20, 0x33, 0x2F, 0x52, 0x6F, 0x6F, // ze 3/Roo
                0x74, 0x20, 0x31, 0x20, 0x30, 0x20, 0x52, 0x3E, // t 1 0 R>
                0x3E, 0x0A, 0x73, 0x74, 0x61, 0x72, 0x74, 0x78, // >\nstartx
                0x72, 0x65, 0x66, 0x0A, 0x39, 0x0A, 0x25, 0x25, // ref\n9\n%%
                0x45, 0x4F, 0x46                                // EOF
            ]);

            const testFile = new File([testPDFData], 'test.pdf', { type: 'application/pdf' });

            // Try to process the test PDF
            const result = await this.createOptimizedTexture(testFile, 1, { quality: 'low' });

            return {
                success: true,
                message: 'PDF texture processing is working correctly',
                details: {
                    processingTime: result.metadata.processingTime,
                    textureSize: `${result.metadata.processedWidth}x${result.metadata.processedHeight}`,
                    quality: result.metadata.quality,
                }
            };
        } catch (error) {
            return {
                success: false,
                message: `PDF texture processing failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
                details: { error: error instanceof Error ? error.stack : error }
            };
        }
    }

    /**
     * Get texture memory usage information
     */
    getTextureInfo(texture: THREE.Texture): any {
        if (!texture.image) return null;

        const width = texture.image.width || 0;
        const height = texture.image.height || 0;
        const bytesPerPixel = 4; // Assuming RGBA
        const memoryUsage = width * height * bytesPerPixel;

        return {
            width,
            height,
            memoryUsage,
            memoryUsageMB: (memoryUsage / (1024 * 1024)).toFixed(2),
            format: this.getFormatName(texture.format),
            type: this.getTypeName(texture.type),
            minFilter: this.getFilterName(texture.minFilter),
            magFilter: this.getFilterName(texture.magFilter as THREE.TextureFilter),
            wrapS: this.getWrapName(texture.wrapS),
            wrapT: this.getWrapName(texture.wrapT),
            anisotropy: texture.anisotropy,
            generateMipmaps: texture.generateMipmaps,
            flipY: texture.flipY,
        };
    }

    private getFormatName(format: any): string {
        // Handle both old and new Three.js format constants
        const formatNames: Record<number, string> = {
            1019: 'Alpha',        // THREE.AlphaFormat
            1020: 'RGB',          // THREE.RGBFormat  
            1021: 'RGBA',         // THREE.RGBAFormat
            1028: 'Red',          // THREE.RedFormat
            1029: 'RG',           // THREE.RGFormat
            33776: 'RGBA_S3TC_DXT1', // Compressed format
            33777: 'RGBA_S3TC_DXT3', // Compressed format
            33778: 'RGBA_S3TC_DXT5', // Compressed format
            35840: 'RGB_ETC1',    // ETC1 compressed format
            37492: 'RGB_ETC2',    // ETC2 compressed format
            37496: 'RGBA_ETC2_EAC', // ETC2 with alpha
        };

        // Try to get format name by value
        const formatValue = format as number;
        if (formatNames[formatValue]) {
            return formatNames[formatValue];
        }

        // Fallback: try to match known constants
        try {
            if (format === THREE.RGBAFormat) return 'RGBA';
            if (format === THREE.RGBFormat) return 'RGB';
            if ((THREE as any).AlphaFormat && format === (THREE as any).AlphaFormat) return 'Alpha';
            if ((THREE as any).RedFormat && format === (THREE as any).RedFormat) return 'Red';
            if ((THREE as any).RGFormat && format === (THREE as any).RGFormat) return 'RG';
        } catch (e) {
            // Ignore errors accessing potentially undefined constants
        }

        return `Unknown(${formatValue})`;
    }

    private getTypeName(type: THREE.TextureDataType): string {
        const typeNames: Record<number, string> = {
            [THREE.UnsignedByteType]: 'UnsignedByte',
            [THREE.ByteType]: 'Byte',
            [THREE.ShortType]: 'Short',
            [THREE.UnsignedShortType]: 'UnsignedShort',
            [THREE.IntType]: 'Int',
            [THREE.UnsignedIntType]: 'UnsignedInt',
            [THREE.FloatType]: 'Float',
            [THREE.HalfFloatType]: 'HalfFloat',
        };
        return typeNames[type as number] || 'Unknown';
    }
}

export default PDFTextureOptimizer.getInstance();