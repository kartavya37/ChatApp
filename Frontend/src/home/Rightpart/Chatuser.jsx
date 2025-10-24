import React, { useState } from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { useAuth } from "../../context/AuthProvider.jsx";
import { CiMenuFries } from "react-icons/ci";
import profile from "../../../public/user.jpg";
import VideoCall from "../../components/VideoCall.jsx";
import { useEffect } from "react";

function Chatuser() {
  const { selectedConversation } = useConversation();
  const { socket, onlineUsers, activeCall, setActiveCall } = useSocketContext();
  const [authUser] = useAuth();
  const [showVideoCall, setShowVideoCall] = useState(false);
  
  // Create a consistent room ID by sorting user IDs
  const participants = [authUser?.user?._id, selectedConversation?._id].sort();
  const roomID = participants.join('_'); // This ensures same room ID for both users
  
  const userName = authUser?.user?.fullname || "User";
  const userID = authUser?.user?._id;

  // Log room creation details
  useEffect(() => {
    if (showVideoCall) {
      console.log('Video call setup:', {
        roomID,
        userID,
        userName,
        selectedUser: selectedConversation?.fullname
      });
    }
  }, [showVideoCall, roomID, userID, userName, selectedConversation]);

  const initiateCall = () => {
    if (!selectedConversation || !socket) return;
    
    // Use the consistent roomID we created above
    socket.emit("initiateCall", {
      roomId: roomID, // Use the consistent roomID
      receiverId: selectedConversation._id,
      callerName: userName
    });
    setActiveCall({ roomId: roomID });
    setShowVideoCall(true);
  };

  const getOnlineUsersStatus = (userId) => {
    return onlineUsers.includes(userId) ? "Online" : "Offline";
  };

  return (
    <div className="relative flex items-center h-[8%] justify-center gap-4 bg-slate-800 hover:bg-slate-700 duration-300 rounded-md">
      <label
        htmlFor="my-drawer-2"
        className="btn btn-ghost drawer-button lg:hidden absolute left-5"
      >
        <CiMenuFries className="text-white text-xl" />
      </label>
      <div className="flex space-x-3 items-center justify-center h-[8vh] bg-gray-800 hover:bg-gray-700 duration-300">
        <div className="avatar online">
          <div className="w-16 rounded-full">
            <img src={profile} />
          </div>
        </div>
        <div>
          <h1 className="text-xl">{selectedConversation.fullname}</h1>
          <span className="text-sm">
            {getOnlineUsersStatus(selectedConversation._id)}
          </span>
        </div>
      </div>
      <button
        className="btn btn-primary flex items-center gap-2"
        onClick={initiateCall}
        disabled={!selectedConversation || !onlineUsers.includes(selectedConversation._id)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M4 4h10a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
          <path d="m18.375 7.472 4.333-3.472A.5.5 0 0 1 23 4.5v7a.5.5 0 0 1-.792.404l-4.333-3.472A.5.5 0 0 1 18.375 7.472z"/>
        </svg>
        {onlineUsers.includes(selectedConversation?._id) ? 'Video Call' : 'User Offline'}
      </button>
      {(showVideoCall || activeCall) && selectedConversation && (
        <VideoCall 
          roomID={roomID} 
          userName={userName}
          userID={userID}
          onClose={() => {
            setShowVideoCall(false);
            setActiveCall(null);
            socket?.emit("endCall", { receiverId: selectedConversation._id });
          }}
        />
      )}
    </div>
  );
}

export default Chatuser;
