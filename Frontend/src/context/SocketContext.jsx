import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import io from "socket.io-client";

const socketContext = createContext();

// it is a hook.
export const useSocketContext = () => {
  return useContext(socketContext);
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [incomingCall, setIncomingCall] = useState(null);
  const [activeCall, setActiveCall] = useState(null);
  const [authUser] = useAuth();

  // Get the backend URL from environment variables
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    if (authUser) {
      // FIX: Use the modular URL from .env
      const socket = io(BACKEND_URL, {
        query: {
          userId: authUser.user._id,
        },
        withCredentials: true, // Important for some server setups
      });

      setSocket(socket);

      // Online users
      socket.on("getOnlineUsers", (users) => {
        setOnlineUsers(users);
      });

      // Incoming call
      socket.on("incomingCall", ({ roomId, callerId, callerName }) => {
        setIncomingCall({ roomId, callerId, callerName });
      });

      // Call accepted
      socket.on("callAccepted", ({ roomId }) => {
        setActiveCall({ roomId });
      });

      // Call ended
      socket.on("callEnded", () => {
        setIncomingCall(null);
        setActiveCall(null);
      });

      return () => {
        socket.off("incomingCall");
        socket.off("callAccepted");
        socket.off("callEnded");
        socket.close();
      };
    } else {
      if (socket) {
        socket.close();
        setSocket(null);
      }
    }
    // Add BACKEND_URL to dependency array
  }, [authUser, BACKEND_URL]);

  return (
    <socketContext.Provider value={{ 
      socket, 
      onlineUsers, 
      incomingCall,
      setIncomingCall,
      activeCall,
      setActiveCall 
    }}>
      {children}
      {/* Incoming Call Alert */}
      {incomingCall && !activeCall && (
        <div className="fixed bottom-4 right-4 bg-gray-800 p-4 rounded-lg shadow-lg z-50 text-white">
          <p className="mb-2">Incoming call from {incomingCall.callerName}</p>
          <div className="flex gap-2">
            <button
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
              onClick={() => {
                socket.emit("acceptCall", { 
                  roomId: incomingCall.roomId,
                  callerId: incomingCall.callerId 
                });
                setActiveCall({ roomId: incomingCall.roomId });
                setIncomingCall(null);
              }}
            >
              Accept
            </button>
            <button
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
              onClick={() => {
                socket.emit("rejectCall", { 
                  callerId: incomingCall.callerId 
                });
                setIncomingCall(null);
              }}
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </socketContext.Provider>
  );
};