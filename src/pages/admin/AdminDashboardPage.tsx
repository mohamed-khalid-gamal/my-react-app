/**
 * Admin Dashboard Page
 * Main admin dashboard with overview and navigation
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/auth/AuthProvider';
import { useNotifications } from '../../components/NotificationSystem';
import { AdminLayout } from '../../components/AdminLayout';
import { useActivityTracking } from '../../context/ActivityLogger';
import { dashboardApi } from '../../api/dashboardApi';
import { projectsApi } from '../../api/projectsApi';
import { awardsApi } from '../../api/awardsApi';
import { contactApi } from '../../api/contactApi';
import { usersApi } from '../../api/usersApi';

// Extended dashboard stats for the admin page
interface ExtendedDashboardStats {
  totalProjects: number;
  publishedProjects: number;
  featuredProjects: number;
  totalAwards: number;
  publishedAwards: number;
  totalUsers: number;
  activeUsers: number;
  adminUsers: number;
  totalContactMessages: number;
  unreadMessages: number;
  repliedMessages: number;
  pendingAdminRequests: number;
  totalImages: number;
  totalVideos: number;
  storageUsed: number;
  storageLimit: number;
}


// Utility function to format bytes to human-readable format
const formatBytes = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { success, error } = useNotifications();
  const activityTracking = useActivityTracking();
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [stats, setStats] = useState<ExtendedDashboardStats>({
    totalProjects: 0,
    publishedProjects: 0,
    featuredProjects: 0,
    totalAwards: 0,
    publishedAwards: 0,
    totalUsers: 0,
    activeUsers: 0,
    adminUsers: 0,
    totalContactMessages: 0,
    unreadMessages: 0,
    repliedMessages: 0,
    pendingAdminRequests: 0,
    totalImages: 0,
    totalVideos: 0,
    storageUsed: 0,
    storageLimit: 10737418240 // 10 GB default limit
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchDashboardData = useCallback(async (showNotification = false) => {
    try {
      setIsRefreshing(true);
      
      // Track the dashboard refresh action (only if showNotification is true to avoid tracking on initial load)
      if (showNotification) {
        activityTracking.trackButtonClick('refresh_dashboard', 'admin_dashboard');
      }
      
      console.log('🔄 Fetching real dashboard data from backend...');
      
      // Fetch real data from available endpoints
      const [projectsResponse, awardsResponse, contactsResponse, usersResponse] = await Promise.allSettled([
        projectsApi.getProjects({ Page: 1, PageSize: 1000 }),
        awardsApi.getAwards(),
        contactApi.getContactMessages({ Page: 1, PageSize: 1000 }),
        usersApi.getUsers()
      ]);

      // Initialize real stats
      const realStats: ExtendedDashboardStats = {
        totalProjects: 0,
        publishedProjects: 0,
        featuredProjects: 0,
        totalAwards: 0,
        publishedAwards: 0,
        totalUsers: 0,
        activeUsers: 0,
        adminUsers: 0,
        totalContactMessages: 0,
        unreadMessages: 0,
        repliedMessages: 0,
        pendingAdminRequests: 0,
        totalImages: 0,
        totalVideos: 0,
        storageUsed: 0,
        storageLimit: 10 * 1024 * 1024 * 1024 // 10GB default
      };

      // Process REAL projects data
      if (projectsResponse.status === 'fulfilled' && projectsResponse.value) {
        const projectsData = projectsResponse.value;
        let projects: any[] = [];
        
        if (projectsData.data && Array.isArray(projectsData.data)) {
          projects = projectsData.data;
        } else if (Array.isArray(projectsData)) {
          projects = projectsData;
        }
        
        console.log('📊 Real Projects Data:', projects.length, 'projects found');
        
        realStats.totalProjects = projects.length;
        realStats.publishedProjects = projects.filter((p: any) => p.isPublished).length;
        realStats.featuredProjects = projects.filter((p: any) => p.isFeatured).length;
        
        // Count real media files
        projects.forEach((project: any) => {
          if (project.images && Array.isArray(project.images)) {
            realStats.totalImages += project.images.length;
          }
          if (project.videos && Array.isArray(project.videos)) {
            realStats.totalVideos += project.videos.length;
          }
        });
      }

      // Process REAL awards data
      if (awardsResponse.status === 'fulfilled' && awardsResponse.value) {
        const awards = awardsResponse.value;
        
        if (Array.isArray(awards)) {
          console.log('🏆 Real Awards Data:', awards.length, 'awards found');
          
          realStats.totalAwards = awards.length;
          realStats.publishedAwards = awards.filter((a: any) => a.isPublished).length;
        }
      }

      // Process REAL contacts data
      if (contactsResponse.status === 'fulfilled' && contactsResponse.value) {
        const contactsData = contactsResponse.value;
        let contacts: any[] = [];
        
        if (contactsData.data && Array.isArray(contactsData.data)) {
          contacts = contactsData.data;
        } else if (Array.isArray(contactsData)) {
          contacts = contactsData;
        }
        
        console.log('📧 Real Contacts Data:', contacts.length, 'contacts found');
        
        realStats.totalContactMessages = contacts.length;
        realStats.unreadMessages = contacts.filter((c: any) => !c.isRead).length;
        realStats.repliedMessages = contacts.filter((c: any) => c.isReplied).length;
      }

      // Process REAL users data
      if (usersResponse.status === 'fulfilled' && usersResponse.value) {
        const usersData = usersResponse.value;
        let users: any[] = [];
        
        if (Array.isArray(usersData)) {
          users = usersData;
        }
        
        console.log('👥 Real Users Data:', users.length, 'users found');
        
        realStats.totalUsers = users.length;
        realStats.activeUsers = users.filter((u: any) => u.emailConfirmed && !u.lockoutEnd).length;
        realStats.adminUsers = users.filter((u: any) => u.role === 'Admin').length;
      }

      console.log('✅ Real Dashboard Stats:', realStats);
      setStats(realStats);
      
      if (showNotification) {
        success(`Dashboard refreshed with real data: ${realStats.totalProjects} projects, ${realStats.totalAwards} awards`);
      }
      
      console.log('✅ Dashboard data successfully loaded from backend');
      
    } catch (err) {
      console.error('❌ Failed to fetch dashboard data:', err);
      
      if (showNotification) {
        error('Failed to load dashboard data', err instanceof Error ? err.message : 'Unknown error');
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []); // Remove activityTracking dependency to prevent infinite loop

  // Mobile and tablet detection
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      setIsTablet(width > 768 && width <= 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    // Track page view
    activityTracking.trackPageView('Admin Dashboard');
    fetchDashboardData();
  }, []); // Empty dependency array to run only once on mount

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      subtitle: `${stats.publishedProjects} published`,
      icon: '📁',
      color: '#3b82f6',
      link: '/admin/projects'
    },
    {
      title: 'Awards',
      value: stats.totalAwards,
      subtitle: `${stats.publishedAwards} published`,
      icon: '🏆',
      color: '#f59e0b',
      link: '/admin/awards'
    },
    {
      title: 'Users',
      value: stats.totalUsers,
      subtitle: `${stats.activeUsers} active`,
      icon: '👤',
      color: '#10b981',
      link: '/admin/users'
    },
    {
      title: 'Contact Messages',
      value: stats.totalContactMessages,
      subtitle: `${stats.unreadMessages} unread`,
      icon: '📩',
      color: '#ef4444',
      link: '/admin/contact'
    },
    {
      title: 'Featured Projects',
      value: stats.featuredProjects,
      subtitle: 'Highlighted',
      icon: '⭐',
      color: '#8b5cf6',
      link: '/admin/projects?filter=featured'
    },
    {
      title: 'Admin Requests',
      value: stats.pendingAdminRequests,
      subtitle: 'Pending approval',
      icon: '⚡',
      color: '#f97316',
      link: '/admin/requests'
    },
    {
      title: 'Storage Used',
      value: formatBytes(stats.storageUsed),
      subtitle: `of ${formatBytes(stats.storageLimit)}`,
      icon: '💽',
      color: '#06b6d4',
      link: '/admin/storage'
    },
    {
      title: 'Media Files',
      value: stats.totalImages + stats.totalVideos,
      subtitle: `${stats.totalImages} images, ${stats.totalVideos} videos`,
      icon: '🖼️',
      color: '#84cc16',
      link: '/admin/media'
    }
  ];

  const quickActions = [
    {
      title: 'Manage Projects',
      description: 'View, create, edit, and delete projects',
      icon: '📁',
      link: '/admin/projects',
      color: '#ffffff'
    },
    {
      title: 'Import Projects',
      description: 'Bulk import projects from spreadsheet',
      icon: '📥',
      link: '/admin/import',
      color: '#10b981'
    },
    {
      title: 'Manage Awards',
      description: 'View and manage company awards',
      icon: '🏆',
      link: '/admin/awards',
      color: '#f59e0b'
    },
    {
      title: 'Contact Messages',
      description: 'View and respond to contact messages',
      icon: '📩',
      link: '/admin/contact',
      color: '#8b5cf6'
    },
    {
      title: 'User Management',
      description: 'Manage system users and roles',
      icon: '👤',
      link: '/admin/users',
      color: '#dc2626'
    },
    {
      title: 'Admin Requests',
      description: 'Review and approve admin role requests',
      icon: '⚡',
      link: '/admin/requests',
      color: '#06b6d4'
    },
    {
      title: 'Admin Console',
      description: 'View activity logs and system monitoring',
      icon: '🖥️',
      link: '/admin/console',
      color: '#ffffff'
    },
    {
      title: 'Storage Management',
      description: 'Monitor and manage file storage usage',
      icon: '💽',
      link: '/admin/storage',
      color: '#f97316'
    },
    {
      title: 'Media Files',
      description: 'Manage uploaded images and videos',
      icon: '🖼️',
      link: '/admin/media',
      color: '#84cc16'
    }
  ];

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ color: '#d4af37', fontSize: '18px' }}>Loading dashboard...</div>
      </div>
    );
  }

  return (
    <AdminLayout 
      title="Admin Dashboard"
      subtitle={`Welcome back, ${user?.name || 'Admin'}! Here's your system overview.`}
    >
      <div style={{ color: '#ffffff' }}>
        {/* Header Actions */}
        <div style={{ 
          marginBottom: isMobile ? '20px' : '40px',
          display: 'flex',
          justifyContent: isMobile ? 'center' : 'flex-end',
          alignItems: 'center',
          gap: isMobile ? '10px' : '20px',
          flexWrap: 'wrap'
        }}>
          
          <button
            onClick={() => fetchDashboardData(true)}
            disabled={isRefreshing}
            style={{
              background: isRefreshing ? 'var(--black-600)' : 'var(--gradient-primary)',
              color: isRefreshing ? 'var(--white-50)' : '#000000',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              padding: isMobile ? '10px 16px' : '12px 24px',
              fontSize: isMobile ? '12px' : '14px',
              fontWeight: '600',
              cursor: isRefreshing ? 'not-allowed' : 'pointer',
              transition: 'all var(--transition-base)',
              display: 'flex',
              alignItems: 'center',
              gap: isMobile ? '6px' : '8px',
              boxShadow: isRefreshing ? 'none' : 'var(--shadow-gold)',
              fontFamily: "'Inter', sans-serif",
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => {
              if (!isRefreshing) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-gold-glow)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isRefreshing) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
              }
            }}
          >
            {isRefreshing ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile 
            ? 'repeat(auto-fit, minmax(140px, 1fr))' 
            : isTablet 
            ? 'repeat(auto-fit, minmax(200px, 1fr))'
            : 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: isMobile ? '12px' : isTablet ? '16px' : '20px',
          marginBottom: isMobile ? '20px' : '40px'
        }}>
          {statCards.map((stat, index) => (
            <Link
              key={index}
              to={stat.link}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  background: 'var(--black-800)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 'var(--radius-md)',
                  padding: isMobile ? '1rem' : '1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  transition: 'all var(--transition-base)',
                  cursor: 'pointer',
                  height: '100%',
                  boxShadow: 'var(--shadow-sm)',
                  minHeight: isMobile ? '100px' : 'auto'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
                  e.currentTarget.style.borderColor = stat.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: isMobile ? 'flex-start' : 'center', 
                  marginBottom: isMobile ? '10px' : '15px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    fontSize: isMobile ? '1.5rem' : '2rem',
                    marginRight: isMobile ? '0' : '15px',
                    marginBottom: isMobile ? '8px' : '0'
                  }}>
                    {stat.icon}
                  </div>
                  <div style={{ flex: 1, width: '100%' }}>
                    <h3 style={{
                      fontSize: isMobile ? '1.4rem' : '1.8rem',
                      fontWeight: '600',
                      color: stat.color,
                      margin: '0 0 5px 0',
                      fontFamily: "'Inter', sans-serif",
                      lineHeight: '1.2'
                    }}>
                      {stat.value}
                    </h3>
                    <p style={{
                      color: '#ffffff',
                      fontSize: isMobile ? '0.8rem' : '0.95rem',
                      margin: '0 0 5px 0',
                      fontWeight: '500',
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      {stat.title}
                    </p>
                    {stat.subtitle && (
                      <p style={{
                        color: '#cccccc',
                        fontSize: isMobile ? '0.7rem' : '0.8rem',
                        margin: '0',
                        fontFamily: "'Inter', sans-serif"
                      }}>
                        {stat.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ marginBottom: isMobile ? '20px' : '40px' }}>
          <h2 style={{
            fontSize: isMobile ? '1.2rem' : '1.5rem',
            fontWeight: '600',
            color: '#ffffff',
            marginBottom: isMobile ? '15px' : '25px',
            fontFamily: "'Inter', sans-serif"
          }}>
            Quick Actions
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile 
              ? '1fr' 
              : isTablet 
              ? 'repeat(auto-fit, minmax(200px, 1fr))'
              : 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: isMobile ? '12px' : isTablet ? '16px' : '20px'
          }}>
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '15px',
                    padding: isMobile ? '15px' : '25px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    minHeight: isMobile ? '80px' : 'auto'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = action.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <div style={{ 
                    display: 'flex', 
                    alignItems: isMobile ? 'flex-start' : 'center', 
                    marginBottom: isMobile ? '10px' : '15px',
                    flexDirection: isMobile ? 'column' : 'row',
                    textAlign: isMobile ? 'center' : 'left'
                  }}>
                    <div style={{
                      fontSize: isMobile ? '1.4rem' : '2rem',
                      marginRight: isMobile ? '0' : '15px',
                      marginBottom: isMobile ? '8px' : '0'
                    }}>
                      {action.icon}
                    </div>
                    <h3 style={{
                      fontSize: isMobile ? '0.95rem' : '1.1rem',
                      fontWeight: '600',
                      color: action.color,
                      margin: '0',
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      {action.title}
                    </h3>
                  </div>
                  <p style={{
                    color: '#cccccc',
                    fontSize: isMobile ? '0.75rem' : '0.85rem',
                    margin: '0',
                    lineHeight: '1.4',
                    fontFamily: "'Inter', sans-serif"
                  }}>
                    {action.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Activity Monitoring */}
        <div>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#ffffff',
            marginBottom: '25px',
            fontFamily: "'Inter', sans-serif"
          }}>
            Activity Monitoring
          </h2>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            padding: '25px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '3rem',
              marginBottom: '20px',
              color: '#ffffff'
            }}>
              🖥️
            </div>
            <h3 style={{
              color: '#ffffff',
              fontSize: '1.2rem',
              fontWeight: '600',
              marginBottom: '10px',
              fontFamily: "'Inter', sans-serif"
            }}>
              Admin Console
            </h3>
            <p style={{
              color: '#cccccc',
              fontSize: '0.9rem',
              marginBottom: '20px',
              lineHeight: '1.5'
            }}>
              Monitor all admin activities, track user actions, and view detailed system logs.
              Access comprehensive activity tracking and debugging tools.
            </p>
            <Link
              to="/admin/console"
              style={{
                display: 'inline-block',
                background: 'var(--gradient-primary)',
                color: '#000000',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all var(--transition-base)',
                boxShadow: 'var(--shadow-gold)',
                fontFamily: "'Inter', sans-serif"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-gold-glow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
              }}
            >
              Open Admin Console →
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
document.head.appendChild(style);
