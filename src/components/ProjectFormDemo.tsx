/**
 * Enhanced Project Form Demo
 * Shows the complete functionality of the ProjectForm component
 */

import React, { useState } from 'react';
import { ProjectForm } from './ProjectForm';
import type { ProjectDto } from '../types/api';

export const ProjectFormDemo: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<string | undefined>();
  const [projects, setProjects] = useState<ProjectDto[]>([]);

  const handleCreateProject = () => {
    setEditingProject(undefined);
    setShowForm(true);
  };

  const handleEditProject = (projectId: string) => {
    setEditingProject(projectId);
    setShowForm(true);
  };

  const handleProjectSuccess = (project: ProjectDto) => {
    if (editingProject) {
      // Update existing project
      setProjects(prev => prev.map(p => p.id === project.id ? project : p));
    } else {
      // Add new project
      setProjects(prev => [...prev, project]);
    }
    setShowForm(false);
    setEditingProject(undefined);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProject(undefined);
  };

  if (showForm) {
    return (
      <div style={{ 
        padding: '20px', 
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1f2e 100%)',
        minHeight: '100vh'
      }}>
        <ProjectForm
          projectId={editingProject}
          onSuccess={handleProjectSuccess}
          onCancel={handleCancel}
        />
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '20px', 
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1f2e 100%)',
      minHeight: '100vh',
      color: '#ffffff'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ 
          color: '#d4af37', 
          fontSize: '2rem', 
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          Project Management Demo
        </h1>
        
        <div style={{ 
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '15px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: '30px'
        }}>
          <h2 style={{ color: '#d4af37', marginBottom: '20px' }}>
            Features Demonstrated:
          </h2>
          <ul style={{ lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>✅ Create new projects with comprehensive form validation</li>
            <li>✅ Upload multiple images and videos with progress tracking</li>
            <li>✅ Real-time file validation (size, type, format)</li>
            <li>✅ Edit existing projects with file management</li>
            <li>✅ Modern, responsive UI with CSS classes</li>
            <li>✅ Activity tracking and notification system</li>
            <li>✅ Error handling and user feedback</li>
            <li>✅ File upload progress indicators</li>
          </ul>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <button
            onClick={handleCreateProject}
            style={{
              padding: '15px 30px',
              borderRadius: '8px',
              border: 'none',
              background: '#d4af37',
              color: '#0f1115',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#b8941f';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#d4af37';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Create New Project
          </button>
        </div>

        {projects.length > 0 && (
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '15px',
            padding: '30px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <h2 style={{ color: '#d4af37', marginBottom: '20px' }}>
              Created Projects ({projects.length})
            </h2>
            <div style={{ display: 'grid', gap: '15px' }}>
              {projects.map((project) => (
                <div
                  key={project.id}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '8px',
                    padding: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h3 style={{ color: '#ffffff', marginBottom: '5px' }}>
                      {project.name}
                    </h3>
                    <p style={{ color: '#cccccc', fontSize: '14px', margin: 0 }}>
                      Client: {project.client} | Status: {project.status}
                    </p>
                    <p style={{ color: '#cccccc', fontSize: '12px', margin: 0, marginTop: '5px' }}>
                      Images: {project.images?.length || 0} | Videos: {project.videos?.length || 0}
                    </p>
                  </div>
                  <button
                    onClick={() => handleEditProject(project.id!)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      border: '1px solid #d4af37',
                      background: 'transparent',
                      color: '#d4af37',
                      fontSize: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectFormDemo;
