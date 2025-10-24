// Frontend/src/hooks/useSendMessage.js
import { useState } from "react";
import useConversation from "../zustand/useConversation.js";
import api from "../api/axios.js";
import toast from "react-hot-toast"; // For error feedback

const useSendMessage = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessage, selectedConversation } = useConversation();

  // Modify sendMessages to accept an optional file
  const sendMessages = async (message, file = null) => {
    if (!message && !file) {
      console.log("Attempted to send empty message/file."); // Log if nothing to send
      return;
    }
    if (!selectedConversation) {
      toast.error("No conversation selected");
      return;
    }

    console.log("Sending - Message:", message, "File:", file?.name); // Log what's being sent

    setLoading(true);
    try {
      const formData = new FormData();
      if (message) formData.append("message", message);
      if (file) formData.append("file", file); // Key is 'file'

      console.log("FormData content (cannot log file directly):", { message: formData.get("message"), fileExists: formData.has("file") }); // Log FormData keys

      const res = await api.post(
        `/message/send/${selectedConversation._id}`,
        formData
      );

      console.log("Send response data:", res.data); // Log the response

      if (res.data) {
        setMessage([...messages, res.data]);
      } else {
        throw new Error("Invalid response from server");
      }

    } catch (error) {
      console.error("Error in send messages:", error);
      const errorMsg = error.response?.data?.error || error.message || "Failed to send message";
      toast.error(errorMsg); // Show user-friendly error
    } finally {
      setLoading(false);
    }
  };
  return { loading, sendMessages };
};

export default useSendMessage;