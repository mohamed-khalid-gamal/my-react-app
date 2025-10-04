# React + .NET Integration Setup

## Environment Configuration

Create a `.env.local` file in the root directory with the following variables:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api
VITE_MEDIA_BASE_URL=http://localhost:5000/uploads

# For production, update these URLs to your actual backend URLs
# VITE_API_BASE_URL=https://your-backend-domain.com/api
# VITE_MEDIA_BASE_URL=https://your-backend-domain.com/uploads
```

## Backend CORS Configuration

The .NET backend needs to allow the React frontend origins. Update the CORS configuration in `Program.cs`:

```csharp
var allowedOrigins = new[]
{
    configuredFrontendUrl,
    "https://elzahygroup.com".TrimEnd('/'),
    "http://localhost:4200".TrimEnd('/'),
    "http://localhost:5173".TrimEnd('/'), // Add Vite dev server
    "http://localhost:3000".TrimEnd('/')  // Add alternative dev port
}
```

## Admin Access

The admin dashboard is accessible at `/admin` but is not visible in the navigation. Only users with admin role can access:

- `/admin` - Admin login
- `/admin/dashboard` - Admin dashboard
- `/admin/projects` - Manage projects
- `/admin/projects/new` - Create new project
- `/admin/projects/:id/edit` - Edit project
- `/admin/import` - Import projects from spreadsheet

## Features Implemented

### ✅ Completed
- [x] Backend API integration with authentication
- [x] Admin login and dashboard (hidden from UI)
- [x] Projects CRUD operations
- [x] Spreadsheet import (CSV/XLSX)
- [x] Public projects listing with filters
- [x] Project details page with media gallery
- [x] Home page counter animations (fixed)
- [x] Route protection and authentication
- [x] JWT token management with refresh
- [x] Responsive design and modern UI

### 🔄 In Progress
- [ ] Backend CORS configuration for Vite dev server
- [ ] Environment variable setup

### 📋 Pending
- [ ] Unit tests for auth/interceptors
- [ ] E2E tests for admin workflows
- [ ] Performance optimizations
- [ ] Error boundary components
- [ ] Loading states and error handling improvements

## Running the Application

1. Start the .NET backend:
   ```bash
   cd ../Elzahy_back/Elzahy
   dotnet run
   ```

2. Start the React frontend:
   ```bash
   npm run dev
   ```

3. Access the application:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - Admin: http://localhost:5173/admin

## Default Admin Credentials

Check the backend seeding logic for default admin credentials, or create an admin user through the registration process with admin role request.

## Spreadsheet Import

The admin can import projects using CSV or Excel files. Download the template from the import page to see the required format. Required fields are:
- name
- description

Optional fields include client, area, googleMapsUrl, startDate, endDate, status, propertyType, location, priceStart, priceEnd, priceCurrency, isPublished, isFeatured.
