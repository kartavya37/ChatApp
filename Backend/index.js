// Backend/index.js
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import path from 'path'; // Import path
import { fileURLToPath } from 'url'; // Import fileURLToPath

import userRoute from "./routes/user.route.js";
import messageRoute from "./routes/message.route.js";
import connectDB from "./db/connectDB.js";
import { initializeSocket } from "./socket/socket.js";

dotenv.config();

// --- Resolve __dirname for ES modules ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// ------------------------------------

const app = express();
const server = http.createServer(app);

initializeSocket(server);

const PORT = process.env.PORT || 4001;

const origins = process.env.ALLOWED_ORIGINS || "";
const allowedOrigins = origins.split(',');

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// --- Serve Static Files ---
// Make files in public/uploads accessible via URL (e.g., http://localhost:4001/uploads/filename.jpg)
/*app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));*/
// -------------------------

// --- Routes ---
app.use("/api/user", userRoute);
app.use("/api/message", messageRoute);

// --- Server & DB Connection ---
server.listen(PORT, () => {
  connectDB();
  console.log(`Server is Running on port ${PORT} 🚀`);
});