const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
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

// GET all clients
router.get('/', async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST a new client
router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    // Process and crop image to 450x350
    const croppedImagePath = 'cropped-' + req.file.filename;
    
    await sharp(req.file.path)
      .resize(450, 350, {
        fit: 'cover',
        position: 'center'
      })
      .toFile(path.join('uploads', croppedImagePath));

    const client = new Client({
      name: req.body.name,
      description: req.body.description,
      designation: req.body.designation,
      image: croppedImagePath
    });

    const newClient = await client.save();
    res.status(201).json(newClient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update a client
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    client.name = req.body.name || client.name;
    client.description = req.body.description || client.description;
    client.designation = req.body.designation || client.designation;

    if (req.file) {
      // Process and crop new image
      const croppedImagePath = 'cropped-' + req.file.filename;
      
      await sharp(req.file.path)
        .resize(450, 350, {
          fit: 'cover',
          position: 'center'
        })
        .toFile(path.join('uploads', croppedImagePath));

      client.image = croppedImagePath;
    }

    const updatedClient = await client.save();
    res.json(updatedClient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a client
router.delete('/:id', async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    await client.remove();
    res.json({ message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
