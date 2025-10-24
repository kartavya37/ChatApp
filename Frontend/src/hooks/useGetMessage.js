import { useEffect, useState } from "react";
import useConversation from "../zustand/useConversation.js";
import api from "../api/axios.js"; // Import our new API module

const useGetMessage = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessage, selectedConversation } = useConversation();

  useEffect(() => {
    const getMessages = async () => {
      setLoading(true);
      if (selectedConversation && selectedConversation._id) {
        try {
          // Use the 'api' module
          const res = await api.get(`/message/get/${selectedConversation._id}`);
          setMessage(res.data);
        } catch (error) {
          console.log("Error in getting messages", error);
        } finally {
          setLoading(false);
        }
      }
    };
    getMessages();
  }, [selectedConversation, setMessage]);
  return { loading, messages };
};

export default useGetMessage;