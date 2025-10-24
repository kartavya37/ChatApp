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

// File filter: allow images only (reject PDFs and other types)
const fileFilter = (req, file, cb) => {
  try {
    // Accept files with MIME type starting with "image/"
    if (file && file.mimetype && file.mimetype.startsWith("image/")) {
      return cb(null, true);
    }
    // Otherwise reject
    return cb(new Error("Only image files are allowed (jpg, jpeg, png, gif, webp)."), false);
  } catch (err) {
    return cb(new Error("Invalid file type"), false);
  }
};


const upload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 10 }, // Example: 10MB limit
  fileFilter: fileFilter // Use the broader filter (or remove fileFilter entirely to allow anything)
});

export default upload;