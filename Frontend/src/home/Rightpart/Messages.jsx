import React, { useEffect, useRef } from "react";
import Message from "./Message";
import useGetMessage from "../../hooks/useGetMessage.js";
import Loading from "../../components/Loading.jsx"; // Consider renaming or styling this
import useGetSocketMessage from "../../hooks/useGetSocketMessage.js";

// Enhanced Loading Skeleton specific to messages
const MessageSkeleton = () => (
    <div className="p-4 flex flex-col gap-4 animate-pulse-subtle">
        <div className="flex gap-3 items-start">
            <div className="skeleton h-10 w-10 rounded-full shrink-0"></div>
            <div className="flex flex-col gap-2">
                <div className="skeleton h-4 w-40 rounded"></div>
                <div className="skeleton h-4 w-24 rounded"></div>
            </div>
        </div>
        <div className="flex gap-3 items-start justify-end">
             <div className="flex flex-col gap-2 items-end">
                <div className="skeleton h-4 w-40 rounded"></div>
             </div>
            <div className="skeleton h-10 w-10 rounded-full shrink-0"></div>
        </div>
         <div className="flex gap-3 items-start">
            <div className="skeleton h-10 w-10 rounded-full shrink-0"></div>
            <div className="flex flex-col gap-2">
                <div className="skeleton h-4 w-32 rounded"></div>
            </div>
        </div>
    </div>
);


function Messages() {
  const { loading, messages } = useGetMessage();
  useGetSocketMessage(); // Listening for incoming messages
  const messagesEndRef = useRef(null); // Ref to scroll to the bottom

  // --- Updated useEffect ---
  useEffect(() => {
    // Use setTimeout to allow the DOM to update after messages load/change
    const timer = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100); // 100ms delay, adjust if needed (0 might work too)

    // Cleanup function to clear the timeout if messages change again quickly
    return () => clearTimeout(timer);

  }, [messages]); // Keep dependency on messages array
  // --- End Updated useEffect ---


  return (
    <div className="px-4 py-2 overflow-y-auto h-full"> {/* Ensure h-full for proper scrolling */}
      {loading && <MessageSkeleton />}

      {!loading && messages.length > 0 &&
        messages.map((message) => (
          <div key={message._id} className="message-appear"> {/* Apply animation */}
            <Message message={message} />
          </div>
        ))}

      {!loading && messages.length === 0 && (
        <div className="flex justify-center items-center h-full">
          <p className="text-center text-text-secondary">
            No messages yet. Say Hi! 👋
          </p>
        </div>
      )}
      {/* Empty div at the end to target for scrolling */}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default Messages;