const mongoose = require('mongoose');
const Project = require('../models/Project');
const Client = require('../models/Client');
require('dotenv').config();

// Sample data for seeding
const sampleProjects = [
  {
    name: "E-Commerce Platform",
    description: "A modern e-commerce platform built with React and Node.js, featuring real-time inventory management, secure payment processing, and responsive design for optimal shopping experience across all devices.",
    image: "project1.jpg"
  },
  {
    name: "Task Management App",
    description: "Collaborative task management application with real-time updates, team collaboration features, and advanced analytics to boost productivity and streamline workflow management.",
    image: "project2.jpg"
  },
  {
    name: "Social Media Dashboard",
    description: "Comprehensive social media management dashboard that aggregates multiple platforms, provides analytics, and enables scheduled posting for effective social media marketing.",
    image: "project3.jpg"
  }
];

const sampleClients = [
  {
    name: "Sarah Johnson",
    description: "Working with this team was exceptional. They delivered our project on time and exceeded our expectations with their attention to detail and innovative solutions.",
    designation: "CEO",
    image: "client1.jpg"
  },
  {
    name: "Michael Chen",
    description: "Professional, responsive, and highly skilled. They transformed our ideas into a stunning digital product that has significantly improved our business operations.",
    designation: "Web Developer",
    image: "client2.jpg"
  },
  {
    name: "Emily Rodriguez",
    description: "Outstanding service and technical expertise. The team understood our requirements perfectly and delivered a solution that perfectly matches our vision.",
    designation: "Designer",
    image: "client3.jpg"
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Project.deleteMany({});
    await Client.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample projects
    const projects = await Project.insertMany(sampleProjects);
    console.log(`Inserted ${projects.length} projects`);

    // Insert sample clients
    const clients = await Client.insertMany(sampleClients);
    console.log(`Inserted ${clients.length} clients`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
