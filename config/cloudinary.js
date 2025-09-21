const cloudinary = require('cloudinary').v2;
require('dotenv').config(); // Load variables from .env file

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Optional debug (but don't log secrets in production!)
console.log('Cloudinary config:', {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY ? 'defined' : 'undefined',
  api_secret: process.env.CLOUDINARY_API_SECRET ? 'defined' : 'undefined',
});

module.exports = cloudinary;
