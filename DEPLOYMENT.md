# Deployment Guide

## Prerequisites
- MongoDB Atlas account (free tier recommended)
- Vercel account (for frontend deployment)
- Railway/Heroku account (for backend deployment)

## Backend Deployment

### 1. Update Environment Variables
Update the `.env` file in the backend directory with your MongoDB Atlas connection string:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/landingpage?retryWrites=true&w=majority
PORT=5000
NODE_ENV=production
```

### 2. Deploy to Railway
1. Push your code to GitHub
2. Connect your GitHub repository to Railway
3. Railway will automatically detect the Node.js application
4. Set environment variables in Railway dashboard
5. Deploy the application

### 3. Alternative: Deploy to Heroku
```bash
# Install Heroku CLI
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_connection_string
heroku config:set NODE_ENV=production
git push heroku main
```

## Frontend Deployment

### 1. Update API URL
Update `.env.local` in the frontend directory:

```
NEXT_PUBLIC_API_URL=https://your-backend-url.herokuapp.com
```

### 2. Deploy to Vercel
1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically detect the Next.js application
4. Deploy the application

## Database Setup

### MongoDB Atlas Configuration
1. Create a free MongoDB Atlas account
2. Create a new cluster (free tier)
3. Create a database user
4. Configure network access (allow all IPs for development)
5. Get your connection string
6. Update your backend environment variables

## Running the Application

### Development
```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

### Production
- Frontend: Access via Vercel URL
- Backend: Access via Railway/Heroku URL
- Admin Panel: `https://your-frontend-url.vercel.app/admin`

## Features Implemented

### Landing Page
- ✅ Hero section with gradient background
- ✅ Our Projects section (fetches from backend)
- ✅ Happy Clients section (fetches from backend)
- ✅ Contact Form with validation
- ✅ Newsletter subscription
- ✅ Responsive design
- ✅ Modern UI with Tailwind CSS

### Admin Panel
- ✅ Project Management (CRUD operations)
- ✅ Client Management (CRUD operations)
- ✅ Contact Form submissions viewer
- ✅ Newsletter subscriptions viewer with export
- ✅ Image upload with cropping (450x350)
- ✅ Search functionality
- ✅ Tab-based interface

### Backend API
- ✅ RESTful API endpoints
- ✅ Image upload and processing with Sharp
- ✅ Data validation with express-validator
- ✅ Error handling
- ✅ CORS configuration
- ✅ Security with Helmet

### Additional Features
- ✅ Image cropping to specific ratio (450x350)
- ✅ Placeholder images for missing content
- ✅ Email export functionality
- ✅ Search and filter capabilities
- ✅ Responsive design throughout

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Clients
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create new client
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client

### Contact
- `GET /api/contact` - Get all contact submissions
- `POST /api/contact` - Submit contact form

### Newsletter
- `GET /api/newsletter` - Get all subscriptions
- `POST /api/newsletter` - Subscribe to newsletter

## File Structure
```
Flipr/
├── backend/
│   ├── models/
│   │   ├── Project.js
│   │   ├── Client.js
│   │   ├── Contact.js
│   │   └── Newsletter.js
│   ├── routes/
│   │   ├── projects.js
│   │   ├── clients.js
│   │   ├── contact.js
│   │   └── newsletter.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx
│   │   │   ├── admin/
│   │   │   │   └── page.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ClientsSection.tsx
│   │   │   ├── ContactForm.tsx
│   │   │   ├── NewsletterSection.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── admin/
│   │   │       ├── ProjectManagement.tsx
│   │   │       ├── ClientManagement.tsx
│   │   │       ├── ContactManagement.tsx
│   │   │       └── NewsletterManagement.tsx
│   │   └── lib/
│   │       └── api.ts
│   ├── package.json
│   ├── next.config.js
│   └── .env.local
└── README.md
```

## Security Considerations
- Input validation on all forms
- File upload restrictions
- CORS configuration
- Helmet.js for security headers
- Environment variables for sensitive data

## Performance Optimizations
- Image optimization with Sharp
- Responsive design
- Efficient database queries
- Static generation where possible
- Component lazy loading (can be implemented further)

## Future Enhancements
- User authentication for admin panel
- Advanced image editing capabilities
- Email notifications for new submissions
- Analytics dashboard
- Multi-language support
- Advanced search and filtering
- Bulk operations in admin panel
