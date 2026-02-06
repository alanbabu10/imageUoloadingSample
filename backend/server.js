const express =require('express')
const app=express()
const cors = require("cors");
const path= require('path');
const connectDB = require('./config/db');
const fileuploadRoute = require('./Route/fileUpload')
const imageFetchRoute =require('./Route/fileFetch')

connectDB()


const corsOptions = {
  origin: 'http://localhost:3000',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
};

app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: false }));

app.use(express.json());


// Create uploads directory if it doesn't exist
const uploadsPath = path.join(__dirname, 'public', 'uploads', 'images');
const fs = require('fs');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
  console.log('Created uploads directory:', uploadsPath);
}

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));
console.log('Static files being served from:', path.join(__dirname, 'public', 'uploads'));

// Setup routes
app.use("/api/uploadimage", fileuploadRoute);
app.use("/api/getImages", imageFetchRoute);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Something went wrong!' });
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log('Upload directory:', uploadsPath);
});