/**
 * SEO Head Component
 * Comprehensive SEO optimization with meta tags, structured data, and social media optimization
 */

import React from 'react';
import { Helmet } from 'react-helmet-async';

export interface SEOData {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  ogUrl?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  twitterSite?: string;
  twitterCreator?: string;
  structuredData?: any;
  noindex?: boolean;
  nofollow?: boolean;
}

interface SEOHeadProps {
  data: SEOData;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ data }) => {
  const {
    title = 'ELZAHY GROUP - Premium Construction & Engineering Excellence',
    description = 'ELZAHY GROUP is a leading construction company specializing in luxury residential and commercial projects in prime locations. Discover exceptional construction projects that redefine modern living and business excellence.',
    keywords = 'construction, engineering, building construction, residential construction, commercial construction, ELZAHY GROUP, infrastructure projects, premium construction, modern architecture, construction Egypt',
    canonical,
    ogTitle = title,
    ogDescription = description,
    ogImage = 'https://elzahygroup.com/og-image.jpg',
    ogType = 'website',
    ogUrl,
    twitterCard = 'summary_large_image',
    twitterTitle = title,
    twitterDescription = description,
    twitterImage = ogImage,
    twitterSite = '@elzahygroup',
    twitterCreator = '@elzahygroup',
    structuredData,
    noindex = false,
    nofollow = false
  } = data;

  const robotsContent = [
    noindex ? 'noindex' : 'index',
    nofollow ? 'nofollow' : 'follow',
    'max-snippet:-1',
    'max-image-preview:large',
    'max-video-preview:-1'
  ].join(', ');

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="ELZAHY GROUP" />
      <meta name="robots" content={robotsContent} />
      <meta name="language" content="en" />
      <meta name="revisit-after" content="7 days" />
      <meta name="rating" content="general" />
      <meta name="distribution" content="global" />
      <meta name="geo.region" content="EG" />
      <meta name="geo.country" content="Egypt" />
      <meta name="geo.placename" content="Cairo" />
      
      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={ogUrl || window.location.href} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogTitle} />
      <meta property="og:site_name" content="ELZAHY GROUP" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:site" content={twitterSite} />
      <meta name="twitter:creator" content={twitterCreator} />
      <meta name="twitter:title" content={twitterTitle} />
      <meta name="twitter:description" content={twitterDescription} />
      <meta name="twitter:image" content={twitterImage} />
      <meta name="twitter:image:alt" content={twitterTitle} />
      
      {/* Additional SEO Meta Tags */}
      <meta name="theme-color" content="#0f1115" />
      <meta name="msapplication-TileColor" content="#0f1115" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="ELZAHY GROUP" />
      
      {/* Preconnect to external domains for performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://elzahygroupback.premiumasp.net" />
      
      {/* DNS Prefetch for performance */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;
