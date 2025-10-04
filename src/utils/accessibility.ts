/**
 * Accessibility Utilities
 * WCAG 2.1 AA compliance helpers and accessibility enhancements
 */

// ARIA labels and descriptions
export const ARIA_LABELS = {
  // Navigation
  mainNavigation: 'Main navigation',
  mobileMenuToggle: 'Toggle mobile menu',
  closeMobileMenu: 'Close mobile menu',
  
  // Forms
  contactForm: 'Contact form',
  projectSearch: 'Search projects',
  adminLogin: 'Admin login form',
  
  // Content
  projectCard: 'Project card',
  awardCard: 'Award card',
  serviceCard: 'Service card',
  
  // Actions
  viewProject: 'View project details',
  editProject: 'Edit project',
  deleteProject: 'Delete project',
  uploadFile: 'Upload file',
  downloadFile: 'Download file',
  
  // Status
  loading: 'Loading content',
  error: 'Error occurred',
  success: 'Operation successful',
  
  // Admin
  adminDashboard: 'Admin dashboard',
  adminMenu: 'Admin menu',
  userManagement: 'User management',
  projectManagement: 'Project management'
};

// Keyboard navigation helpers
export const KEYBOARD_KEYS = {
  ENTER: 'Enter',
  SPACE: ' ',
  ESCAPE: 'Escape',
  TAB: 'Tab',
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
  HOME: 'Home',
  END: 'End'
};

// Focus management
export const focusElement = (element: HTMLElement | null) => {
  if (element) {
    element.focus();
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};

export const trapFocus = (container: HTMLElement) => {
  const focusableElements = container.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0] as HTMLElement;
  const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === KEYBOARD_KEYS.TAB) {
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    }
  };

  container.addEventListener('keydown', handleKeyDown);
  
  return () => {
    container.removeEventListener('keydown', handleKeyDown);
  };
};

// Screen reader announcements
export const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

// Color contrast validation
export const getContrastRatio = (color1: string, color2: string): number => {
  const getLuminance = (color: string): number => {
    const rgb = hexToRgb(color);
    if (!rgb) return 0;
    
    const { r, g, b } = rgb;
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };
  
  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  
  return (lighter + 0.05) / (darker + 0.05);
};

export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

// WCAG compliance checks
export const isWCAGCompliant = (color1: string, color2: string, level: 'AA' | 'AAA' = 'AA'): boolean => {
  const ratio = getContrastRatio(color1, color2);
  return level === 'AA' ? ratio >= 4.5 : ratio >= 7;
};

// Skip link functionality
export const createSkipLink = (targetId: string, text: string = 'Skip to main content'): HTMLElement => {
  const skipLink = document.createElement('a');
  skipLink.href = `#${targetId}`;
  skipLink.textContent = text;
  skipLink.className = 'skip-link';
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: #000;
    color: #fff;
    padding: 8px;
    text-decoration: none;
    z-index: 1000;
    border-radius: 4px;
    transition: top 0.3s;
  `;
  
  skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
  });
  
  skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
  });
  
  return skipLink;
};

// Form validation accessibility
export const createAccessibleError = (fieldId: string, message: string): void => {
  const field = document.getElementById(fieldId);
  if (!field) return;
  
  const errorId = `${fieldId}-error`;
  let errorElement = document.getElementById(errorId);
  
  if (!errorElement) {
    errorElement = document.createElement('div');
    errorElement.id = errorId;
    errorElement.setAttribute('role', 'alert');
    errorElement.setAttribute('aria-live', 'polite');
    errorElement.className = 'error-message';
    field.parentNode?.insertBefore(errorElement, field.nextSibling);
  }
  
  errorElement.textContent = message;
  field.setAttribute('aria-describedby', errorId);
  field.setAttribute('aria-invalid', 'true');
};

export const clearAccessibleError = (fieldId: string): void => {
  const field = document.getElementById(fieldId);
  const errorId = `${fieldId}-error`;
  const errorElement = document.getElementById(errorId);
  
  if (field && errorElement) {
    errorElement.textContent = '';
    field.removeAttribute('aria-describedby');
    field.removeAttribute('aria-invalid');
  }
};

// High contrast mode detection
export const isHighContrastMode = (): boolean => {
  return window.matchMedia('(prefers-contrast: high)').matches;
};

// Reduced motion detection
export const prefersReducedMotion = (): boolean => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Dark mode detection
export const prefersDarkMode = (): boolean => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

// Touch device detection
export const isTouchDevice = (): boolean => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// Accessibility testing helpers
export const runAccessibilityAudit = (): void => {
  const issues: string[] = [];
  
  // Check for missing alt text
  const images = document.querySelectorAll('img:not([alt])');
  if (images.length > 0) {
    issues.push(`${images.length} images missing alt text`);
  }
  
  // Check for missing form labels
  const inputs = document.querySelectorAll('input:not([aria-label]):not([aria-labelledby])');
  const unlabeledInputs = Array.from(inputs).filter(input => {
    const label = document.querySelector(`label[for="${input.id}"]`);
    return !label;
  });
  
  if (unlabeledInputs.length > 0) {
    issues.push(`${unlabeledInputs.length} form inputs missing labels`);
  }
  
  // Check for missing heading hierarchy
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  let previousLevel = 0;
  let hasHeadingIssues = false;
  
  headings.forEach(heading => {
    const level = parseInt(heading.tagName.charAt(1));
    if (level > previousLevel + 1) {
      hasHeadingIssues = true;
    }
    previousLevel = level;
  });
  
  if (hasHeadingIssues) {
    issues.push('Heading hierarchy issues detected');
  }
  
  // Check for sufficient color contrast
  const textElements = document.querySelectorAll('p, span, div, a, button');
  let contrastIssues = 0;
  
  textElements.forEach(element => {
    const styles = window.getComputedStyle(element);
    const color = styles.color;
    const backgroundColor = styles.backgroundColor;
    
    if (color && backgroundColor && color !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'rgba(0, 0, 0, 0)') {
      if (!isWCAGCompliant(color, backgroundColor)) {
        contrastIssues++;
      }
    }
  });
  
  if (contrastIssues > 0) {
    issues.push(`${contrastIssues} elements with insufficient color contrast`);
  }
  
  // Report issues
  if (issues.length > 0) {
    console.warn('Accessibility Issues Found:', issues);
    announceToScreenReader(`Found ${issues.length} accessibility issues. Check console for details.`);
  } else {
    console.log('✅ No accessibility issues found');
    announceToScreenReader('Accessibility audit passed successfully');
  }
};

// Export all utilities
export default {
  ARIA_LABELS,
  KEYBOARD_KEYS,
  focusElement,
  trapFocus,
  announceToScreenReader,
  getContrastRatio,
  isWCAGCompliant,
  createSkipLink,
  createAccessibleError,
  clearAccessibleError,
  isHighContrastMode,
  prefersReducedMotion,
  prefersDarkMode,
  isTouchDevice,
  runAccessibilityAudit
};
