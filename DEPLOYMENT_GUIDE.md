# Full-Stack Deployment Guide

## 🚀 Quick Start

### 1. Backend Setup (ASP.NET)

#### Prerequisites
- .NET 8.0 SDK
- SQL Server or PostgreSQL

#### Steps
```bash
cd Elzahy_back/Elzahy

# Update appsettings.json with your database connection
# Update CORS origins to include your frontend URL

# Run migrations
dotnet ef database update

# Run the backend
dotnet run
```

The backend will be available at `http://localhost:5000`

### 2. Frontend Setup (React + Vite)

#### Prerequisites
- Node.js 18+ and npm

#### Steps
```bash
cd my-react-app

# Install dependencies
npm install

# Create .env.local file with:
echo "VITE_API_BASE_URL=http://localhost:5000/api" > .env.local
echo "VITE_MEDIA_BASE_URL=http://localhost:5000/uploads" >> .env.local

# Run the frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

## ⚙️ Environment Configuration

### Frontend (.env.local)
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_MEDIA_BASE_URL=http://localhost:5000/uploads
```

### Backend (appsettings.json)
Update the CORS policy to include your frontend URL:
```json
{
  "Cors": {
    "AllowedOrigins": [
      "http://localhost:5173",
      "http://localhost:3000",
      "https://yourdomain.com"
    ]
  }
}
```

## 🔐 Admin Access

### Default Admin Account
The backend seeds a default admin account on first run. Check the seeding logic in `Program.cs` or create an admin user:

1. Register a new user at `/admin`
2. Set `RequestAdminRole` to true during registration
3. An admin must approve the request at `/admin/requests`

### Hidden Admin Routes
- **Login**: `http://localhost:5173/admin`
- **Dashboard**: After login, access at `/admin/dashboard`

All admin routes are hidden from the main navigation and require authentication.

## 📦 Production Deployment

### Backend (ASP.NET)

#### Option 1: Azure App Service
```bash
# Publish the app
cd Elzahy_back/Elzahy
dotnet publish -c Release -o ./publish

# Deploy to Azure (using Azure CLI)
az webapp deployment source config-zip --resource-group <group> --name <app-name> --src ./publish.zip
```

#### Option 2: Docker
```bash
cd Elzahy_back

# Build the image
docker build -t elzahy-backend -f Elzahy/Dockerfile .

# Run the container
docker run -p 5000:80 -e ConnectionStrings__DefaultConnection="<your-connection-string>" elzahy-backend
```

### Frontend (React + Vite)

#### Option 1: Vercel
```bash
cd my-react-app

# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Configure environment variables in Vercel dashboard:
- `VITE_API_BASE_URL`: Your production API URL
- `VITE_MEDIA_BASE_URL`: Your production media URL

#### Option 2: Netlify
```bash
cd my-react-app

# Build the app
npm run build

# Deploy the dist folder to Netlify
# Or connect your Git repository in Netlify dashboard
```

#### Option 3: Nginx
```bash
cd my-react-app

# Build the app
npm run build

# Copy dist folder to Nginx
cp -r dist/* /var/www/html/

# Configure Nginx for SPA
```

Example Nginx configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy API requests to backend
    location /api {
        proxy_pass http://backend:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔒 Security Checklist

### Backend
- [ ] Update JWT secret key in production
- [ ] Enable HTTPS
- [ ] Configure proper CORS origins
- [ ] Set up rate limiting
- [ ] Enable SQL injection protection (use parameterized queries)
- [ ] Set up logging and monitoring
- [ ] Configure file upload limits
- [ ] Enable authentication on all admin endpoints

### Frontend
- [ ] Update API URLs for production
- [ ] Remove console.log statements
- [ ] Enable production build optimizations
- [ ] Configure CSP headers
- [ ] Set up error tracking (e.g., Sentry)
- [ ] Enable HTTPS
- [ ] Configure proper caching headers

## 🧪 Testing

### Backend
```bash
cd Elzahy_back
dotnet test
```

### Frontend
```bash
cd my-react-app
npm run test
```

## 📊 Features Checklist

### ✅ Implemented
- [x] Authentication (JWT with refresh tokens)
- [x] Role-based authorization (Admin/User)
- [x] Projects CRUD with media upload
- [x] Awards CRUD with image upload
- [x] Contact messages
- [x] Admin dashboard
- [x] Spreadsheet import (CSV/XLSX)
- [x] Project filtering and pagination
- [x] File upload (images/videos)
- [x] Responsive design
- [x] Form validation
- [x] Error handling

### 🔄 To Be Completed
- [ ] Contact messages management UI
- [ ] Users management UI
- [ ] Admin requests approval UI
- [ ] Public awards display page
- [ ] Email notifications
- [ ] Two-factor authentication UI
- [ ] Password reset UI
- [ ] User profile page
- [ ] Search functionality
- [ ] Analytics dashboard

## 📝 API Documentation

### Available Endpoints

#### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- POST `/api/auth/refresh` - Refresh access token
- POST `/api/auth/logout` - Logout user

#### Projects (Public)
- GET `/api/projects` - Get all projects (with filters)
- GET `/api/projects/summary` - Get projects summary
- GET `/api/projects/{id}` - Get project details
- GET `/api/projects/{id}/images` - Get project images
- GET `/api/projects/{id}/videos` - Get project videos

#### Projects (Admin)
- POST `/api/projects` - Create project
- PUT `/api/projects/{id}` - Update project
- DELETE `/api/projects/{id}` - Delete project
- POST `/api/projects/{id}/images` - Upload images
- POST `/api/projects/{id}/videos` - Upload videos

#### Awards (Public)
- GET `/api/awards` - Get all awards
- GET `/api/awards/{id}` - Get award details
- GET `/api/awards/{id}/image` - Get award image

#### Awards (Admin)
- POST `/api/awards` - Create award
- PUT `/api/awards/{id}` - Update award
- DELETE `/api/awards/{id}` - Delete award

#### Contact
- POST `/api/contact` - Submit contact message
- GET `/api/contact` - Get all messages (Admin)
- GET `/api/contact/{id}` - Get message (Admin)
- PUT `/api/contact/{id}` - Update message status (Admin)
- DELETE `/api/contact/{id}` - Delete message (Admin)

#### Admin
- GET `/api/admin/users` - Get all users
- GET `/api/admin/requests` - Get admin requests
- POST `/api/admin/requests/{id}/process` - Approve/reject request
- DELETE `/api/admin/users/{id}` - Delete user

## 🐛 Troubleshooting

### Backend Issues

#### CORS Errors
Make sure your frontend URL is in the allowed origins list in `appsettings.json`:
```json
{
  "Cors": {
    "AllowedOrigins": ["http://localhost:5173"]
  }
}
```

#### Database Connection
Check your connection string in `appsettings.json` and ensure the database server is running.

#### File Upload Issues
Ensure the `uploads` folder has write permissions and the file size limits are configured properly.

### Frontend Issues

#### API Connection Errors
1. Check `.env.local` file exists and has correct API URL
2. Verify backend is running
3. Check browser console for CORS errors

#### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Type Errors
```bash
# Rebuild TypeScript
npm run build
```

## 📚 Additional Resources

- [ASP.NET Core Documentation](https://docs.microsoft.com/en-us/aspnet/core/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Axios Documentation](https://axios-http.com/)

## 🆘 Support

For issues or questions:
1. Check the console for error messages
2. Review the integration status in `INTEGRATION_STATUS.md`
3. Check API responses in browser DevTools Network tab
4. Verify authentication tokens are being sent correctly

## 📄 License

[Your License Here]

---

Last Updated: $(date)
Generated by AI Assistant

