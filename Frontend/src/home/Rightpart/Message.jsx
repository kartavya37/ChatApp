import React, { useState } from "react";
// import fallbackImage from "../../assets/image-not-found.svg"; // Ensure this path is correct

function Message({ message }) {
  // Basic validation
  if (!message || !message.senderId) {
    console.error("Invalid message prop:", message);
    return null;
  }

  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = authUser?.user?._id === message.senderId;

  // Simplified class assignments
  const chatAlignment = itsMe ? "chat-end" : "chat-start";
  const bubbleColor = itsMe ? "bg-primary text-primary-content" : "bg-surface text-text-primary"; // Use theme colors

  // Time formatting
  const createdAt = message.createdAt ? new Date(message.createdAt) : null;
  const formattedTime = createdAt?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) || "";

  // Image state
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Get file URL helper
  const getFileUrl = (url) => {
    if (!url) return null;
    return url.startsWith('http') ? url : `${import.meta.env.VITE_BACKEND_URL}${url}`; // Assuming backend serves local files if needed
  };

  const renderFile = () => {
    const fileUrl = getFileUrl(message.fileUrl);
    if (!fileUrl) return null;

    if (message.fileType?.startsWith('image/')) {
      return (
        <div className="relative group max-w-xs my-1 cursor-pointer" onClick={() => !imageError && window.open(fileUrl, '_blank')}>
          {isLoading && !imageError && (
            // Simple overlay or skeleton for loading images
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-md">
              <span className="loading loading-spinner loading-sm"></span>
            </div>
          )}
           {imageError && (
             <div className="p-4 bg-error/20 text-error-content rounded-md text-xs flex flex-col items-center justify-center aspect-square max-h-40">
                <span>⚠️</span>
                <span>Image unavailable</span>
             </div>
           )}
          {!imageError && (
            <img
              src={fileUrl}
              alt={message.originalName || 'Uploaded content'}
              className={`block max-h-60 w-auto rounded-md object-contain transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
              onLoad={() => setIsLoading(false)}
              onError={() => { setIsLoading(false); setImageError(true); }}
            />
          )}
        </div>
      );
    } else if (message.originalName) { // Link for non-image files
      return (
        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`my-1 inline-flex items-center gap-2 rounded-md p-2 text-sm transition-colors ${itsMe ? 'bg-primary/80 hover:bg-primary' : 'bg-surface hover:bg-surface/80'}`}
        >
          📄 <span className="underline truncate max-w-[150px]">{message.originalName}</span>
        </a>
      );
    }
    return null; // Fallback if no file type matches
  };

  return (
    // Keep padding, apply alignment
    <div className={`chat ${chatAlignment} py-1`}>
      <div className={`chat-bubble ${bubbleColor} max-w-xs md:max-w-md lg:max-w-lg break-words shadow-sm`}>
        {/* Render file first if it exists */}
        {renderFile()}
        {/* Render text message if it exists */}
        {message.message && <p className="py-1 px-1">{message.message}</p>}
      </div>
      <div className="chat-footer opacity-60 text-xs mt-1">
        {formattedTime}
      </div>
    </div>
  );
}

export default Message;