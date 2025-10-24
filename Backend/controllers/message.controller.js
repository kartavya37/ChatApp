// Backend/controllers/message.controller.js
import cloudinary from '../config/cloudinary.config.js';
import { getReceiverSocketId, io } from "../socket/socket.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import multer from 'multer';

// Helper function to upload buffer to Cloudinary
const uploadToCloudinary = (fileBuffer, options = {}) => {
    return new Promise((resolve, reject) => {
        // --- Use 'auto' resource_type again ---
        cloudinary.uploader.upload_stream(
            { ...options, resource_type: 'auto' }, // Use 'auto'
            (error, result) => {
                if (error) {
                    console.error("Cloudinary Stream Upload Error:", error);
                    return reject(error);
                }
                resolve(result);
            }
        ).end(fileBuffer.buffer);
        // ------------------------------------
    });
};

 export const sendMessage = async (req, res) => {
 try {
   const { message } = req.body;
   const { id: receiverId } = req.params;
   const senderId = req.user._id;
   const file = req.file;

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

   if (file) {
     try {
       console.log(`Uploading file: ${file.originalname}, MIME type: ${file.mimetype}`);
       const uploadResult = await uploadToCloudinary(file, {
            folder: 'chatapp_uploads',
            public_id: file.originalname.substring(0, file.originalname.lastIndexOf('.')) || file.originalname,
            overwrite: true
        });
       console.log("Cloudinary Upload Result:", uploadResult);
       messageData.fileUrl = uploadResult.secure_url;
       messageData.fileType = file.mimetype;
       messageData.originalName = file.originalname;
     } catch (uploadError) {
       console.error("Cloudinary Upload Failed:", uploadError);
       // Adjust error message if needed
       return res.status(500).json({ error: "Failed to upload file to cloud" });
     }
   }

   const newMessage = new Message(messageData);

   if (newMessage) {
     conversation.messages.push(newMessage._id);
   }

   await Promise.all([conversation.save(), newMessage.save()]);

   const receiverSocketId = getReceiverSocketId(receiverId);
   if (receiverSocketId) {
     io.to(receiverSocketId).emit("newMessage", newMessage);
   }

   res.status(201).json(newMessage);

 } catch (error) {
   console.log("Error in sendMessage controller: ", error);
    // Handle specific multer errors (like file size limit or filter rejection)
   if (error instanceof multer.MulterError) {
        return res.status(400).json({ error: error.message });
   } else if (error && (error.message.includes("File type not supported") || error.message.includes("Image uploads only support"))) {
        // Catch the specific filter errors
        return res.status(400).json({ error: error.message });
   }
   res.status(500).json({ error: "Internal server error" });
 }
};

// getMessage controller - Full code
export const getMessage = async (req, res) => {
 try {
       const { id: chatUser } = req.params;
       const senderId = req.user._id; // current logged in user

       let conversation = await Conversation.findOne({
       members: { $all: [senderId, chatUser] },
       }).populate("messages"); // .populate() gets the actual message objects, not just IDs

       if (!conversation) {
         // If no conversation exists, return an empty array
         return res.status(200).json([]);
       }

       // If conversation exists, return its messages
       const messages = conversation.messages;
       res.status(200).json(messages);

   } catch (error) {
       console.log("Error in getMessage controller: ", error.message);
       res.status(500).json({ error: "Internal server error" });
   }
};