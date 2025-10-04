/**
 * SEO Utilities
 * Centralized SEO data and structured data generation
 */

export interface PageSEOData {
  title: string;
  description: string;
  keywords: string;
  canonical?: string;
  ogImage?: string;
  structuredData?: any;
}

export const SEO_CONSTANTS = {
  COMPANY_NAME: 'ELZAHY GROUP',
  DOMAIN: 'elzahygroup.com',
  BASE_URL: 'https://elzahygroup.com',
  LOGO_URL: 'https://elzahygroup.com/logo-500-mono.webp',
  DEFAULT_OG_IMAGE: 'https://elzahygroup.com/og-image.jpg',
  TWITTER_HANDLE: '@elzahygroup',
  FACEBOOK_URL: 'https://www.facebook.com/elzahygroup',
  LINKEDIN_URL: 'https://www.linkedin.com/company/elzahygroup',
  FOUNDED_YEAR: '2000',
  INDUSTRY: 'Construction & Engineering',
  EMPLOYEE_COUNT: '50-200',
  LOCATION: 'Cairo, Egypt'
};

export const PAGE_SEO_DATA: Record<string, PageSEOData> = {
  home: {
    title: 'ELZAHY GROUP - Premium Construction & Engineering Excellence',
    description: 'ELZAHY GROUP is a leading construction company specializing in luxury residential and commercial projects in prime locations. Discover exceptional construction projects that redefine modern living and business excellence.',
    keywords: 'construction, engineering, building construction, residential construction, commercial construction, ELZAHY GROUP, infrastructure projects, premium construction, modern architecture, construction Egypt',
    canonical: SEO_CONSTANTS.BASE_URL,
    ogImage: SEO_CONSTANTS.DEFAULT_OG_IMAGE
  },
  about: {
    title: 'About ELZAHY GROUP - Leading Construction Excellence Since 2000',
    description: 'Learn about ELZAHY GROUP\'s 20+ years of construction excellence. From luxury residential projects to commercial developments, we deliver exceptional quality and innovation in every project.',
    keywords: 'about ELZAHY GROUP, construction company history, building excellence, construction team, company values, construction experience, Egypt construction',
    canonical: `${SEO_CONSTANTS.BASE_URL}/about`,
    ogImage: `${SEO_CONSTANTS.BASE_URL}/about-og.jpg`
  },
  services: {
    title: 'Construction Services - ELZAHY GROUP Premium Building Solutions',
    description: 'Explore ELZAHY GROUP\'s comprehensive construction services including residential development, commercial construction, infrastructure projects, and engineering consulting.',
    keywords: 'construction services, residential construction, commercial construction, infrastructure development, engineering consulting, project management, building services',
    canonical: `${SEO_CONSTANTS.BASE_URL}/services`,
    ogImage: `${SEO_CONSTANTS.BASE_URL}/services-og.jpg`
  },
  projects: {
    title: 'Construction Projects - ELZAHY GROUP Portfolio of Excellence',
    description: 'Discover ELZAHY GROUP\'s impressive portfolio of construction projects. From luxury residential developments to commercial complexes, see our commitment to quality and innovation.',
    keywords: 'construction projects, building portfolio, residential projects, commercial projects, construction gallery, project showcase, ELZAHY GROUP projects',
    canonical: `${SEO_CONSTANTS.BASE_URL}/projects`,
    ogImage: `${SEO_CONSTANTS.BASE_URL}/projects-og.jpg`
  },
  contact: {
    title: 'Contact ELZAHY GROUP - Get Your Construction Project Started',
    description: 'Ready to start your construction project? Contact ELZAHY GROUP for expert consultation, project planning, and premium construction services. Get in touch today.',
    keywords: 'contact ELZAHY GROUP, construction consultation, project planning, construction quote, building consultation, construction contact',
    canonical: `${SEO_CONSTANTS.BASE_URL}/contact`,
    ogImage: `${SEO_CONSTANTS.BASE_URL}/contact-og.jpg`
  },
  consult: {
    title: 'Schedule Construction Consultation - ELZAHY GROUP',
    description: 'Schedule a personalized consultation with ELZAHY GROUP\'s construction experts. Discuss your project requirements and get professional guidance for your building needs.',
    keywords: 'construction consultation, project consultation, building consultation, construction meeting, project planning meeting, ELZAHY GROUP consultation',
    canonical: `${SEO_CONSTANTS.BASE_URL}/consult`,
    ogImage: `${SEO_CONSTANTS.BASE_URL}/consult-og.jpg`
  }
};

export const generateOrganizationStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": SEO_CONSTANTS.COMPANY_NAME,
  "url": SEO_CONSTANTS.BASE_URL,
  "logo": SEO_CONSTANTS.LOGO_URL,
  "description": "Leading construction company specializing in luxury residential and commercial projects",
  "foundingDate": SEO_CONSTANTS.FOUNDED_YEAR,
  "industry": SEO_CONSTANTS.INDUSTRY,
  "numberOfEmployees": SEO_CONSTANTS.EMPLOYEE_COUNT,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Cairo",
    "addressCountry": "Egypt"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+20-2-1234-5678",
    "contactType": "customer service",
    "email": "info@elzahygroup.com"
  },
  "sameAs": [
    SEO_CONSTANTS.FACEBOOK_URL,
    SEO_CONSTANTS.LINKEDIN_URL
  ],
  "serviceArea": {
    "@type": "Country",
    "name": "Egypt"
  }
});

export const generateWebsiteStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": SEO_CONSTANTS.COMPANY_NAME,
  "url": SEO_CONSTANTS.BASE_URL,
  "description": "ELZAHY GROUP - Premium Construction & Engineering Excellence",
  "publisher": {
    "@type": "Organization",
    "name": SEO_CONSTANTS.COMPANY_NAME,
    "logo": {
      "@type": "ImageObject",
      "url": SEO_CONSTANTS.LOGO_URL
    }
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${SEO_CONSTANTS.BASE_URL}/projects?search={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
});

export const generateProjectStructuredData = (project: any) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "name": project.name,
  "description": project.description,
  "url": `${SEO_CONSTANTS.BASE_URL}/projects/${project.id}`,
  "image": project.images?.[0] || SEO_CONSTANTS.DEFAULT_OG_IMAGE,
  "creator": {
    "@type": "Organization",
    "name": SEO_CONSTANTS.COMPANY_NAME,
    "url": SEO_CONSTANTS.BASE_URL
  },
  "dateCreated": project.startDate,
  "dateModified": project.endDate,
  "keywords": project.tags?.join(', ') || 'construction, building, project',
  "genre": "Construction Project",
  "inLanguage": "en"
});

export const generateServiceStructuredData = (service: any) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": service.name,
  "description": service.description,
  "provider": {
    "@type": "Organization",
    "name": SEO_CONSTANTS.COMPANY_NAME,
    "url": SEO_CONSTANTS.BASE_URL
  },
  "serviceType": "Construction Service",
  "areaServed": {
    "@type": "Country",
    "name": "Egypt"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Construction Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.name,
          "description": service.description
        }
      }
    ]
  }
});

export const generateBreadcrumbStructuredData = (breadcrumbs: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": breadcrumbs.map((crumb, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": crumb.name,
    "item": crumb.url
  }))
});

export const generateFAQStructuredData = (faqs: Array<{question: string, answer: string}>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

export const getPageSEOData = (page: string): PageSEOData => {
  return PAGE_SEO_DATA[page] || PAGE_SEO_DATA.home;
};

export const generateCanonicalUrl = (path: string): string => {
  return `${SEO_CONSTANTS.BASE_URL}${path}`;
};
