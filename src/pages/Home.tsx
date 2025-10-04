import React, { Suspense, lazy } from 'react';
import { Hero } from '../components/Hero';
import { SEOHead } from '../components/SEOHead';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { getPageSEOData, generateOrganizationStructuredData, generateWebsiteStructuredData } from '../utils/seo';

// Lazy load non-critical sections
const AestheticSection = lazy(() => import('../components/AestheticSection').then(m => ({ default: m.AestheticSection })));
const AestheticSectionWhite = lazy(() => import('../components/AestheticSectionWhite').then(m => ({ default: m.AestheticSectionWhite })));

const Home: React.FC = () => {
  const seoData = getPageSEOData('home');
  
  return (
    <>
      <SEOHead 
        data={{
          ...seoData,
          structuredData: [
            generateOrganizationStructuredData(),
            generateWebsiteStructuredData()
          ]
        }} 
      />
      <Hero />
      <Suspense fallback={
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
          background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)'
        }}>
          <LoadingSpinner size="lg" />
        </div>
      }>
        <AestheticSection />
      </Suspense>
      <Suspense fallback={
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)'
        }}>
          <LoadingSpinner size="lg" />
        </div>
      }>
        <AestheticSectionWhite />
      </Suspense>
    </>
  );
};

export { Home };

