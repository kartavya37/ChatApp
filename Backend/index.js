import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http"; // Import http

import userRoute from "./routes/user.route.js";
import messageRoute from "./routes/message.route.js";
import connectDB from "./db/connectDB.js";
import { initializeSocket } from "./socket/socket.js";

dotenv.config();

const app = express();
const server = http.createServer(app); // Create HTTP server

// Initialize Socket.IO
initializeSocket(server);

const PORT = process.env.PORT || 4001;

// --- Middleware ---

// FIX: Configured CORS correctly
// This allows your frontend to make requests and receive cookies
// FIX: Read and split the comma-separated list from .env
const origins = process.env.ALLOWED_ORIGINS || "";
const allowedOrigins = origins.split(',');

app.use(
  cors({
    origin: allowedOrigins, // Pass the array here
    credentials: true,
  })
);

app.use(express.json()); // To parse JSON payloads
app.use(cookieParser()); // To parse cookies

// --- Routes ---
app.use("/api/user", userRoute);
app.use("/api/message", messageRoute);

// --- Server & DB Connection ---
server.listen(PORT, () => {
  connectDB(); // Connect to MongoDB
  console.log(`Server is Running on port ${PORT} 🚀`);
});