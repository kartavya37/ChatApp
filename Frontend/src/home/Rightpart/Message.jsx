import React from "react";

function Message({ message }) {
  // Log message prop when component renders
  // console.log("Rendering Message component with prop:", message);

  // Guard clause: Ensure message and senderId exist
  if (!message || !message.senderId) {
    console.error("Message component received invalid message prop:", message);
    return null; // Don't render if message or senderId is missing
  }

  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  // Added optional chaining for safety, though message.senderId is checked above
  const itsMe = authUser?.user?._id && message.senderId === authUser.user._id;

  const chatName = itsMe ? " chat-end" : "chat-start";
  const chatColor = itsMe ? "bg-blue-500" : ""; // Your color for sent messages
  const bubbleAlignment = itsMe ? "items-end" : "items-start"; // Align content inside bubble

  // Check for createdAt before creating Date
  const createdAt = message.createdAt ? new Date(message.createdAt) : null;
  const formattedTime = createdAt
    ? createdAt.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : ""; // Default if createdAt is missing

  // Function to render file based on type
  const renderFile = () => {
    if (!message.fileUrl) return null;

    // Image rendering
    if (message.fileType?.startsWith('image/')) {
      return (
        <img
          src={message.fileUrl}
          alt={message.originalName || 'uploaded image'}
          className="max-w-xs max-h-60 rounded-md my-1 cursor-pointer object-contain" // Adjusted max-h, added object-contain
          onClick={() => window.open(message.fileUrl, '_blank')} // Open image in new tab on click
        />
      );
    }

    // Basic link for other file types
    return (
      <a
        href={message.fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`text-blue-300 underline my-1 block ${itsMe ? 'text-right' : 'text-left'}`} // Adjust link color and alignment
      >
        📄 {message.originalName || 'Download file'} {/* Added file icon */}
      </a>
    );
  };

  return (
    <div className="p-4">
      <div className={`chat ${chatName}`}>
        {/* Removed chat-image, handled by Message styling if needed */}
        {/* <div className="chat-image avatar">...</div> */}

        {/* Removed chat-header, time is in footer */}
        {/* <div className="chat-header">...</div> */}

        {/* Chat Bubble: Contains file and/or text */}
        <div className={`chat-bubble text-white ${chatColor} break-words flex flex-col ${bubbleAlignment}`}> {/* Use flexbox for alignment */}
          {/* Render file (image or link) */}
          {renderFile()}

          {/* Render text message if it exists */}
          {message.message && <p className={`py-1 ${itsMe ? 'text-right' : 'text-left'}`}>{message.message}</p>}
        </div>

        {/* Chat Footer: Contains the time */}
        <div className="chat-footer opacity-50 text-xs flex gap-1 items-center mt-1">
          {formattedTime}
        </div>
      </div>
    </div>
  );
}

export default Message;