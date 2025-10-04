// Resource preloader for optimizing critical resource loading
interface PreloadOptions {
  priority?: 'high' | 'low';
  crossorigin?: 'anonymous' | 'use-credentials';
  as?: 'script' | 'style' | 'image' | 'font' | 'fetch';
  type?: string;
}

class ResourcePreloader {
  private static instance: ResourcePreloader;
  private preloadedResources = new Set<string>();
  private loadingPromises = new Map<string, Promise<void>>();

  static getInstance(): ResourcePreloader {
    if (!ResourcePreloader.instance) {
      ResourcePreloader.instance = new ResourcePreloader();
    }
    return ResourcePreloader.instance;
  }

  // Preload a resource
  preloadResource(url: string, options: PreloadOptions = {}): Promise<void> {
    if (this.preloadedResources.has(url)) {
      return Promise.resolve();
    }

    if (this.loadingPromises.has(url)) {
      return this.loadingPromises.get(url)!;
    }

    const promise = this.loadResource(url, options);
    this.loadingPromises.set(url, promise);
    
    promise.then(() => {
      this.preloadedResources.add(url);
      this.loadingPromises.delete(url);
    });

    return promise;
  }

  private loadResource(url: string, options: PreloadOptions): Promise<void> {
    return new Promise((resolve, reject) => {
      const link = document.createElement('link');
      const priority = options.priority || 'low';
      const rel = priority === 'high' ? 'preload' : 'prefetch';
      link.rel = rel;
      link.href = url;
      
      // Only set `as` when rel is preload to avoid Chrome warnings
      if (rel === 'preload' && options.as) {
        link.as = options.as;
      }
      
      if (options.crossorigin) {
        link.crossOrigin = options.crossorigin;
      }
      
      if (options.type) {
        link.type = options.type;
      }

      link.onload = () => resolve();
      link.onerror = () => reject(new Error(`Failed to ${rel} resource: ${url}`));
      
      // Defer low-priority prefetch until after load to avoid "preloaded but not used" warnings
      if (rel === 'prefetch' && document.readyState !== 'complete') {
        window.addEventListener('load', () => document.head.appendChild(link), { once: true });
      } else {
        document.head.appendChild(link);
      }
    });
  }

  // Preload critical images
  preloadImages(imageUrls: string[]): Promise<void[]> {
    return Promise.all(
      imageUrls.map(url => 
        this.preloadResource(url, { as: 'image', priority: 'high' })
      )
    );
  }

  // Preload critical fonts
  preloadFonts(fontUrls: string[]): Promise<void[]> {
    return Promise.all(
      fontUrls.map(url => 
        this.preloadResource(url, { 
          as: 'font', 
          crossorigin: 'anonymous',
          type: 'font/woff2',
          priority: 'low'
        })
      )
    );
  }

  // Preload critical scripts
  preloadScripts(scriptUrls: string[]): Promise<void[]> {
    return Promise.all(
      scriptUrls.map(url => 
        this.preloadResource(url, { as: 'script', priority: 'low' })
      )
    );
  }

  // Preload critical stylesheets
  preloadStyles(styleUrls: string[]): Promise<void[]> {
    return Promise.all(
      styleUrls.map(url => 
        this.preloadResource(url, { as: 'style', priority: 'low' })
      )
    );
  }

  // Preload API endpoints
  preloadAPI(apiUrls: string[]): Promise<void[]> {
    return Promise.all(
      apiUrls.map(url => 
        this.preloadResource(url, { 
          // fetch preloads are lower priority by default
          as: 'fetch',
          crossorigin: 'anonymous',
          priority: 'low'
        })
      )
    );
  }

  // Preload critical resources for the homepage
  preloadHomepageResources(): Promise<void[]> {
    const criticalImages = [
      '/hero.webp',
      '/logo-500-mono.webp',
      '/logo-favicon.webp'
    ];

    const criticalFonts = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
    ];

    return Promise.all([
      this.preloadImages(criticalImages),
      this.preloadFonts(criticalFonts)
    ]).then(results => results.flat());
  }

  // Preload admin resources
  preloadAdminResources(): Promise<void[]> {
    const adminScripts: string[] = [
      // Add any admin-specific scripts here
    ];

    const adminStyles: string[] = [
      // Add any admin-specific styles here
    ];

    return Promise.all([
      this.preloadScripts(adminScripts),
      this.preloadStyles(adminStyles)
    ]).then(results => results.flat());
  }

  // Preload gallery images
  preloadGalleryImages(): Promise<void[]> {
    const galleryImages = [
      '/gallery/0.jpeg',
      '/gallery/1.jpg',
      '/gallery/2.jpg',
      '/gallery/3.png',
      '/gallery/4.png',
      '/gallery/5.jpeg'
    ];

    return this.preloadImages(galleryImages);
  }

  // Check if resource is already preloaded
  isPreloaded(url: string): boolean {
    return this.preloadedResources.has(url);
  }

  // Get preloaded resources count
  getPreloadedCount(): number {
    return this.preloadedResources.size;
  }

  // Clear preloaded resources cache
  clearCache(): void {
    this.preloadedResources.clear();
    this.loadingPromises.clear();
  }
}

// Export singleton instance
export const resourcePreloader = ResourcePreloader.getInstance();

// Utility functions
export const preloadResource = (url: string, options?: PreloadOptions) => 
  resourcePreloader.preloadResource(url, options);

export const preloadImages = (imageUrls: string[]) => 
  resourcePreloader.preloadImages(imageUrls);

export const preloadFonts = (fontUrls: string[]) => 
  resourcePreloader.preloadFonts(fontUrls);

export const preloadScripts = (scriptUrls: string[]) => 
  resourcePreloader.preloadScripts(scriptUrls);

export const preloadStyles = (styleUrls: string[]) => 
  resourcePreloader.preloadStyles(styleUrls);

export const preloadAPI = (apiUrls: string[]) => 
  resourcePreloader.preloadAPI(apiUrls);

export const preloadHomepageResources = () => 
  resourcePreloader.preloadHomepageResources();

export const preloadAdminResources = () => 
  resourcePreloader.preloadAdminResources();

export const preloadGalleryImages = () => 
  resourcePreloader.preloadGalleryImages();

export default resourcePreloader;
