# Full Stack Application - Landing Page & Admin Panel

A full-stack application featuring a landing page with project showcases, client testimonials, contact form, and newsletter subscription, along with an admin panel for content management.

## Features

### Landing Page
- **Our Projects Section**: Display projects with images, names, and descriptions
- **Happy Clients Section**: Show client testimonials with images and details
- **Contact Form**: Submit contact information
- **Newsletter Subscription**: Email subscription functionality

### Admin Panel
- **Project Management**: Add/edit projects with images
- **Client Management**: Add/edit client information
- **Contact Form Details**: View all contact submissions
- **Newsletter Management**: View subscribed email addresses

### Additional Features
- Image cropping functionality for uploads
- Responsive design
- Modern UI/UX

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Multer (for file uploads)
- Sharp (for image processing)

### Frontend
- React/Next.js
- Tailwind CSS
- Axios (for API calls)

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB database (MongoDB Atlas recommended)

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```
4. Set up environment variables
5. Start the development servers

## Environment Variables

Create a `.env` file in the backend directory:

```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
```

## API Endpoints

### Projects
- GET /api/projects - Get all projects
- POST /api/projects - Create new project
- PUT /api/projects/:id - Update project
- DELETE /api/projects/:id - Delete project

### Clients
- GET /api/clients - Get all clients
- POST /api/clients - Create new client
- PUT /api/clients/:id - Update client
- DELETE /api/clients/:id - Delete client

### Contact
- GET /api/contact - Get all contact submissions
- POST /api/contact - Submit contact form

### Newsletter
- GET /api/newsletter - Get all subscribed emails
- POST /api/newsletter - Subscribe email

## Deployment

The application is deployed on [Platform] and can be accessed at [URL].

## License

MIT License
