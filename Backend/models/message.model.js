// Backend/models/message.model.js
 import mongoose from "mongoose";

 const messageSchema = new mongoose.Schema(
   {
     senderId: {
       type: mongoose.Schema.Types.ObjectId,
       ref: "User",
       required: true,
     },
     receiverId: {
       type: mongoose.Schema.Types.ObjectId,
       ref: "User",
       required: true,
     },
     message: {
       type: String,
       // Make message optional if sending only a file
       // required: true,
     },
     // --- NEW FIELDS ---
     fileUrl: {
       type: String, // URL or path to the file
       default: "",
     },
     fileType: {
       type: String, // e.g., 'image/png', 'application/pdf'
       default: "",
     },
     originalName: {
       type: String, // Original name of the uploaded file
       default: "",
     }
     // --- END NEW FIELDS ---
   },
   { timestamps: true }
 );

 const Message = mongoose.model("message", messageSchema);

 export default Message;