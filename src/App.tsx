import { Suspense, lazy, useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from './context/auth/AuthProvider'
import { NotificationProvider } from './components/NotificationSystem'
import { ActivityLoggerProvider } from './context/ActivityLogger'
import { AdminRoute } from './components/AdminRoute'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { PageTransition } from './components/PageTransition'
import { ScrollToTop } from './components/ScrollToTop'
import { WebsiteLoader } from './components/WebsiteLoader'
import { LoadingSpinner } from './components/ui/LoadingSpinner'
import { performanceMonitor } from './utils/performanceMonitor'
import { preloadHomepageResources } from './utils/resourcePreloader'

// Critical pages - loaded immediately
import { Home } from './pages/Home'

// Lazy load non-critical pages for better performance
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })))
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetailsPage').then(m => ({ default: m.ProjectDetailsPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })))

// Admin pages - lazy loaded (admin routes are less frequently accessed)
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then(m => ({ default: m.AdminLoginPage })))
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })))
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage').then(m => ({ default: m.AdminProjectsPage })))
const AdminProjectNewPage = lazy(() => import('./pages/admin/AdminProjectNewPage').then(m => ({ default: m.AdminProjectNewPage })))
const AdminProjectEditPage = lazy(() => import('./pages/admin/AdminProjectEditPage').then(m => ({ default: m.AdminProjectEditPage })))
const AdminProjectDetailsPage = lazy(() => import('./pages/admin/AdminProjectDetailsPage').then(m => ({ default: m.AdminProjectDetailsPage })))
const AdminAwardsPage = lazy(() => import('./pages/admin/AdminAwardsPage').then(m => ({ default: m.AdminAwardsPage })))
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage').then(m => ({ default: m.AdminUsersPage })))
const AdminContactPage = lazy(() => import('./pages/admin/AdminContactPage').then(m => ({ default: m.AdminContactPage })))
const AdminRequestsPage = lazy(() => import('./pages/admin/AdminRequestsPage').then(m => ({ default: m.AdminRequestsPage })))
const AdminConsolePage = lazy(() => import('./pages/admin/AdminConsolePage').then(m => ({ default: m.AdminConsolePage })))
const StoragePage = lazy(() => import('./pages/admin/StoragePage').then(m => ({ default: m.StoragePage })))
const MediaPage = lazy(() => import('./pages/admin/MediaPage').then(m => ({ default: m.MediaPage })))
const VideoPlayerPage = lazy(() => import('./pages/admin/VideoPlayerPage').then(m => ({ default: m.VideoPlayerPage })))

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadComplete = () => {
    setIsLoading(false)
  }

  // Initialize performance monitoring and resource preloading
  useEffect(() => {
    // Preload critical resources
    preloadHomepageResources().catch(console.error);

    // Report performance metrics after page load
    const timer = setTimeout(() => {
      if (process.env.NODE_ENV === 'development') {
        performanceMonitor.reportMetrics();
        const suggestions = performanceMonitor.getOptimizationSuggestions();
        if (suggestions.length > 0) {
          console.group('🚀 Performance Optimization Suggestions');
          suggestions.forEach(suggestion => console.log(`• ${suggestion}`));
          console.groupEnd();
        }
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <WebsiteLoader onLoadComplete={handleLoadComplete} />
  }

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <NotificationProvider>
          <AuthProvider>
            <ActivityLoggerProvider>
              <Router>
                <ScrollToTop />
                <Navbar />
                <PageTransition>
                  <Suspense fallback={
                    <div style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      minHeight: '100vh',
                      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)'
                    }}>
                      <LoadingSpinner size="xl" />
                    </div>
                  }>
                    <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/consult" element={<ContactPage />} />
            
            {/* Admin Routes - Only accessible by typing /admin */}
            <Route path="/admin" element={<AdminLoginPage />} />
            <Route 
              path="/admin/dashboard" 
              element={
                <AdminRoute>
                  <AdminDashboardPage />
                </AdminRoute>
              } 
            />
                <Route 
                  path="/admin/projects" 
                  element={
                    <AdminRoute>
                      <AdminProjectsPage />
                    </AdminRoute>
                  } 
                />
                <Route 
                  path="/admin/projects/new" 
                  element={
                    <AdminRoute>
                      <AdminProjectNewPage />
                    </AdminRoute>
                  } 
                />
                <Route 
                  path="/admin/projects/:id/edit" 
                  element={
                    <AdminRoute>
                      <AdminProjectEditPage />
                    </AdminRoute>
                  } 
                />
                <Route 
                  path="/admin/projects/:id" 
                  element={
                    <AdminRoute>
                      <AdminProjectDetailsPage />
                    </AdminRoute>
                  } 
                />
            <Route 
              path="/admin/awards" 
              element={
                <AdminRoute>
                  <AdminAwardsPage />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/users" 
              element={
                <AdminRoute>
                  <AdminUsersPage />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/contact" 
              element={
                <AdminRoute>
                  <AdminContactPage />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/requests" 
              element={
                <AdminRoute>
                  <AdminRequestsPage />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/console" 
              element={
                <AdminRoute>
                  <AdminConsolePage />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/storage" 
              element={
                <AdminRoute>
                  <StoragePage />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/media" 
              element={
                <AdminRoute>
                  <MediaPage />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/video/:videoUrl" 
              element={
                <AdminRoute>
                  <VideoPlayerPage />
                </AdminRoute>
              } 
            />
            
            {/* 404 Route - Must be last */}
            <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </Suspense>
                </PageTransition>
                <Footer />
              </Router>
            </ActivityLoggerProvider>
          </AuthProvider>
        </NotificationProvider>
      </HelmetProvider>
    </ErrorBoundary>
  )
}
