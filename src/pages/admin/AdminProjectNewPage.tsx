/**
 * Admin New Project Page
 * Create a new project
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProjectForm } from '../../components/ProjectForm';
import { AdminLayout } from '../../components/AdminLayout';
import { useNotifications } from '../../components/NotificationSystem';
import type { ProjectDto } from '../../types/api';

export const AdminProjectNewPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useNotifications();

  const handleSuccess = (project: ProjectDto) => {
    success(`Project "${project.name}" created successfully!`);
    navigate(`/admin/projects/${project.id}`);
  };

  const handleCancel = () => {
    navigate('/admin/projects');
  };

  return (
    <AdminLayout 
      title="Create New Project"
      subtitle="Add a new project with details, images, and information"
    >
      {/* Form Container */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(212, 175, 55, 0.2)',
        padding: '2rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
      }}>
        <ProjectForm
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </AdminLayout>
  );
};
