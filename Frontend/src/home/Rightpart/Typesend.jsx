// Frontend/src/home/Rightpart/Typesend.jsx
import React, { useState, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { FaPaperclip } from "react-icons/fa";
import useSendMessage from "../../hooks/useSendMessage.js";

function Typesend() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const { loading, sendMessages } = useSendMessage();
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      // Allow images only on the client side as a UX/early guard
      if (!selectedFile.type.startsWith("image/")) {
        alert("Please select an image file (jpg, jpeg, png, gif, webp).");
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        setFile(null);
        return;
      }
      setFile(selectedFile);
    } else {
         setFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || (!message && !file)) return;

    await sendMessages(message, file);

    setMessage("");
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative px-4 py-2 bg-gray-800">
      {file && (
        <div className="text-xs text-gray-400 mb-1 truncate">
          Selected: {file.name}
        </div>
      )}
      <div className="flex items-center gap-2">
         <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn btn-sm btn-ghost"
         >
            <FaPaperclip className="text-xl" />
        </button>
        {/* Hidden File Input - REMOVE OR BROADEN accept attribute */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          // Only allow image files in the picker
          accept="image/*"
        />

        <input
          type="text"
          placeholder="Type message or select file" // Update placeholder
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border text-sm rounded-lg block w-full p-2.5 bg-gray-700 border-gray-600 text-white flex-grow"
          disabled={loading}
        />

        <button
          type="submit"
          className="btn btn-sm btn-success"
          disabled={loading || (!message && !file)}
        >
          {loading ? <span className="loading loading-spinner"></span> : <IoSend />}
        </button>
      </div>
    </form>
  );
}

export default Typesend;