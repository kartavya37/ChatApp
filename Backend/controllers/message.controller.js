// Backend/controllers/message.controller.js
import cloudinary from '../config/cloudinary.config.js'; // Import configured Cloudinary instance
import { getReceiverSocketId, io } from "../socket/socket.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import multer from 'multer'; // Import multer to check for errors

// Helper function to upload buffer to Cloudinary
const uploadToCloudinary = (fileBuffer, options = {}) => {
     return new Promise((resolve, reject) => {
         // Determine resource type based on MIME type (simple example)
         let resource_type = 'auto'; // Let Cloudinary detect
         if (fileBuffer.mimetype?.startsWith('image/')) {
             resource_type = 'image';
         } else if (fileBuffer.mimetype?.startsWith('video/')) {
             resource_type = 'video';
         } // Add more types if needed

         cloudinary.uploader.upload_stream(
             { ...options, resource_type }, // Include resource_type
             (error, result) => {
                 if (error) {
                     return reject(error);
                 }
                 resolve(result);
             }
         ).end(fileBuffer.buffer); // Pass the buffer from memoryStorage
     });
};


export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;
    const file = req.file; // File comes from multer memoryStorage

    if (!message && !file) {
      return res.status(400).json({ error: "Cannot send an empty message" });
    }

    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        members: [senderId, receiverId],
      });
    }

    const messageData = {
      senderId,
      receiverId,
      message: message || "",
    };

    // --- Upload file to Cloudinary if it exists ---
    if (file) {
      try {
        const uploadResult = await uploadToCloudinary(file, {
             folder: 'chatapp_uploads', // Optional: Store in a specific folder
             // You can add transformations here if needed (e.g., resizing images)
         });
        console.log("Cloudinary Upload Result:", uploadResult); // Log result for debugging
        messageData.fileUrl = uploadResult.secure_url; // Use the secure URL from Cloudinary
        messageData.fileType = file.mimetype; // Store the original MIME type
        messageData.originalName = file.originalname;
      } catch (uploadError) {
        console.error("Cloudinary Upload Error:", uploadError);
        return res.status(500).json({ error: "Failed to upload file to cloud" });
      }
    }
    // ---------------------------------------------

    const newMessage = new Message(messageData);

    if (newMessage) {
      conversation.messages.push(newMessage._id);
    }

    await Promise.all([conversation.save(), newMessage.save()]);

    // Socket.io logic (remains the same)
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sendMessage controller: ", error);
     // Handle specific multer errors (like file size limit)
    if (error instanceof multer.MulterError) {
         return res.status(400).json({ error: error.message });
    } else if (error) {
        // Handle file filter errors or other errors
        return res.status(400).json({ error: error.message || "File upload error" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
};

// getMessage controller remains the same
export const getMessage = async (req, res) => {
  // ... (Keep the existing getMessage code) ...
  try {
         const { id: chatUser } = req.params;
         const senderId = req.user._id; // current logged in user

         let conversation = await Conversation.findOne({
         members: { $all: [senderId, chatUser] },
         }).populate("messages"); // .populate() gets the actual message objects, not just IDs

         if (!conversation) {
         return res.status(200).json([]);
         }

         const messages = conversation.messages;
         res.status(200).json(messages);
     } catch (error) {
         console.log("Error in getMessage controller: ", error.message);
         res.status(500).json({ error: "Internal server error" });
     }
};