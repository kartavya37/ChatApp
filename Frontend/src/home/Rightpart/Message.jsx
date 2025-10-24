// Frontend/src/home/Rightpart/Message.jsx
import React from "react";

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
  const renderFile = () => {
    if (!message.fileUrl) return null;

    // Image rendering
    if (message.fileType?.startsWith('image/')) {
      return (
        <img
          src={message.fileUrl}
          alt={message.originalName || 'uploaded image'}
          className="max-w-xs max-h-60 rounded-md my-1 cursor-pointer object-contain"
          onClick={() => window.open(message.fileUrl, '_blank')}
        />
      );
    }

    // Link for other file types (like PDFs)
    return (
      <a
        href={message.fileUrl}
        target="_blank"
        rel="noopener noreferrer" // Good practice for security/performance
        className={`text-blue-300 hover:text-blue-200 underline my-1 block ${itsMe ? 'text-right' : 'text-left'}`}
      >
        📄 {message.originalName || 'Download file'} {/* Added file icon */}
      </a>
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