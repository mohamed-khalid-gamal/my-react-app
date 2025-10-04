/**
 * Project Form Component
 * Handles creation and editing of projects with file uploads
 */

import React, { useState, useEffect } from 'react';
import { useNotifications } from './NotificationSystem';
import { useActivityTracking } from '../context/ActivityLogger';
import { projectsApi } from '../api/projectsApi';
import { environment } from '../config/env';
import type { ProjectDto, CreateProjectFormRequestDto, UpdateProjectFormRequestDto, ProjectImageDto, ProjectVideoDto } from '../types/api';
import { ProjectStatus } from '../types/api';
import './ProjectForm.css';

interface ProjectFormProps {
  projectId?: string;
  onSuccess?: (project: ProjectDto) => void;
  onCancel?: () => void;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({ projectId, onSuccess, onCancel }) => {
  const { success, error: showError } = useNotifications();
  const activityTracking = useActivityTracking();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingProject, setIsLoadingProject] = useState(!!projectId);
  const [uploadingFiles, setUploadingFiles] = useState<Set<string>>(new Set());
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    client: '',
    area: '',
    googleMapsLink: '',
    startDate: '',
    endDate: '',
    status: ProjectStatus.Current,
    isPublished: false,
    isFeatured: false,
    propertyType: '',
    location: '',
    completionPercentage: 0
  });

  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<ProjectImageDto[]>([]);
  const [existingVideos, setExistingVideos] = useState<ProjectVideoDto[]>([]);
  const [imagesToDelete, setImagesToDelete] = useState<string[]>([]);
  const [videosToDelete, setVideosToDelete] = useState<string[]>([]);

  const loadProject = async () => {
    try {
      setIsLoadingProject(true);
      const project = await projectsApi.getProject(projectId!);
      
      setFormData({
        name: project.name || '',
        description: project.description || '',
        client: project.client || '',
        area: project.projectArea?.toString() || '',
        googleMapsLink: project.googleMapsUrl || '',
        startDate: project.startDate ? project.startDate.split('T')[0] : '',
        endDate: project.endDate ? project.endDate.split('T')[0] : '',
        status: (project.status as unknown as ProjectStatus) || ProjectStatus.Current,
        isPublished: project.isPublished || false,
        isFeatured: project.isFeatured || false,
        propertyType: project.propertyType || '',
        location: project.location || '',
        completionPercentage: 0 // Not available in ProjectDto
      });

      setExistingImages(project.images || []);
      setExistingVideos(project.videos || []);
    } catch (err) {
      showError('Failed to load project', err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoadingProject(false);
    }
  };

  // Load existing project data if editing
  useEffect(() => {
    if (projectId) {
      loadProject();
    }
  }, [projectId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Track button click
    activityTracking.trackButtonClick('image_upload', 'project_form');
    
    const validFiles: File[] = [];
    
    for (const file of files) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        showError('Invalid File Type', `${file.name} is not a valid image file`);
        continue;
      }

      // Validate file size (10MB limit for images)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        showError('File Too Large', `${file.name} exceeds the 10MB size limit`);
        continue;
      }

      validFiles.push(file);
    }

    // Add valid files to the images array
    setImages(prev => [...prev, ...validFiles]);
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Track button click
    activityTracking.trackButtonClick('video_upload', 'project_form');
    
    const validFiles: File[] = [];
    
    for (const file of files) {
      // Validate file type
      if (!file.type.startsWith('video/')) {
        showError('Invalid File Type', `${file.name} is not a valid video file`);
        continue;
      }

      // Validate file size (100MB limit)
      const maxSize = 100 * 1024 * 1024; // 100MB
      if (file.size > maxSize) {
        showError('File Too Large', `${file.name} exceeds the 100MB size limit`);
        continue;
      }

      validFiles.push(file);
    }

    // Add valid files to the videos array
    setVideos(prev => [...prev, ...validFiles]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const removeVideo = (index: number) => {
    setVideos(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (imageId: string) => {
    setExistingImages(prev => prev.filter(img => img.id !== imageId));
    setImagesToDelete(prev => [...prev, imageId]);
  };

  const removeExistingVideo = (videoId: string) => {
    setExistingVideos(prev => prev.filter(vid => vid.id !== videoId));
    setVideosToDelete(prev => [...prev, videoId]);
  };

  const validateForm = (): string[] => {
    const errors: string[] = [];

    if (!formData.name.trim()) errors.push('Project name is required');
    if (!formData.description.trim()) errors.push('Description is required');
    if (!formData.client.trim()) errors.push('Client is required');
    if (!formData.area.trim()) errors.push('Area is required');
    if (!formData.startDate) errors.push('Start date is required');
    if (!formData.endDate) errors.push('End date is required');
    
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      if (start > end) {
        errors.push('Start date must be before end date');
      }
    }

    if (formData.googleMapsLink && !formData.googleMapsLink.includes('maps.google.com') && !formData.googleMapsLink.includes('goo.gl/maps')) {
      errors.push('Please provide a valid Google Maps link');
    }

    return errors;
  };

  const uploadFiles = async (projectId: string): Promise<void> => {
    const uploadPromises: Promise<ProjectImageDto | ProjectVideoDto>[] = [];

    // Upload images using custom upload function
    for (let i = 0; i < images.length; i++) {
      const file = images[i];
      const isMainImage = i === 0; // First image is main image
      
      // Add to uploading files
      setUploadingFiles(prev => new Set([...prev, file.name]));
      
      const uploadPromise = uploadProjectImage(projectId, file, isMainImage);
      uploadPromises.push(uploadPromise);
    }

    // Upload videos using custom upload function
    for (let i = 0; i < videos.length; i++) {
      const file = videos[i];
      const isMainVideo = i === 0; // First video is main video
      
      // Add to uploading files
      setUploadingFiles(prev => new Set([...prev, file.name]));
      
      const uploadPromise = uploadProjectVideo(projectId, file, isMainVideo);
      uploadPromises.push(uploadPromise);
    }

    // Wait for all uploads to complete
    if (uploadPromises.length > 0) {
      await Promise.all(uploadPromises);
    }
  };

  const uploadProjectImage = async (projectId: string, file: File, isMainImage: boolean = false): Promise<ProjectImageDto> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      
      // Add the file with proper field name based on API validation
      formData.append('image', file, file.name);
      formData.append('description', file.name || 'Project image');
      formData.append('isMainImage', isMainImage.toString());
      
      const xhr = new XMLHttpRequest();
      
      // Handle upload progress
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const progress = (event.loaded / event.total) * 100;
          console.log(`Upload progress for ${file.name}: ${progress}%`);
        }
      });

      // Handle completion
      xhr.addEventListener('load', () => {
        setUploadingFiles(prev => {
          const newSet = new Set(prev);
          newSet.delete(file.name);
          return newSet;
        });

        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText);
            console.log(`Image uploaded successfully: ${file.name}`, response);
            activityTracking.trackFileUpload(file.name, file.size, true);
            resolve(response);
          } catch {
            console.log(`Image uploaded successfully: ${file.name}`);
            activityTracking.trackFileUpload(file.name, file.size, true);
            // Create a mock response if parsing fails
            const mockResponse: ProjectImageDto = {
              fileName: file.name,
              fileSize: file.size,
              isMainImage: isMainImage,
              sortOrder: 0
            };
            resolve(mockResponse);
          }
        } else {
          const error = new Error(`Upload failed with status ${xhr.status}: ${xhr.responseText}`);
          console.error(`Image upload failed: ${file.name}`, error);
          activityTracking.trackFileUpload(file.name, file.size, false, error.message);
          reject(error);
        }
      });

      // Handle errors
      xhr.addEventListener('error', () => {
        setUploadingFiles(prev => {
          const newSet = new Set(prev);
          newSet.delete(file.name);
          return newSet;
        });
        const error = new Error('Upload failed due to network error');
        console.error(`Image upload failed: ${file.name}`, error);
        activityTracking.trackFileUpload(file.name, file.size, false, error.message);
        reject(error);
      });

      // Start upload with auth header
      const uploadEndpoint = `${environment.apiBaseUrl}/Projects/${projectId}/images`;
      xhr.open('POST', uploadEndpoint);
      
      // Add Authorization header if token exists
      try {
        const token = localStorage.getItem('accessToken') || localStorage.getItem('authToken');
        if (token) {
          xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        }
      } catch (e) {
        console.warn('Could not get auth token:', e);
      }

      xhr.setRequestHeader('Accept', 'application/json');
      xhr.send(formData);
    });
  };

  const uploadProjectVideo = async (projectId: string, file: File, isMainVideo: boolean = false): Promise<ProjectVideoDto> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      
      // Add the file with proper field name based on API validation
      formData.append('video', file, file.name);
      formData.append('description', file.name || 'Project video');
      formData.append('isMainVideo', isMainVideo.toString());
      
      const xhr = new XMLHttpRequest();
      
      // Handle upload progress
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const progress = (event.loaded / event.total) * 100;
          console.log(`Upload progress for ${file.name}: ${progress}%`);
        }
      });

      // Handle completion
      xhr.addEventListener('load', () => {
        setUploadingFiles(prev => {
          const newSet = new Set(prev);
          newSet.delete(file.name);
          return newSet;
        });

        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText);
            console.log(`Video uploaded successfully: ${file.name}`, response);
            activityTracking.trackFileUpload(file.name, file.size, true);
            resolve(response);
          } catch {
            console.log(`Video uploaded successfully: ${file.name}`);
            activityTracking.trackFileUpload(file.name, file.size, true);
            // Create a mock response if parsing fails
            const mockResponse: ProjectVideoDto = {
              fileName: file.name,
              fileSize: file.size,
              isMainVideo: isMainVideo,
              sortOrder: 0
            };
            resolve(mockResponse);
          }
        } else {
          const error = new Error(`Upload failed with status ${xhr.status}: ${xhr.responseText}`);
          console.error(`Video upload failed: ${file.name}`, error);
          activityTracking.trackFileUpload(file.name, file.size, false, error.message);
          reject(error);
        }
      });

      // Handle errors
      xhr.addEventListener('error', () => {
        setUploadingFiles(prev => {
          const newSet = new Set(prev);
          newSet.delete(file.name);
          return newSet;
        });
        const error = new Error('Upload failed due to network error');
        console.error(`Video upload failed: ${file.name}`, error);
        activityTracking.trackFileUpload(file.name, file.size, false, error.message);
        reject(error);
      });

      // Start upload with auth header
      const uploadEndpoint = `${environment.apiBaseUrl}/Projects/${projectId}/videos`;
      xhr.open('POST', uploadEndpoint);
      
      // Add Authorization header if token exists
      try {
        const token = localStorage.getItem('accessToken') || localStorage.getItem('authToken');
        if (token) {
          xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        }
      } catch (e) {
        console.warn('Could not get auth token:', e);
      }

      xhr.setRequestHeader('Accept', 'application/json');
      xhr.send(formData);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Track form submission attempt
    activityTracking.trackFormSubmit('project_form', false, { 
      projectId: projectId || 'new',
      hasImages: images.length > 0,
      hasVideos: videos.length > 0,
      imageCount: images.length,
      videoCount: videos.length
    });
    
    const errors = validateForm();
    if (errors.length > 0) {
      showError('Validation Error', errors.join(', '));
      activityTracking.trackFormSubmit('project_form', false, { 
        projectId: projectId || 'new',
        validationErrors: errors 
      });
      return;
    }

    setIsLoading(true);

    try {
      // Create form data for project (without files)
      const projectData = {
        name: formData.name,
        description: formData.description,
        client: formData.client,
        projectArea: parseFloat(formData.area) || 0,
        googleMapsUrl: formData.googleMapsLink,
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: formData.status,
        isPublished: formData.isPublished,
        isFeatured: formData.isFeatured,
        propertyType: formData.propertyType,
        location: formData.location,
        sortOrder: 0
      };

      let result: ProjectDto;
      
      if (projectId) {
        // Update existing project
        activityTracking.trackCRUDOperation('update', 'project', projectId, true, {
          projectName: formData.name,
          imageCount: images.length,
          videoCount: videos.length
        });
        
        // Delete removed images/videos first
        if (imagesToDelete.length > 0 || videosToDelete.length > 0) {
          const deleteData = {
            ...projectData,
            imagesToDelete,
            videosToDelete
          };
          result = await projectsApi.updateProject(projectId, deleteData as UpdateProjectFormRequestDto);
        } else {
          result = await projectsApi.updateProject(projectId, projectData as UpdateProjectFormRequestDto);
        }
        
        // Upload new files if any
        if (images.length > 0 || videos.length > 0) {
          await uploadFiles(projectId!);
        }
        
        success('Project updated successfully');
      } else {
        // Create new project first
        activityTracking.trackCRUDOperation('create', 'project', undefined, true, {
          projectName: formData.name,
          imageCount: images.length,
          videoCount: videos.length
        });
        
        result = await projectsApi.createProject(projectData as CreateProjectFormRequestDto);
        
        // Upload files to the newly created project
        if (images.length > 0 || videos.length > 0) {
          await uploadFiles(result.id!);
        }
        
        success('Project created successfully');
      }

      if (onSuccess) {
        onSuccess(result);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      showError(
        projectId ? 'Failed to update project' : 'Failed to create project',
        errorMessage
      );
      
      // Track failed operation
      activityTracking.trackCRUDOperation(
        projectId ? 'update' : 'create', 
        'project', 
        projectId, 
        false, 
        { 
          projectName: formData.name,
          error: errorMessage 
        }
      );
      
      activityTracking.trackFormSubmit('project_form', false, { 
        projectId: projectId || 'new',
        error: errorMessage 
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingProject) {
    return (
      <div className="loading-container">
        <div className="loading-text">Loading project...</div>
      </div>
    );
  }


  return (
    <div className="project-form-container">
      <h2 className="project-form-title">
        {projectId ? 'Edit Project' : 'Create New Project'}
      </h2>


      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* Project Name */}
          <div className="form-field">
            <label className="form-label">
              Project Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="Enter project name"
            />
          </div>

          {/* Client */}
          <div className="form-field">
            <label className="form-label">
              Client *
            </label>
            <input
              type="text"
              name="client"
              value={formData.client}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="Enter client name"
            />
          </div>

          {/* Area */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Area *
            </label>
            <input
              type="text"
              name="area"
              value={formData.area}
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
              placeholder="Enter area (e.g., 1500 sqm)"
            />
          </div>

          {/* Location */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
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
              placeholder="Enter location"
            />
          </div>

          {/* Property Type */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Property Type
            </label>
            <select
              name="propertyType"
              value={formData.propertyType}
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
            >
              <option value="" style={{ background: '#1a1a1a', color: '#ffffff' }}>Select property type</option>
              <option value="Residential" style={{ background: '#1a1a1a', color: '#ffffff' }}>Residential</option>
              <option value="Commercial" style={{ background: '#1a1a1a', color: '#ffffff' }}>Commercial</option>
              <option value="Industrial" style={{ background: '#1a1a1a', color: '#ffffff' }}>Industrial</option>
              <option value="Mixed-Use" style={{ background: '#1a1a1a', color: '#ffffff' }}>Mixed-Use</option>
              <option value="Infrastructure" style={{ background: '#1a1a1a', color: '#ffffff' }}>Infrastructure</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Status *
            </label>
            <select
              name="status"
              value={formData.status}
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
            >
              <option value={ProjectStatus.Current} style={{ background: '#1a1a1a', color: '#ffffff' }}>Current</option>
              <option value={ProjectStatus.Future} style={{ background: '#1a1a1a', color: '#ffffff' }}>Future</option>
              <option value={ProjectStatus.Past} style={{ background: '#1a1a1a', color: '#ffffff' }}>Past</option>
            </select>
          </div>

          {/* Start Date */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Start Date *
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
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

          {/* End Date */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              End Date *
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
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

          {/* Completion Percentage */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Completion Percentage
            </label>
            <input
              type="number"
              name="completionPercentage"
              value={formData.completionPercentage}
              onChange={handleInputChange}
              min="0"
              max="100"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                fontSize: '14px'
              }}
              placeholder="0-100"
            />
          </div>
        </div>

        {/* Description */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            rows={4}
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
            placeholder="Enter project description"
          />
        </div>

        {/* Google Maps Link */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
            Google Maps Link
          </label>
          <input
            type="url"
            name="googleMapsLink"
            value={formData.googleMapsLink}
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
            placeholder="https://maps.google.com/..."
          />
        </div>

        {/* Checkboxes */}
        <div style={{ display: 'flex', gap: '30px', marginBottom: '30px' }}>
          <label style={{ display: 'flex', alignItems: 'center', color: '#ffffff', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="isPublished"
              checked={formData.isPublished}
              onChange={handleInputChange}
              style={{ marginRight: '8px', transform: 'scale(1.2)' }}
            />
            Published
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', color: '#ffffff', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleInputChange}
              style={{ marginRight: '8px', transform: 'scale(1.2)' }}
            />
            Featured
          </label>
        </div>

        {/* File Uploads */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          {/* Images */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Project Images
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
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
            
            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div style={{ marginTop: '10px' }}>
                <div style={{ color: '#cccccc', fontSize: '12px', marginBottom: '5px' }}>Existing Images:</div>
                {existingImages.map((img) => (
                  <div key={img.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '5px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '4px',
                    marginBottom: '5px'
                  }}>
                    <span style={{ color: '#ffffff', fontSize: '12px' }}>{img.fileName || `Image ${img.id}`}</span>
                    <button
                      type="button"
                      onClick={() => removeExistingImage(img.id!)}
                      style={{
                        background: '#ef4444',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '2px 6px',
                        fontSize: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* New Images */}
            {images.length > 0 && (
              <div style={{ marginTop: '10px' }}>
                <div style={{ color: '#cccccc', fontSize: '12px', marginBottom: '5px' }}>New Images:</div>
                {images.map((file, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '5px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '4px',
                    marginBottom: '5px'
                  }}>
                    <span style={{ color: '#ffffff', fontSize: '12px' }}>{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      style={{
                        background: '#ef4444',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '2px 6px',
                        fontSize: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Videos */}
          <div>
            <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontWeight: '500' }}>
              Project Videos
            </label>
            <input
              type="file"
              multiple
              accept="video/*"
              onChange={handleVideoChange}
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
            
            {/* Existing Videos */}
            {existingVideos.length > 0 && (
              <div style={{ marginTop: '10px' }}>
                <div style={{ color: '#cccccc', fontSize: '12px', marginBottom: '5px' }}>Existing Videos:</div>
                {existingVideos.map((vid) => (
                  <div key={vid.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '5px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '4px',
                    marginBottom: '5px'
                  }}>
                    <span style={{ color: '#ffffff', fontSize: '12px' }}>{vid.fileName || `Video ${vid.id}`}</span>
                    <button
                      type="button"
                      onClick={() => removeExistingVideo(vid.id!)}
                      style={{
                        background: '#ef4444',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '2px 6px',
                        fontSize: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* New Videos */}
            {videos.length > 0 && (
              <div style={{ marginTop: '10px' }}>
                <div style={{ color: '#cccccc', fontSize: '12px', marginBottom: '5px' }}>New Videos:</div>
                {videos.map((file, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '5px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '4px',
                    marginBottom: '5px'
                  }}>
                    <span style={{ color: '#ffffff', fontSize: '12px' }}>{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      style={{
                        background: '#ef4444',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '2px 6px',
                        fontSize: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Upload Status */}
        {uploadingFiles.size > 0 && (
          <div className="upload-status">
            <div className="upload-status-title">
              Uploading files...
            </div>
            {Array.from(uploadingFiles).map((fileName) => (
              <div key={fileName} className="upload-item">
                <div className="upload-spinner" />
                {fileName}
              </div>
            ))}
          </div>
        )}

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="cancel-button"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={isLoading}
            className="submit-button"
          >
            {isLoading ? 'Saving...' : (projectId ? 'Update Project' : 'Create Project')}
          </button>
        </div>
      </form>
    </div>
  );
};
