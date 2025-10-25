// This is our image storage setup. It connects us to Cloudinary, which is like
// a digital photo album in the cloud where we store all the images shared in chats.
// It's our image warehouse that gives us links we can use to show the images.
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config(); 

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true, // HTTPS URLs
});

export default cloudinary;