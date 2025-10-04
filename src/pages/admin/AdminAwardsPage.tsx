/**
 * Admin Awards Management Page
 * CRUD operations for awards matching backend API
 */

import React, { useState, useEffect } from 'react';
import { awardsApi } from '../../api/awardsApi';
import { useNotifications } from '../../components/NotificationSystem';
import type { AwardDto, CreateAwardFormRequestDto, UpdateAwardFormRequestDto } from '../../types/api';

export const AdminAwardsPage: React.FC = () => {
  const { success, error: showError } = useNotifications();
  const [awards, setAwards] = useState<AwardDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAward, setEditingAward] = useState<AwardDto | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state matching backend DTO
  const [formData, setFormData] = useState({
    name: '',
    givenBy: '',
    dateReceived: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
    description: '',
    certificateUrl: '',
    image: null as File | null,
    isPublished: true,
    sortOrder: 0
  });

  useEffect(() => {
    fetchAwards();
  }, []);

  const fetchAwards = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('🏆 Fetching awards...');
      const awards = await awardsApi.getAwards();
      
      console.log('🏆 Awards API Response:', awards);
      
      if (awards && Array.isArray(awards)) {
        console.log('✅ Awards data received:', awards.length, 'awards');
        setAwards(awards);
      } else {
        console.error('❌ Failed to fetch awards: Invalid response format');
        setError('Failed to load awards');
        setAwards([]);
      }
    } catch (error: any) {
      console.error('❌ Error fetching awards:', error);
      setError(error.message || 'Failed to load awards');
      setAwards([]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      givenBy: '',
      dateReceived: new Date().toISOString().split('T')[0],
      description: '',
      certificateUrl: '',
      image: null,
      isPublished: true,
      sortOrder: 0
    });
    setEditingAward(null);
  };

  const openCreateForm = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEditForm = (award: AwardDto) => {
    setFormData({
      name: award.name || '',
      givenBy: award.givenBy || '',
      dateReceived: award.dateReceived ? award.dateReceived.split('T')[0] : new Date().toISOString().split('T')[0],
      description: award.description || '',
      certificateUrl: award.certificateUrl || '',
      image: null, // Don't pre-fill image
      isPublished: award.isPublished,
      sortOrder: award.sortOrder
    });
    setEditingAward(award);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    resetForm();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, image: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.givenBy.trim()) {
      setError('Name and Given By are required');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      if (editingAward) {
        // Update existing award
        const updateData: UpdateAwardFormRequestDto = {
          name: formData.name,
          givenBy: formData.givenBy,
          dateReceived: formData.dateReceived,
          description: formData.description || undefined,
          certificateUrl: formData.certificateUrl || undefined,
          image: formData.image || undefined,
          isPublished: formData.isPublished,
          sortOrder: formData.sortOrder
        };

        console.log('🏆 Updating award:', editingAward.id, updateData);
        await awardsApi.updateAward(editingAward.id!, updateData);
        console.log('✅ Award updated successfully');
      } else {
        // Create new award
        const createData: CreateAwardFormRequestDto = {
          name: formData.name,
          givenBy: formData.givenBy,
          dateReceived: formData.dateReceived,
          description: formData.description || undefined,
          certificateUrl: formData.certificateUrl || undefined,
          image: formData.image || undefined,
          isPublished: formData.isPublished,
          sortOrder: formData.sortOrder
        };

        console.log('🏆 Creating award:', createData);
        await awardsApi.createAward(createData);
        console.log('✅ Award created successfully');
      }

      // Refresh awards list
      await fetchAwards();
      closeForm();
    } catch (error: any) {
      console.error('❌ Error saving award:', error);
      setError(error.message || 'Failed to save award');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (award: AwardDto) => {
    if (!award.id) return;
    
    if (!window.confirm(`Are you sure you want to delete "${award.name}"?`)) {
      return;
    }

    setDeleteLoading(award.id);
    setError(null);

    try {
      console.log('🗑️ Deleting award:', award.id);
      await awardsApi.deleteAward(award.id);
      console.log('✅ Award deleted successfully');
      
      // Refresh awards list
      await fetchAwards();
    } catch (error: any) {
      console.error('❌ Error deleting award:', error);
      setError(error.message || 'Failed to delete award');
    } finally {
      setDeleteLoading(null);
    }
  };

  const getImageUrl = (award: AwardDto) => {
    if (!award.id) return null;
    return awardsApi.getAwardImageUrl(award.id);
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#ffffff'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            borderTop: '3px solid #ffffff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <div style={{ color: '#ffffff', fontSize: '1.1rem' }}>Loading awards...</div>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
      color: '#ffffff',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#ffffff',
              marginBottom: '10px',
              fontFamily: 'var(--font-serif)'
            }}>
              🏆 Awards Management
            </h1>
            <p style={{ color: '#cccccc', fontSize: '1.1rem' }}>
              Manage awards and recognitions ({awards.length} total)
            </p>
          </div>

          <button
            onClick={openCreateForm}
            style={{
              padding: '12px 24px',
              borderRadius: '8px',
              background: '#ffffff',
              color: '#0f1115',
              border: 'none',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#b8941f';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#d4af37';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontSize: '16px' }}>+</span>
            Add New Award
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '20px',
            color: '#fca5a5'
          }}>
            {error}
          </div>
        )}

        {/* Awards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '24px',
          marginBottom: '30px'
        }}>
          {awards.map((award) => (
            <div key={award.id} style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(212, 175, 55, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
            }}
            >
              {/* Award Image */}
              <div style={{
                height: '200px',
                background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {award.id && (
                  <img
                    src={getImageUrl(award) || '/placeholder-award.jpg'}
                    alt={award.name || 'Award'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder-award.jpg';
                    }}
                  />
                )}
                {!award.isPublished && (
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(245, 158, 11, 0.9)',
                    color: '#ffffff',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    Draft
                  </div>
                )}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '60px',
                  background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))'
                }}></div>
              </div>

              {/* Award Details */}
              <div style={{ padding: '20px' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#ffffff',
                  marginBottom: '8px',
                  lineHeight: '1.3'
                }}>
                  {award.name || 'Untitled Award'}
                </h3>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '8px'
                }}>
                  <span style={{ color: '#ffffff', fontSize: '14px' }}>🏅</span>
                  <span style={{ color: '#cccccc', fontSize: '14px' }}>
                    Given by: {award.givenBy || 'Unknown'}
                  </span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px'
                }}>
                  <span style={{ color: '#ffffff', fontSize: '14px' }}>📅</span>
                  <span style={{ color: '#cccccc', fontSize: '14px' }}>
                    {award.dateReceived ? new Date(award.dateReceived).toLocaleDateString() : 'Unknown'}
                  </span>
                </div>
                
                {award.description && (
                  <p style={{
                    color: '#aaaaaa',
                    fontSize: '14px',
                    lineHeight: '1.5',
                    marginBottom: '16px',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {award.description}
                  </p>
                )}

                {/* Actions */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => openEditForm(award)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '6px',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: '#60a5fa',
                        fontSize: '12px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)';
                        e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                        e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(award)}
                      disabled={deleteLoading === award.id}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '6px',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        background: deleteLoading === award.id ? 'rgba(107, 114, 128, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: deleteLoading === award.id ? '#9ca3af' : '#f87171',
                        fontSize: '12px',
                        fontWeight: '500',
                        cursor: deleteLoading === award.id ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        if (deleteLoading !== award.id) {
                          e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                          e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (deleteLoading !== award.id) {
                          e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                          e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
                        }
                      }}
                    >
                      {deleteLoading === award.id ? '⏳ Deleting...' : '🗑️ Delete'}
                    </button>
                  </div>
                  <span style={{
                    color: '#888888',
                    fontSize: '12px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '4px 8px',
                    borderRadius: '4px'
                  }}>
                    Order: {award.sortOrder}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {awards.length === 0 && !isLoading && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{
              fontSize: '4rem',
              marginBottom: '20px',
              opacity: 0.5
            }}>🏆</div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '10px'
            }}>
              No Awards Yet
            </h3>
            <p style={{
              color: '#aaaaaa',
              fontSize: '1rem',
              marginBottom: '30px'
            }}>
              Get started by creating your first award to showcase your achievements.
            </p>
            <button
              onClick={openCreateForm}
              style={{
                padding: '12px 24px',
                borderRadius: '8px',
                background: '#ffffff',
                color: '#0f1115',
                border: 'none',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#f0f0f0';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Create Your First Award
            </button>
          </div>
        )}

        {/* Form Modal */}
        {isFormOpen && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{
              background: 'rgba(15, 17, 21, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '30px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
            }}>
              <h3 style={{
                color: '#ffffff',
                fontSize: '1.8rem',
                fontWeight: '600',
                marginBottom: '30px',
                textAlign: 'center'
              }}>
                {editingAward ? '✏️ Edit Award' : '🏆 Create New Award'}
              </h3>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Name */}
                <div>
                  <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
                    Award Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '14px'
                    }}
                    placeholder="Enter award name"
                  />
                </div>

                {/* Given By */}
                <div>
                  <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
                    Given By *
                  </label>
                  <input
                    type="text"
                    name="givenBy"
                    value={formData.givenBy}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '14px'
                    }}
                    placeholder="Organization or person"
                  />
                </div>

                {/* Date Received */}
                <div>
                  <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
                    Date Received *
                  </label>
                  <input
                    type="date"
                    name="dateReceived"
                    value={formData.dateReceived}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '14px'
                    }}
                  />
                </div>

                {/* Description */}
                <div>
                  <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '14px',
                      resize: 'vertical'
                    }}
                    placeholder="Award description"
                  />
                </div>

                {/* Certificate URL */}
                <div>
                  <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
                    Certificate URL
                  </label>
                  <input
                    type="url"
                    name="certificateUrl"
                    value={formData.certificateUrl}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '14px'
                    }}
                    placeholder="https://..."
                  />
                </div>

                {/* Image */}
                <div>
                  <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
                    Award Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '14px'
                    }}
                  />
                </div>

                {/* Sort Order */}
                <div>
                  <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
                    Sort Order
                  </label>
                  <input
                    type="number"
                    name="sortOrder"
                    value={formData.sortOrder}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '14px'
                    }}
                  />
                </div>

                {/* Published */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input
                    type="checkbox"
                    name="isPublished"
                    checked={formData.isPublished}
                    onChange={handleInputChange}
                    style={{
                      width: '18px',
                      height: '18px',
                      accentColor: '#d4af37'
                    }}
                  />
                  <label style={{ color: '#ffffff', fontSize: '14px' }}>
                    Published
                  </label>
                </div>

                {/* Form Actions */}
                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', paddingTop: '20px' }}>
                  <button
                    type="button"
                    onClick={closeForm}
                    style={{
                      padding: '12px 30px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'transparent',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    Cancel
                  </button>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      padding: '12px 30px',
                      borderRadius: '8px',
                      border: 'none',
                      background: isSubmitting ? '#666666' : '#d4af37',
                      color: '#0f1115',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.background = '#f0f0f0';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.background = '#ffffff';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }
                    }}
                  >
                    {isSubmitting ? '⏳ Saving...' : (editingAward ? '✏️ Update' : '🏆 Create')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};