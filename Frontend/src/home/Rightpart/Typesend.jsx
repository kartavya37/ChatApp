import React, { useState, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { FaPaperclip, FaSpinner, FaTimes } from "react-icons/fa"; // Added Times icon
import useSendMessage from "../../hooks/useSendMessage.js";
import toast from "react-hot-toast";

function Typesend() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const { loading, sendMessages } = useSendMessage();
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Verify it's an image
      if (!selectedFile.type.startsWith('image/')) {
        toast.error("Please select an image file.");
        resetFileInput();
        return;
      }
      // Check file size (5MB limit for images)
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error("Image is too large (max 5MB).");
        resetFileInput();
        return;
      }
      // Create preview URL and store file info
      const previewUrl = URL.createObjectURL(selectedFile);
      setFile({
        file: selectedFile,
        preview: previewUrl,
        name: selectedFile.name,
        type: selectedFile.type
      });
    } else {
      resetFileInput();
    }
  };

  const resetFileInput = () => {
    if (file?.preview) {
      URL.revokeObjectURL(file.preview); // Clean up preview URL
    }
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset file input visually
    }
    setShowImageUpload(false); // Hide image upload UI
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || (!message.trim() && !file)) return;

    try {
      // Pass the actual file object, not the file state object
      await sendMessages(message.trim(), file?.file);
      setMessage("");
      resetFileInput();
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
      console.error("Submit error:", error);
    }
  };

  return (
    // Styling for the input area
    <form onSubmit={handleSubmit} className="mb-2 px-4 py-3 bg-surface border-t border-border-color">
      {/* Image preview */}
      {file && (
        <div className="mb-2 flex items-center gap-2 bg-background-end p-2 rounded">
          <div className="relative group">
            <img
              src={file.preview}
              alt="Preview"
              className="h-20 w-20 object-cover rounded"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <button
                type="button"
                onClick={resetFileInput}
                className="text-white hover:text-red-400 transition-colors duration-200"
                aria-label="Remove image"
                disabled={loading}
              >
                <FaTimes className="text-xl" />
              </button>
            </div>
          </div>
          <span className="text-sm text-text-secondary truncate flex-1">
            {file.file.name}
          </span>
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* Toggle Image Upload Button */}
        <button
          type="button"
          onClick={() => setShowImageUpload(!showImageUpload)}
          className={`btn ${showImageUpload ? 'btn-primary' : 'btn-ghost'} btn-square text-text-secondary hover:text-text-primary hover:bg-white/10`}
          aria-label="Toggle image upload"
          disabled={loading}
        >
          <FaPaperclip className={`text-xl ${showImageUpload ? 'rotate-45' : ''} transition-transform duration-200`} />
        </button>
        
        {/* Image Upload Button - Only shown when toggled */}
        {showImageUpload && (
          <>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn btn-ghost btn-square text-blue-400 hover:text-blue-300 hover:bg-blue-400/10"
              aria-label="Upload image"
              disabled={loading}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            {/* Hidden File Input - Now only accepts images */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
          </>
        )}

        {/* Message Input */}
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input input-bordered w-full bg-background-end border-border-color focus:border-primary text-sm flex-grow" // Use theme colors, grow
          disabled={loading}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) { // Send on Enter, allow Shift+Enter for newline
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />

        {/* Send Button */}
        <button
          type="submit"
          className="btn btn-primary btn-square" // Use theme color, square shape
          disabled={loading || (!message.trim() && !file)}
          aria-label="Send message"
        >
          {loading ? <FaSpinner className="animate-spin" /> : <IoSend />}
        </button>
      </div>
    </form>
  );
}

export default Typesend;