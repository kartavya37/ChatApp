// Frontend/src/home/Rightpart/Message.jsx
import React, { useState } from "react";
import fallbackImage from "../../assets/image-not-found.svg";

function Message({ message }) {
  if (!message || !message.senderId) {
    console.error("Message component received invalid message prop:", message);
    return null;
  }

  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = authUser?.user?._id && message.senderId === authUser.user._id;

  const chatName = itsMe ? " chat-end" : "chat-start";
  const chatColor = itsMe ? "bg-blue-500" : "";
  const bubbleAlignment = itsMe ? "items-end" : "items-start";

  const createdAt = message.createdAt ? new Date(message.createdAt) : null;
  const formattedTime = createdAt
    ? createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  // --- Function to render file (handles images and other types) ---
  const getFileUrl = (url) => {
    if (!url) return null;
    // If it's already a Cloudinary URL or an absolute URL, use it as is
    if (url.startsWith('http')) return url;
    // If it's a local path, prefix with backend URL
    return `${import.meta.env.VITE_BACKEND_URL}${url}`;
  };

  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const renderFile = () => {
    if (!message.fileUrl) return null;

    // Image rendering
    if (message.fileType?.startsWith('image/')) {
      const imageUrl = getFileUrl(message.fileUrl);
      
      return (
        <div className="relative group">
          {isLoading && (
            <div className="absolute inset-0 bg-gray-700 animate-pulse rounded-md" />
          )}
          <img
            src={imageError ? fallbackImage : imageUrl}
            alt={message.originalName || 'uploaded image'}
            className={`max-w-xs max-h-60 rounded-md my-1 cursor-pointer object-contain transition-opacity duration-300 ${
              imageError ? 'bg-gray-800 p-2' : ''
            } ${isLoading ? 'opacity-0' : 'opacity-100'}`}
            onError={() => {
              console.log('Image failed to load:', imageUrl);
              setImageError(true);
              setIsLoading(false);
            }}
            onLoad={() => {
              setIsLoading(false);
            }}
            onClick={() => !imageError && window.open(imageUrl, '_blank')}
          />
          {imageError && (
            <div className="text-xs text-gray-400 mt-1">
              Image not available
            </div>
          )}
        </div>
      );
    }

    // Link for other file types (like PDFs)
    const fileUrl = getFileUrl(message.fileUrl);
    return (
      <div className={`flex ${itsMe ? 'justify-end' : 'justify-start'}`}>
        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-300 hover:text-blue-200 underline my-1 flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-md"
        >
          <span className="text-xl">📄</span>
          <span>{message.originalName || 'Download file'}</span>
        </a>
      </div>
    );
  };
  // -----------------------------------------------------------------

  return (
    <div className="p-4">
      <div className={`chat ${chatName}`}>
        <div className={`chat-bubble text-white ${chatColor} break-words flex flex-col ${bubbleAlignment}`}>
          {/* Render file (image or link) */}
          {renderFile()}
          {/* Render text message if it exists */}
          {message.message && <p className={`py-1 ${itsMe ? 'text-right' : 'text-left'}`}>{message.message}</p>}
        </div>
        <div className="chat-footer opacity-50 text-xs flex gap-1 items-center mt-1">
          {formattedTime}
        </div>
      </div>
    </div>
  );
}

export default Message;