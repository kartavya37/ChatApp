import express from "express";
import { generateToken } from "../controllers/video.controller.js";
const router = express.Router();

router.post("/token", generateToken);

export default router;