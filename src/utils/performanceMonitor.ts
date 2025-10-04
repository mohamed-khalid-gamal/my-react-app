// Performance monitoring utility for Core Web Vitals
interface PerformanceMetric {
  name: string;
  value: number;
  delta: number;
  id: string;
  navigationType: string;
}

interface PerformanceObserver {
  observe: (options: { entryTypes: string[] }) => void;
  disconnect: () => void;
}

declare global {
  interface Window {
    gtag?: (command: string, targetId: string, config: Record<string, any>) => void;
  }
}

class PerformanceMonitor {
  private metrics: Map<string, PerformanceMetric> = new Map();
  private isEnabled: boolean = false;

  constructor() {
    this.isEnabled = typeof window !== 'undefined' && 'performance' in window;
    if (this.isEnabled) {
      this.initializeMonitoring();
    }
  }

  private initializeMonitoring() {
    // Monitor Core Web Vitals
    this.observeWebVitals();
    
    // Monitor resource loading
    this.observeResourceTiming();
    
    // Monitor navigation timing
    this.observeNavigationTiming();
  }

  private observeWebVitals() {
    // Largest Contentful Paint (LCP)
    this.observeMetric('largest-contentful-paint', (entry: any) => {
      this.recordMetric('LCP', entry.startTime);
    });

    // First Input Delay (FID)
    this.observeMetric('first-input', (entry: any) => {
      this.recordMetric('FID', entry.processingStart - entry.startTime);
    });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    this.observeMetric('layout-shift', (entry: any) => {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
        this.recordMetric('CLS', clsValue);
      }
    });

    // First Contentful Paint (FCP)
    this.observeMetric('paint', (entry: any) => {
      if (entry.name === 'first-contentful-paint') {
        this.recordMetric('FCP', entry.startTime);
      }
    });
  }

  private observeResourceTiming() {
    if ('PerformanceObserver' in window) {
      const observer = new (window as any).PerformanceObserver((list: any) => {
        list.getEntries().forEach((entry: any) => {
          if (entry.initiatorType === 'img' && entry.transferSize > 100000) {
            console.warn(`Large image detected: ${entry.name} (${Math.round(entry.transferSize / 1024)}KB)`);
          }
        });
      });
      
      observer.observe({ entryTypes: ['resource'] });
    }
  }

  private observeNavigationTiming() {
    if ('PerformanceObserver' in window) {
      const observer = new (window as any).PerformanceObserver((list: any) => {
        list.getEntries().forEach((entry: any) => {
          this.recordMetric('TTFB', entry.responseStart - entry.requestStart);
          this.recordMetric('DOMContentLoaded', entry.domContentLoadedEventEnd - entry.navigationStart);
          this.recordMetric('LoadComplete', entry.loadEventEnd - entry.navigationStart);
        });
      });
      
      observer.observe({ entryTypes: ['navigation'] });
    }
  }

  private observeMetric(entryType: string, callback: (entry: any) => void) {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new (window as any).PerformanceObserver((list: any) => {
          list.getEntries().forEach(callback);
        });
        
        observer.observe({ entryTypes: [entryType] });
      } catch (error) {
        console.warn(`Failed to observe ${entryType}:`, error);
      }
    }
  }

  private recordMetric(name: string, value: number) {
    const metric: PerformanceMetric = {
      name,
      value,
      delta: value,
      id: `${name}-${Date.now()}`,
      navigationType: 'navigate'
    };

    this.metrics.set(name, metric);
    
    // Log to console in development
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log(`Performance Metric - ${name}: ${Math.round(value)}ms`);
    }

    // Send to analytics in production
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production' && window.gtag) {
      window.gtag('event', name, {
        event_category: 'Web Vitals',
        event_label: metric.id,
        value: Math.round(value),
        non_interaction: true
      });
    }
  }

  public getMetrics(): Map<string, PerformanceMetric> {
    return new Map(this.metrics);
  }

  public getMetric(name: string): PerformanceMetric | undefined {
    return this.metrics.get(name);
  }

  public reportMetrics() {
    const metrics = Array.from(this.metrics.values());
    console.table(metrics.map(m => ({
      Metric: m.name,
      Value: `${Math.round(m.value)}ms`,
      ID: m.id
    })));
  }

  // Performance optimization suggestions
  public getOptimizationSuggestions(): string[] {
    const suggestions: string[] = [];
    const metrics = this.metrics;

    const lcp = metrics.get('LCP');
    if (lcp && lcp.value > 2500) {
      suggestions.push('LCP is slow (>2.5s). Consider optimizing images and reducing render-blocking resources.');
    }

    const fid = metrics.get('FID');
    if (fid && fid.value > 100) {
      suggestions.push('FID is slow (>100ms). Consider reducing JavaScript execution time.');
    }

    const cls = metrics.get('CLS');
    if (cls && cls.value > 0.1) {
      suggestions.push('CLS is high (>0.1). Consider adding size attributes to images and avoiding dynamic content insertion.');
    }

    const fcp = metrics.get('FCP');
    if (fcp && fcp.value > 1800) {
      suggestions.push('FCP is slow (>1.8s). Consider optimizing CSS and reducing render-blocking resources.');
    }

    return suggestions;
  }
}

// Create singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Export for manual usage
export default PerformanceMonitor;
