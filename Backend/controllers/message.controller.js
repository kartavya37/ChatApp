// This is our message handling center. It processes all chat-related actions like
// sending messages, uploading images, and managing conversations. Think of it as
// the post office that sorts, processes, and delivers all our chat messages.
import cloudinary from '../config/cloudinary.config.js';
import { getReceiverSocketId, io } from "../socket/socket.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

// Helper function to upload buffer to Cloudinary with improved error handling
const uploadToCloudinary = async (file) => {
    try {
        if (!file || !file.buffer) {
            throw new Error('No file provided');
        }

        // Convert buffer to base64
        const b64 = Buffer.from(file.buffer).toString('base64');
        const dataURI = `data:${file.mimetype};base64,${b64}`;
        
        // Upload to Cloudinary
        const result = await cloudinary.uploader.upload(dataURI, {
            folder: 'chatapp_uploads',
            resource_type: 'auto',
            allowed_formats: ['jpg', 'png', 'gif', 'jpeg', 'webp'],
        });

        if (!result || !result.secure_url) {
            throw new Error('Upload failed: No URL returned');
        }

        return result;
    } catch (error) {
        console.error('Cloudinary Upload Error:', error);
        throw error;
    }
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
       // Log file details for debugging
       console.log('Processing file upload:', {
         filename: file.originalname,
         mimetype: file.mimetype,
         size: file.size
       });

       // Validate file type
       if (!file.mimetype.startsWith('image/')) {
         throw new Error('Only image files are allowed');
       }

       // Validate file size (5MB limit)
       const MAX_SIZE = 5 * 1024 * 1024; // 5MB
       if (file.size > MAX_SIZE) {
         throw new Error('File size must be less than 5MB');
       }

       const uploadResult = await uploadToCloudinary(file);
       console.log('Cloudinary upload result:', uploadResult);

       messageData.fileUrl = uploadResult.secure_url;
       messageData.fileType = file.mimetype;
       messageData.originalName = file.originalname;

       console.log('File uploaded successfully:', {
         url: uploadResult.secure_url,
         type: file.mimetype,
         name: file.originalname
       });
     } catch (uploadError) {
       console.error('File Upload Error:', uploadError);
       return res.status(500).json({
         error: "Failed to upload file",
         details: uploadError.message
       });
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