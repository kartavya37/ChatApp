// Backend/routes/message.route.js
import express from "express";
import { getMessage, sendMessage } from "../controllers/message.controller.js";
import secureRoute from "../middleware/secureRoute.js";
import upload from "../middleware/multer.config.js"; // Import multer config

const router = express.Router();

// Use upload.single('file') middleware here. 'file' must match the FormData key.
router.post("/send/:id", secureRoute, upload.single('file'), sendMessage); // Add middleware
router.get("/get/:id", secureRoute, getMessage);

export default router;