
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    
    const dbURI = 'mongodb://127.0.0.1:27017/multersample';

    await mongoose.connect(dbURI);

    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1); // Exit with failure
  }
};

module.exports = connectDB;
