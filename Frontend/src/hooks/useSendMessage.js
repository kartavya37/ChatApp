import { useState } from "react";
import useConversation from "../zustand/useConversation.js";
import api from "../api/axios.js"; // Import our new API module

const useSendMessage = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessage, selectedConversation } = useConversation();

  const sendMessages = async (message) => {
    if (!message) return; // Don't send empty messages
    setLoading(true);
    try {
      // Use the 'api' module
      const res = await api.post(`/message/send/${selectedConversation._id}`, {
        message,
      });
      setMessage([...messages, res.data]);
    } catch (error) {
      console.log("Error in send messages", error);
    } finally {
      setLoading(false);
    }
  };
  return { loading, sendMessages };
};

export default useSendMessage;