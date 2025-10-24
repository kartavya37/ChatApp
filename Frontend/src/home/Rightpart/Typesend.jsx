// Frontend/src/home/Rightpart/Typesend.jsx
 import React, { useState, useRef } from "react";
 import { IoSend } from "react-icons/io5";
 import { FaPaperclip } from "react-icons/fa"; // Import paperclip icon
 import useSendMessage from "../../hooks/useSendMessage.js";

 function Typesend() {
   const [message, setMessage] = useState("");
   const [file, setFile] = useState(null); // State for the selected file
   const { loading, sendMessages } = useSendMessage();
   const fileInputRef = useRef(null); // Ref for file input

   const handleFileChange = (e) => {
     if (e.target.files && e.target.files[0]) {
       setFile(e.target.files[0]);
       // Optional: Clear message input when file is selected
       // setMessage("");
     }
   };

   const handleSubmit = async (e) => {
     e.preventDefault();
     // Prevent sending if loading or if there's neither message nor file
     if (loading || (!message && !file)) return;

     await sendMessages(message, file); // Pass both message and file

     // Reset state after sending
     setMessage("");
     setFile(null);
     if (fileInputRef.current) {
       fileInputRef.current.value = ""; // Clear the file input
     }
   };

   return (
     // Add padding-right to make space for the send button
     <form onSubmit={handleSubmit} className="relative px-4 py-2 bg-gray-800">
       {/* Display selected file name (optional) */}
       {file && (
         <div className="text-xs text-gray-400 mb-1 truncate">
           Selected: {file.name}
         </div>
       )}
       <div className="flex items-center gap-2">
          {/* File Input Trigger Button */}
          <button
             type="button" // Important: type="button" to prevent form submission
             onClick={() => fileInputRef.current?.click()} // Trigger file input click
             className="btn btn-sm btn-ghost" // Style as needed
          >
             <FaPaperclip className="text-xl" />
         </button>
         {/* Hidden File Input */}
         <input
             type="file"
             ref={fileInputRef}
             onChange={handleFileChange}
             className="hidden" // Keep it hidden
             accept="image/*, application/pdf, .doc, .docx, .txt" // Specify acceptable file types (optional)
         />

         {/* Message Input */}
         <input
           type="text"
           placeholder="Type here or select a file"
           value={message}
           onChange={(e) => setMessage(e.target.value)}
           className="border text-sm rounded-lg block w-full p-2.5 bg-gray-700 border-gray-600 text-white flex-grow" // Use flex-grow
           disabled={loading} // Disable input while sending
         />

         {/* Send Button */}
         <button
           type="submit"
           className="btn btn-sm btn-success" // Style as needed
           disabled={loading || (!message && !file)} // Disable if loading or empty
         >
           {loading ? <span className="loading loading-spinner"></span> : <IoSend />}
         </button>
       </div>
     </form>
   );
 }

 export default Typesend;