/**
 * Performance Monitoring Utilities
 * Core Web Vitals tracking, performance metrics, and optimization helpers
 */

interface PerformanceMetric {
  name: string;
  value: number;
  delta: number;
  id: string;
  navigationType: string;
}

interface WebVitals {
  CLS: number;
  FID: number;
  FCP: number;
  LCP: number;
  TTFB: number;
  INP?: number;
}

class PerformanceMonitor {
  private metrics: Map<string, PerformanceMetric> = new Map();
  private observers: PerformanceObserver[] = [];
  private isInitialized = false;

  constructor() {
    this.init();
  }

  private init(): void {
    if (this.isInitialized) return;
    
    this.observeWebVitals();
    this.observeResourceTiming();
    this.observeNavigationTiming();
    this.isInitialized = true;
  }

  // Core Web Vitals monitoring
  private observeWebVitals(): void {
    // Largest Contentful Paint (LCP)
    this.observeMetric('largest-contentful-paint', (entry) => {
      this.recordMetric('LCP', entry.startTime);
    });

    // First Input Delay (FID)
    this.observeMetric('first-input', (entry) => {
      this.recordMetric('FID', entry.processingStart - entry.startTime);
    });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    this.observeMetric('layout-shift', (entry) => {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
        this.recordMetric('CLS', clsValue);
      }
    });

    // First Contentful Paint (FCP)
    this.observeMetric('paint', (entry) => {
      if (entry.name === 'first-contentful-paint') {
        this.recordMetric('FCP', entry.startTime);
      }
    });

    // Time to First Byte (TTFB)
    this.observeNavigationTiming();
  }

  private observeMetric(type: string, callback: (entry: any) => void): void {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          callback(entry);
        }
      });
      
      observer.observe({ type, buffered: true });
      this.observers.push(observer);
    } catch (error) {
      console.warn(`Performance monitoring for ${type} not supported:`, error);
    }
  }

  private observeNavigationTiming(): void {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (navigation) {
          this.recordMetric('TTFB', navigation.responseStart - navigation.requestStart);
          this.recordMetric('DOMContentLoaded', navigation.domContentLoadedEventEnd - navigation.fetchStart);
          this.recordMetric('LoadComplete', navigation.loadEventEnd - navigation.fetchStart);
        }
      }, 0);
    });
  }

  private observeResourceTiming(): void {
    this.observeMetric('resource', (entry) => {
      const resource = entry as PerformanceResourceTiming;
      if (resource.initiatorType === 'img') {
        this.recordMetric('ImageLoadTime', resource.responseEnd - resource.startTime);
      }
    });
  }

  private recordMetric(name: string, value: number): void {
    const metric: PerformanceMetric = {
      name,
      value,
      delta: value,
      id: `${name}-${Date.now()}`,
      navigationType: 'navigate'
    };

    this.metrics.set(name, metric);
    this.reportMetric(metric);
  }

  private reportMetric(metric: PerformanceMetric): void {
    // Send to analytics service
    this.sendToAnalytics(metric);
    
    // Log to console in development
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log(`📊 Performance Metric: ${metric.name} = ${metric.value.toFixed(2)}ms`);
    }
  }

  private sendToAnalytics(metric: PerformanceMetric): void {
    // Google Analytics 4
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', metric.name, {
        event_category: 'Web Vitals',
        value: Math.round(metric.value),
        non_interaction: true,
      });
    }

    // Custom analytics endpoint
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production') {
      fetch('/api/analytics/performance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          metric: metric.name,
          value: metric.value,
          timestamp: Date.now(),
          url: window.location.href,
          userAgent: navigator.userAgent,
        }),
      }).catch(error => {
        console.warn('Failed to send performance metric:', error);
      });
    }
  }

  // Get current metrics
  getMetrics(): WebVitals {
    return {
      CLS: this.metrics.get('CLS')?.value || 0,
      FID: this.metrics.get('FID')?.value || 0,
      FCP: this.metrics.get('FCP')?.value || 0,
      LCP: this.metrics.get('LCP')?.value || 0,
      TTFB: this.metrics.get('TTFB')?.value || 0,
      INP: this.metrics.get('INP')?.value,
    };
  }

  // Performance score calculation
  getPerformanceScore(): number {
    const metrics = this.getMetrics();
    let score = 100;

    // LCP scoring (0-100)
    if (metrics.LCP > 4000) score -= 30;
    else if (metrics.LCP > 2500) score -= 15;

    // FID scoring (0-100)
    if (metrics.FID > 300) score -= 30;
    else if (metrics.FID > 100) score -= 15;

    // CLS scoring (0-100)
    if (metrics.CLS > 0.25) score -= 30;
    else if (metrics.CLS > 0.1) score -= 15;

    return Math.max(0, score);
  }

  // Cleanup
  disconnect(): void {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
    this.isInitialized = false;
  }
}

