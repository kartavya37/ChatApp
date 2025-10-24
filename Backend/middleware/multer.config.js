// Backend/middleware/multer.config.js
import multer from 'multer';
import path from 'path';

// Use memory storage instead of disk storage
const storage = multer.memoryStorage();

// Optional: File filter remains the same if you want to restrict types
const fileFilter = (req, file, cb) => {
  // Example: Allow images and PDFs
  const allowedTypes = /jpeg|jpg|png|gif|pdf/;
  const mimetype = allowedTypes.test(file.mimetype);
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(
    'Error: File upload only supports allowed filetypes', // Generic error
    false
  );
};


const upload = multer({
  storage: storage, // Use memory storage
  limits: { fileSize: 1024 * 1024 * 10 }, // Optional: Limit file size (e.g., 10MB)
  // fileFilter: fileFilter // Optional: Uncomment to filter for specific types
});

export default upload;