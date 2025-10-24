import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext"; // Updated path
import useConversation from "../zustand/useConversation.js";
import sound from "../assets/notification.mp3";

const useGetSocketMessage = () => {
  const { socket } = useSocketContext();
  const { messages, setMessage } = useConversation();

  useEffect(() => {
    // FIX: Add a guard to ensure socket exists
    if (socket) {
      socket.on("newMessage", (newMessage) => {
        const notification = new Audio(sound);
        notification.play();
        setMessage([...messages, newMessage]);
      });

      // Cleanup function to prevent memory leaks
      return () => {
        socket.off("newMessage");
      };
    }
  }, [socket, messages, setMessage]);
};
export default useGetSocketMessage;