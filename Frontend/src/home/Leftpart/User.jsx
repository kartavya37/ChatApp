import React from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";

// Simple avatar generator (Ensure this is consistent, maybe move to a utils file)
const getInitials = (name = "") => {
    const names = name.split(' ');
    if (names.length === 1 && names[0].length > 0) return names[0][0].toUpperCase();
    if (names.length > 1) return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    return '?';
};

function User({ user }) {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const isSelected = selectedConversation?._id === user._id;
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(user._id);

  // Use primary color with opacity for selected state, subtle hover for others
  const bgColor = isSelected ? "bg-primary/20" : "hover:bg-surface/50";

  return (
    <div
      className={`transition-colors duration-150 ease-in-out cursor-pointer ${bgColor}`}
      onClick={() => setSelectedConversation(user)}
    >
      <div className="flex items-center space-x-3 px-4 py-3"> {/* Slightly reduced space */}
        {/* Avatar Section */}
        <div className={`avatar ${isOnline ? "online" : "offline"} placeholder relative`}> {/* Added placeholder class */}
          {/* Initials Avatar */}
          <div className="w-11 h-11 rounded-full bg-surface text-text-primary flex items-center justify-center ring-1 ring-border-color">
             <span className="text-lg font-semibold">{getInitials(user.fullname)}</span>
          </div>
           {/* Online/Offline Indicator Dot - slightly adjusted position/size maybe */}
           <span
            //  className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ${isSelected ? 'ring-primary/20' : 'ring-background-end'} ${isOnline ? 'bg-secondary' : 'bg-gray-500/70'}`}
            //  title={isOnline ? 'Online' : 'Offline'}
            ></span>
        </div>

        {/* User Name and Email */}
        <div className="flex-1 min-w-0"> {/* Ensure truncation works */}
          <h1 className={`font-semibold text-sm truncate ${isSelected ? 'text-primary' : 'text-text-primary'}`}>
              {user.fullname}
          </h1>
          {/* <span className="text-xs text-text-secondary truncate">
              {user.email}
          </span> */}
        </div>
      </div>
    </div>
  );
}

export default User;