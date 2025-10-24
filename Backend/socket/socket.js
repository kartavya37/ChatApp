import { Server } from "socket.io";

let io;
const users = {};

export const initializeSocket = (server) => {
  const origins = process.env.ALLOWED_ORIGINS || "";
  const allowedOrigins = origins.split(',');

  io = new Server(server, {
    cors: {
      origin: allowedOrigins, // Pass the array here
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  // used to listen events on server side.
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    // Get userId from the frontend (client will send this)
    const userId = socket.handshake.query.userId;
    if (userId && userId !== "undefined") {
      users[userId] = socket.id;
      console.log("User map:", users);
    }

    // used to send the events to all connected users
    io.emit("getOnlineUsers", Object.keys(users));

    // used to listen client side events emitted by server side
    // Video call events
    socket.on("initiateCall", ({ roomId, receiverId, callerName }) => {
      const receiverSocketId = users[receiverId];
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("incomingCall", {
          roomId,
          callerId: userId,
          callerName
        });
      }
    });

    socket.on("acceptCall", ({ roomId, callerId }) => {
      const callerSocketId = users[callerId];
      if (callerSocketId) {
        io.to(callerSocketId).emit("callAccepted", { roomId });
      }
    });

    socket.on("rejectCall", ({ callerId }) => {
      const callerSocketId = users[callerId];
      if (callerSocketId) {
        io.to(callerSocketId).emit("callRejected");
      }
    });

    socket.on("endCall", ({ receiverId }) => {
      const receiverSocketId = users[receiverId];
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("callEnded");
      }
    });

    socket.on("disconnect", () => {
      console.log("A user disconnected:", socket.id);
      
      const disconnectedUserId = Object.keys(users).find(
        (key) => users[key] === socket.id
      );
      if (disconnectedUserId) {
        delete users[disconnectedUserId];
        console.log("User map after disconnect:", users);
        io.emit("getOnlineUsers", Object.keys(users));
      }
    });
  });
};

export const getReceiverSocketId = (receiverId) => {
  return users[receiverId];
};

// Export io so controllers can use it
export { io };