// Backend/middleware/multer.config.js
import multer from 'multer';
import path from 'path';

// Use memory storage
const storage = multer.memoryStorage();

// --- REMOVE OR COMMENT OUT THE IMAGE-ONLY FILTER ---
/*
const imageFileFilter = (req, file, cb) => {
  // Allowed image MIME types
  const allowedTypes = /jpeg|jpg|png|gif/;
  const mimetype = allowedTypes.test(file.mimetype);
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  if (mimetype && extname) {
    return cb(null, true); // Accept the file
  }
  // Reject the file
  cb(
    'Error: Image uploads only support the following filetypes - ' +
      allowedTypes,
    false
  );
};
*/
// ---------------------------------------------------

// File filter: allow images only with better error handling
const fileFilter = (req, file, cb) => {
  try {
    const allowedTypes = /jpeg|jpg|png|gif|webp/i;
    
    // Check both mimetype and file extension
    const isValidMime = file.mimetype.startsWith("image/");
    const isValidExt = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    
    if (isValidMime && isValidExt) {
      return cb(null, true);
    }
    
    // Provide more specific error message
    return cb(new Error(`File type not allowed. Accepted formats: ${allowedTypes.source}`), false);
  } catch (err) {
    console.error('Multer file filter error:', err);
    return cb(new Error("Error processing file"), false);
  }
};


const upload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 10 }, // Example: 10MB limit
  fileFilter: fileFilter // Use the broader filter (or remove fileFilter entirely to allow anything)
});

export default upload;