const express = require('express');
const router = express.Router();
const uploadImage = require('../config/multerConfig.js');
const Image = require('../Model/imageSchema.js');

router.post('/', uploadImage, async (req, res) => {
  try {
    if (!req.file) {
      console.log('No file received in request');
      return res.status(400).json({
        success: false,
        error: 'No file uploaded!',
      });
    }

    console.log('File received:', {
      filename: req.file.filename,
      path: req.file.path,
      size: req.file.size,
      mimetype: req.file.mimetype,
      oringinalname: req.file.originalname
    });

    // Save file information to the database
    const image = new Image({ 
      filename: req.file.filename,
      path: req.file.path,
      mimetype: req.file.mimetype,
      size: req.file.size
    });

    await image.save();
    console.log('Image saved to database:', image);

    return res.status(200).json({
      success: true,
      message: 'Image uploaded successfully!',
      file: {
        filename: req.file.filename,
        path: req.file.path
      }
    });
  } catch (error) {
    console.error('Error in file upload:', error);
    return res.status(500).json({
      success: false,
      error: 'Error uploading image: ' + error.message
    });
  }
});

module.exports = router;
