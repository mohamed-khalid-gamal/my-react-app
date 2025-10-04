// Text compression utilities for reducing payload size
interface CompressionOptions {
  level?: number;
  threshold?: number;
}

class TextCompressor {
  private static instance: TextCompressor;
  private compressionCache = new Map<string, string>();

  static getInstance(): TextCompressor {
    if (!TextCompressor.instance) {
      TextCompressor.instance = new TextCompressor();
    }
    return TextCompressor.instance;
  }

  // Simple text compression using common patterns
  compressText(text: string, options: CompressionOptions = {}): string {
    const { level = 1, threshold = 100 } = options;
    
    // Skip compression for small texts
    if (text.length < threshold) {
      return text;
    }

    // Check cache first
    const cacheKey = `${text.length}-${level}`;
    if (this.compressionCache.has(cacheKey)) {
      return this.compressionCache.get(cacheKey)!;
    }

    let compressed = text;

    if (level >= 1) {
      // Basic compression: remove extra whitespace
      compressed = compressed
        .replace(/\s+/g, ' ')
        .replace(/\n\s*\n/g, '\n')
        .trim();
    }

    if (level >= 2) {
      // Advanced compression: remove comments and unnecessary characters
      compressed = compressed
        .replace(/<!--[\s\S]*?-->/g, '') // Remove HTML comments
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove CSS comments
        .replace(/\/\/.*$/gm, '') // Remove JS comments
        .replace(/\s*([{}();,>])\s*/g, '$1') // Remove spaces around punctuation
        .replace(/\s*([=:])\s*/g, '$1'); // Remove spaces around operators
    }

    if (level >= 3) {
      // Aggressive compression: minify common patterns
      compressed = compressed
        .replace(/\bclass\s*=\s*["']([^"']+)["']/g, (match, classes) => {
          // Compress common class names
          const compressedClasses = classes
            .replace(/\bcontainer\b/g, 'c')
            .replace(/\brow\b/g, 'r')
            .replace(/\bcol\b/g, 'cl')
            .replace(/\btext-center\b/g, 'tc')
            .replace(/\btext-left\b/g, 'tl')
            .replace(/\btext-right\b/g, 'tr')
            .replace(/\bflex\b/g, 'f')
            .replace(/\bjustify-center\b/g, 'jc')
            .replace(/\balign-center\b/g, 'ac');
          return `class="${compressedClasses}"`;
        })
        .replace(/\bid\s*=\s*["']([^"']+)["']/g, (match, id) => {
          // Compress common IDs
          const compressedId = id
            .replace(/\bheader\b/g, 'h')
            .replace(/\bfooter\b/g, 'f')
            .replace(/\bnavbar\b/g, 'n')
            .replace(/\bmain\b/g, 'm')
            .replace(/\bsidebar\b/g, 's');
          return `id="${compressedId}"`;
        });
    }

    // Cache the result
    this.compressionCache.set(cacheKey, compressed);
    
    return compressed;
  }

  // Decompress text (reverse of compression)
  decompressText(compressed: string): string {
    // This is a simplified decompression - in practice, you'd need more sophisticated logic
    return compressed
      .replace(/\s*([{}();,>])\s*/g, ' $1 ')
      .replace(/\s*([=:])\s*/g, ' $1 ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Compress JSON data
  compressJSON(data: any): string {
    const jsonString = JSON.stringify(data);
    return this.compressText(jsonString, { level: 2 });
  }

  // Compress HTML content
  compressHTML(html: string): string {
    return this.compressText(html, { level: 3 });
  }

  // Compress CSS content
  compressCSS(css: string): string {
    return this.compressText(css, { level: 3 });
  }

  // Compress JavaScript content
  compressJS(js: string): string {
    return this.compressText(js, { level: 2 });
  }

  // Get compression ratio
  getCompressionRatio(original: string, compressed: string): number {
    return ((original.length - compressed.length) / original.length) * 100;
  }

  // Clear compression cache
  clearCache(): void {
    this.compressionCache.clear();
  }
}

// Export singleton instance
export const textCompressor = TextCompressor.getInstance();

// Utility functions for common compression tasks
export const compressText = (text: string, options?: CompressionOptions) => 
  textCompressor.compressText(text, options);

export const compressJSON = (data: any) => 
  textCompressor.compressJSON(data);

export const compressHTML = (html: string) => 
  textCompressor.compressHTML(html);

export const compressCSS = (css: string) => 
  textCompressor.compressCSS(css);

export const compressJS = (js: string) => 
  textCompressor.compressJS(js);

export default textCompressor;
