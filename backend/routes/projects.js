const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// GET all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST a new project
router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    // Process and crop image to 450x350
    const croppedImagePath = 'cropped-' + req.file.filename;
    const croppedImageFullPath = path.join('uploads', croppedImagePath);
    
    await sharp(req.file.path)
      .resize(450, 350, {
        fit: 'cover',
        position: 'center'
      })
      .toFile(path.join('uploads', croppedImagePath));

    const project = new Project({
      name: req.body.name,
      description: req.body.description,
      image: croppedImagePath
    });

    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update a project
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    project.name = req.body.name || project.name;
    project.description = req.body.description || project.description;

    if (req.file) {
      // Process and crop new image
      const croppedImagePath = 'cropped-' + req.file.filename;
      
      await sharp(req.file.path)
        .resize(450, 350, {
          fit: 'cover',
          position: 'center'
        })
        .toFile(path.join('uploads', croppedImagePath));

      project.image = croppedImagePath;
    }

    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await project.remove();
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
