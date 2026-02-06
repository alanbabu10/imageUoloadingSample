const express = require('express');
const router = express.Router();
const Image = require('../Model/imageSchema.js');
const fs = require('fs');
const path = require('path');

router.get('/', async (req, res) => {
  const imageDirectory = 'public/uploads/images';

  // const images=await Image.find()

  fs.readdir(imageDirectory, (err, files) => {
    if (err) {
      return res.status(500).json({ error: 'Error reading image directory' });
    }

    // const imageUrls = files.map((file) => path.resolve(imageDirectory, file));
    // console.log('Image URLs:', imageUrls); // Log image URLs
    // res.json({ imageUrls });
    const imageFilenames = files.map((file) => path.basename(file));
    // console.log('Image Filenames:', imageFilenames); // Log image filenames
    res.json({ imageFilenames });
  

  });
});

module.exports = router;
