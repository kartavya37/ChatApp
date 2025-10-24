import express from "express";
// FIX: Updated path to 'controllers'
import { getMessage, sendMessage } from "../controllers/message.controller.js";
import secureRoute from "../middleware/secureRoute.js";

const router = express.Router();
router.post("/send/:id", secureRoute, sendMessage);
router.get("/get/:id", secureRoute, getMessage);

export default router;