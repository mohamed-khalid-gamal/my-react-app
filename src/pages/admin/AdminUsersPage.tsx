/**
 * Admin Users Management Page
 * Complete CRUD operations for user management
 */

import React, { useState, useEffect } from 'react';
import { useNotifications } from '../../components/NotificationSystem';
import { usersApi } from '../../api/usersApi';
import type { UserManagementDto, AdminRegisterRequestDto } from '../../types/api';

export const AdminUsersPage: React.FC = () => {
  const { success, error: showError } = useNotifications();
  const [users, setUsers] = useState<UserManagementDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  
  const pageSize = 20;

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await usersApi.getAllUsers(currentPage, pageSize, searchTerm);
      
      if (response && Array.isArray(response)) {
        setUsers(response);
        setTotalPages(1);
        setTotalCount(response.length);
      } else {
        setError('Failed to fetch users - unexpected response format');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch users');
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch users when dependencies change
  useEffect(() => {
    fetchUsers();
  }, [currentPage, searchTerm]);

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    setDeleteLoading(userId);
    try {
      await usersApi.deleteUser(userId);
      setUsers(prev => prev.filter(u => u.id !== userId));
      setTotalCount(prev => prev - 1);
      success('User deleted successfully');
    } catch (err) {
      showError('Failed to delete user', err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleToggleUserLock = async (userId: string) => {
    try {
      await usersApi.toggleUserLock(userId);
      setUsers(prev => prev.map(u => 
        u.id === userId ? { ...u, lockoutEnd: u.lockoutEnd ? undefined : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() } : u
      ));
      success('User status updated successfully');
    } catch (err) {
      showError('Failed to update user status', err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const handleUpdateUserRole = async (userId: string, newRole: string) => {
    try {
      await usersApi.updateUserRole(userId, newRole);
      setUsers(prev => prev.map(u => 
        u.id === userId ? { ...u, role: newRole } : u
      ));
      success('User role updated successfully');
    } catch (err) {
      showError('Failed to update user role', err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchUsers();
  };

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(users.map(u => u.id).filter((id): id is string => id !== undefined));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedUsers.length === 0) return;
    
    if (!window.confirm(`Are you sure you want to delete ${selectedUsers.length} users? This action cannot be undone.`)) {
      return;
    }

    try {
      await usersApi.bulkDeleteUsers(selectedUsers);
      setUsers(prev => prev.filter(u => u.id && !selectedUsers.includes(u.id)));
      setTotalCount(prev => prev - selectedUsers.length);
      setSelectedUsers([]);
      success(`${selectedUsers.length} users deleted successfully`);
    } catch (err) {
      showError('Failed to delete users', err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin': return '#dc2626';
      case 'User': return '#16a34a';
      case 'Moderator': return '#f59e0b';
      case 'Editor': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const getUserStatusColor = (user: UserManagementDto) => {
    if (!user.emailConfirmed) return '#f59e0b'; // yellow
    if (user.lockoutEnd && new Date(user.lockoutEnd) > new Date()) return '#ef4444'; // red
    return '#10b981'; // green
  };

  const getUserStatusText = (user: UserManagementDto) => {
    if (!user.emailConfirmed) return 'Unconfirmed';
    if (user.lockoutEnd && new Date(user.lockoutEnd) > new Date()) return 'Locked';
    return 'Active';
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
        <div>Loading users...</div>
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
              User Management
            </h1>
            <p style={{ color: '#cccccc', fontSize: '1.1rem' }}>
              {totalCount} users total
            </p>
          </div>

          <button
            onClick={() => setShowCreateForm(true)}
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
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff';
            }}
          >
            + Create New User
          </button>
        </div>

        {/* Search and Filters */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '25px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: '30px'
        }}>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: 1,
                minWidth: '300px',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                fontSize: '14px'
              }}
            />
            
            <button
              type="submit"
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                background: '#3b82f6',
                color: '#ffffff',
                border: 'none',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Search
            </button>

            {selectedUsers.length > 0 && (
              <button
                type="button"
                onClick={handleBulkDelete}
                style={{
                  padding: '12px 20px',
                  borderRadius: '8px',
                  background: '#ef4444',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Delete Selected ({selectedUsers.length})
              </button>
            )}
          </form>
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

        {/* Users Table */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden'
        }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <input
                      type="checkbox"
                      checked={selectedUsers.length === users.length && users.length > 0}
                      onChange={handleSelectAll}
                      style={{ transform: 'scale(1.2)' }}
                    />
                  </th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#ffffff', fontWeight: '600' }}>
                    User
                  </th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#ffffff', fontWeight: '600' }}>
                    Role
                  </th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#ffffff', fontWeight: '600' }}>
                    Status
                  </th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#ffffff', fontWeight: '600' }}>
                    Last Login
                  </th>
                  <th style={{ padding: '15px', textAlign: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#ffffff', fontWeight: '600' }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <td style={{ padding: '15px' }}>
                      <input
                        type="checkbox"
                        checked={user.id ? selectedUsers.includes(user.id) : false}
                        onChange={() => user.id && handleSelectUser(user.id)}
                        style={{ transform: 'scale(1.2)' }}
                      />
                    </td>
                    <td style={{ padding: '15px' }}>
                      <div>
                        <div style={{ fontWeight: '600', color: '#ffffff', marginBottom: '4px' }}>
                          {user.name}
                        </div>
                        <div style={{ fontSize: '14px', color: '#cccccc' }}>
                          {user.email}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <select
                        value={user.role}
                        onChange={(e) => user.id && handleUpdateUserRole(user.id, e.target.value)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '6px',
                          border: `2px solid ${getRoleBadgeColor(user.role || 'User')}`,
                          background: '#2a2a2a',
                          color: '#ffffff',
                          fontSize: '13px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
                        }}
                      >
                        <option value="User" style={{ background: '#2a2a2a', color: '#ffffff', padding: '8px' }}>👤 User</option>
                        <option value="Admin" style={{ background: '#2a2a2a', color: '#ffffff', padding: '8px' }}>⚡ Admin</option>
                        <option value="Moderator" style={{ background: '#2a2a2a', color: '#ffffff', padding: '8px' }}>🛡️ Moderator</option>
                        <option value="Editor" style={{ background: '#2a2a2a', color: '#ffffff', padding: '8px' }}>✏️ Editor</option>
                      </select>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        background: `${getUserStatusColor(user)}20`,
                        color: getUserStatusColor(user),
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {getUserStatusText(user)}
                      </span>
                    </td>
                    <td style={{ padding: '15px', color: '#cccccc', fontSize: '14px' }}>
                      {usersApi.getLastLoginText(user.createdAt)}
                    </td>
                    <td style={{ padding: '15px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => user.id && handleToggleUserLock(user.id)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '6px',
                            border: 'none',
                            background: (user.lockoutEnd && new Date(user.lockoutEnd) > new Date()) ? '#10b981' : '#f59e0b',
                            color: '#ffffff',
                            fontSize: '12px',
                            fontWeight: '500',
                            cursor: 'pointer'
                          }}
                        >
                          {(user.lockoutEnd && new Date(user.lockoutEnd) > new Date()) ? 'Unlock' : 'Lock'}
                        </button>
                        
                        <button
                          onClick={() => user.id && handleDeleteUser(user.id)}
                          disabled={deleteLoading === user.id}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '6px',
                            border: 'none',
                            background: deleteLoading === user.id ? '#666666' : '#ef4444',
                            color: '#ffffff',
                            fontSize: '12px',
                            fontWeight: '500',
                            cursor: deleteLoading === user.id ? 'not-allowed' : 'pointer'
                          }}
                        >
                          {deleteLoading === user.id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {users.length === 0 && !isLoading && (
            <div style={{
              padding: '40px',
              textAlign: 'center',
              color: '#888888'
            }}>
              {searchTerm ? 'No users found matching your search.' : 'No users found.'}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
            marginTop: '30px'
          }}>
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: currentPage === 1 ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.1)',
                color: currentPage === 1 ? '#666666' : '#ffffff',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
              }}
            >
              Previous
            </button>
            
            <span style={{ color: '#cccccc', fontSize: '14px' }}>
              Page {currentPage} of {totalPages}
            </span>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: currentPage === totalPages ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.1)',
                color: currentPage === totalPages ? '#666666' : '#ffffff',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Create User Modal */}
      {showCreateForm && (
        <CreateUserModal
          onClose={() => setShowCreateForm(false)}
          onSuccess={(newUser) => {
            setUsers(prev => [newUser, ...prev]);
            setTotalCount(prev => prev + 1);
            setShowCreateForm(false);
            success('User created successfully');
          }}
        />
      )}
    </div>
  );
};

// Create User Modal Component
interface CreateUserModalProps {
  onClose: () => void;
  onSuccess: (user: any) => void;
}

const CreateUserModal: React.FC<CreateUserModalProps> = ({ onClose, onSuccess }) => {
  const { error: showError } = useNotifications();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'User'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const errors = usersApi.validateUserData(formData as AdminRegisterRequestDto);
    if (errors.length > 0) {
      showError('Validation Error', errors.join(', '));
      return;
    }

    setIsLoading(true);
    try {
      const newUser = await usersApi.createUser(formData as AdminRegisterRequestDto);
      onSuccess(newUser);
    } catch (err) {
      showError('Failed to create user', err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  };

  const generatePassword = () => {
    const password = usersApi.generateRandomPassword();
    setFormData(prev => ({ ...prev, password }));
  };

  return (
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
      zIndex: 1000
    }}>
      <div style={{
        background: 'rgba(15, 17, 21, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '15px',
        padding: '30px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <h2 style={{
          color: '#ffffff',
          fontSize: '1.8rem',
          fontWeight: '600',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          Create New User
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Full Name *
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
              placeholder="Enter full name"
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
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
              placeholder="Enter email address"
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Password *
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={generatePassword}
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '12px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                Generate
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Role *
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              required
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                background: '#2a2a2a',
                color: '#ffffff',
                fontSize: '14px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
              }}
            >
              <option value="User" style={{ background: '#2a2a2a', color: '#ffffff', padding: '10px' }}>👤 User</option>
              <option value="Admin" style={{ background: '#2a2a2a', color: '#ffffff', padding: '10px' }}>⚡ Admin</option>
              <option value="Moderator" style={{ background: '#2a2a2a', color: '#ffffff', padding: '10px' }}>🛡️ Moderator</option>
              <option value="Editor" style={{ background: '#2a2a2a', color: '#ffffff', padding: '10px' }}>✏️ Editor</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '12px 30px',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                background: 'transparent',
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isLoading}
              style={{
                padding: '12px 30px',
                borderRadius: '8px',
                border: 'none',
                background: isLoading ? '#666666' : '#ffffff',
                color: '#0f1115',
                fontSize: '14px',
                fontWeight: '600',
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? 'Creating...' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};