// Image optimization utilities
export const optimizeImage = (src: string, width?: number, height?: number, quality: number = 80): string => {
  // For now, return original src. In production, you'd integrate with an image optimization service
  // like Cloudinary, ImageKit, or implement WebP conversion
  return src;
};

export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};

export const preloadImages = async (sources: string[]): Promise<void> => {
  const promises = sources.map(src => preloadImage(src));
  await Promise.allSettled(promises);
};

// Bundle size monitoring
export const getBundleSize = (): number => {
  const scripts = document.querySelectorAll('script[src]');
  let totalSize = 0;

  scripts.forEach(script => {
    const src = script.getAttribute('src');
    if (src && src.includes('assets')) {
      // In a real implementation, you'd fetch the actual file size
      // For now, we'll estimate based on common bundle sizes
      totalSize += 100000; // 100KB estimate per script
    }
  });

  return totalSize;
};

// Memory usage monitoring
export const getMemoryUsage = (): any => {
  if ('memory' in performance) {
    return (performance as any).memory;
  }
  return null;
};

// Network information
export const getNetworkInfo = (): any => {
  if ('connection' in navigator) {
    return (navigator as any).connection;
  }
  return null;
};

// Performance budget checking
export const checkPerformanceBudget = (): { passed: boolean; issues: string[] } => {
  const issues: string[] = [];
  const monitor = new PerformanceMonitor();
  const metrics = monitor.getMetrics();

  // LCP budget: < 2.5s
  if (metrics.LCP > 2500) {
    issues.push(`LCP is ${metrics.LCP.toFixed(0)}ms (budget: 2500ms)`);
  }

  // FID budget: < 100ms
  if (metrics.FID > 100) {
    issues.push(`FID is ${metrics.FID.toFixed(0)}ms (budget: 100ms)`);
  }

  // CLS budget: < 0.1
  if (metrics.CLS > 0.1) {
    issues.push(`CLS is ${metrics.CLS.toFixed(3)} (budget: 0.1)`);
  }

  // Bundle size budget: < 500KB
  const bundleSize = getBundleSize();
  if (bundleSize > 500000) {
    issues.push(`Bundle size is ${(bundleSize / 1000).toFixed(0)}KB (budget: 500KB)`);
  }

  return {
    passed: issues.length === 0,
    issues
  };
};

// Lazy loading utility
export const createIntersectionObserver = (
  callback: (entries: IntersectionObserverEntry[]) => void,
  options: IntersectionObserverInit = {}
): IntersectionObserver => {
  const defaultOptions: IntersectionObserverInit = {
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  };

  return new IntersectionObserver(callback, defaultOptions);
};

// Debounce utility for performance
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle utility for performance
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Initialize performance monitoring
export const initPerformanceMonitoring = (): PerformanceMonitor => {
  return new PerformanceMonitor();
};

// Export singleton instance
export const performanceMonitor = new PerformanceMonitor();

export default {
  PerformanceMonitor,
  optimizeImage,
  preloadImage,
  preloadImages,
  getBundleSize,
  getMemoryUsage,
  getNetworkInfo,
  checkPerformanceBudget,
  createIntersectionObserver,
  debounce,
  throttle,
  initPerformanceMonitoring,
  performanceMonitor
};
