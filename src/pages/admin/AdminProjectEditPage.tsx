/**
 * Admin Project Edit Page
 * Edit existing projects with form validation and file uploads
 */

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProjectForm } from '../../components/ProjectForm';
import { AdminLayout } from '../../components/AdminLayout';
import { useNotifications } from '../../components/NotificationSystem';
import type { ProjectDto } from '../../types/api';

export const AdminProjectEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success } = useNotifications();

  const handleSuccess = (project: ProjectDto) => {
    success(`Project "${project.name}" updated successfully!`);
    navigate('/admin/projects');
  };

  const handleCancel = () => {
    navigate('/admin/projects');
  };

  if (!id) {
    navigate('/admin/projects');
    return null;
  }

  return (
    <AdminLayout 
      title="Edit Project"
      subtitle="Update project details, images, and information"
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
          projectId={id}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </AdminLayout>
  );
};
