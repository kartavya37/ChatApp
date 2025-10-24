// Backend/controllers/message.controller.js
import { getReceiverSocketId, io } from "../socket/socket.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export const sendMessage = async (req, res) => {
  try {
    // Message text might come from req.body
    const { message } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    // File details come from req.file (thanks to multer)
    const file = req.file;

    // --- VALIDATION: Ensure at least a message or a file is sent ---
    if (!message && !file) {
      return res.status(400).json({ error: "Cannot send an empty message" });
    }
    // ----------------------------------------------------------------

    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        members: [senderId, receiverId],
      });
    }

    // --- Prepare message data ---
    const messageData = {
      senderId,
      receiverId,
      message: message || "", // Include message text if present
    };

    if (file) {
      // Construct the URL to access the file
      // IMPORTANT: Adjust the base URL according to your setup (dev/prod)
      // For local dev, assuming '/uploads' is served statically
      const baseUrl = process.env.BACKEND_BASE_URL || `http://localhost:${process.env.PORT || 4001}`;
      messageData.fileUrl = `${baseUrl}/uploads/${file.filename}`;
      messageData.fileType = file.mimetype;
      messageData.originalName = file.originalname;
    }
    // -------------------------

    const newMessage = new Message(messageData);

    if (newMessage) {
      conversation.messages.push(newMessage._id);
    }

    await Promise.all([conversation.save(), newMessage.save()]);

    // --- Socket.io logic (remains the same) ---
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sendMessage controller: ", error.message);
    // Handle specific multer errors if needed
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