import React, { useState, useEffect } from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { useAuth } from "../../context/AuthProvider.jsx";
import { CiMenuFries } from "react-icons/ci";
import { FaVideo, FaVideoSlash } from "react-icons/fa"; // Video icons
import VideoCall from "../../components/VideoCall.jsx";
// import profile from "/user.jpg"; // Use generated initials or actual profile pics later

// Simple avatar generator (reuse from User.jsx or create a utility)
const getInitials = (name = "") => {
    const names = name.split(' ');
    if (names.length === 1 && names[0].length > 0) return names[0][0].toUpperCase();
    if (names.length > 1) return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    return '?';
};


function Chatuser() {
  const { selectedConversation } = useConversation();
  const { socket, onlineUsers, activeCall, setActiveCall } = useSocketContext();
  const [authUser] = useAuth();
  const [showVideoCall, setShowVideoCall] = useState(false);

  // Defensive check for selectedConversation
  if (!selectedConversation) return null; // Or return a loading/placeholder state

  // Ensure participants array always has valid IDs or handles nulls gracefully
  const participants = [authUser?.user?._id, selectedConversation?._id].filter(Boolean).sort();
  const roomID = participants.length === 2 ? participants.join('_') : `group_${selectedConversation?._id}`; // Handle potential undefined IDs

  const userName = authUser?.user?.fullname || "User";
  const userID = authUser?.user?._id;
  const isUserOnline = onlineUsers.includes(selectedConversation._id);

  useEffect(() => {
    if (showVideoCall) {
      console.log('Video call setup:', { roomID, userID, userName, selectedUser: selectedConversation?.fullname });
    }
  }, [showVideoCall, roomID, userID, userName, selectedConversation]);

   const initiateCall = () => {
    if (!selectedConversation || !socket || !isUserOnline) return; // Ensure user is online

    socket.emit("initiateCall", {
      roomId: roomID,
      receiverId: selectedConversation._id,
      callerName: userName
    });
    setActiveCall({ roomId: roomID });
    setShowVideoCall(true);
  };

  const handleCloseVideoCall = () => {
    setShowVideoCall(false);
    setActiveCall(null);
    if (socket && selectedConversation?._id) {
       socket.emit("endCall", { receiverId: selectedConversation._id });
    }
   };

  return (
    // Header styling
    <div className="flex items-center justify-between h-16 px-4 bg-surface shadow-md border-b border-border-color">
      {/* Hamburger menu for mobile */}
      <label
        htmlFor="my-drawer-2"
        className="btn btn-ghost btn-square drawer-button lg:hidden"
      >
        <CiMenuFries className="text-text-primary text-xl" />
      </label>

      {/* User Info */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className={`avatar ${isUserOnline ? "online" : "offline"} placeholder relative`}>
          <div className="w-11 h-11 rounded-full bg-surface text-text-primary flex items-center justify-center ring-1 ring-border-color">
            <span className="text-lg font-semibold">{getInitials(selectedConversation.fullname)}</span>
          </div>
        </div>
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-text-primary truncate">
            {selectedConversation.fullname}
          </h1>
          <span className="text-xs text-text-secondary">
            {isUserOnline ? "Online" : "Offline"}
          </span>
        </div>
      </div>

       {/* Video Call Button */}
      <button
        className={`btn btn-ghost btn-square ${isUserOnline ? 'text-secondary hover:bg-secondary/10' : 'text-text-secondary cursor-not-allowed'}`}
        onClick={initiateCall}
        disabled={!isUserOnline || !!activeCall} // Disable if offline or call active
        title={isUserOnline ? "Start Video Call" : "User is offline"}
      >
        {isUserOnline ? <FaVideo className="w-5 h-5" /> : <FaVideoSlash className="w-5 h-5" />}
      </button>

      {/* Video Call Modal */}
      {(showVideoCall || activeCall?.roomId === roomID) && selectedConversation && userID && (
        <VideoCall
          roomID={roomID}
          userName={userName}
          userID={userID}
          onClose={handleCloseVideoCall} // Use the handler
        />
      )}
    </div>
  );
}

export default Chatuser;