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
      console.log("Attempted to send empty message/file.");
      return;
    }
    if (!selectedConversation) {
      toast.error("No conversation selected");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      
      // Always append message, even if empty (backend handles this)
      formData.append("message", message || "");
      
      if (file) {
        // Ensure file is a proper File/Blob object
        if (file instanceof File || file instanceof Blob) {
          formData.append("file", file);
          console.log("Appending file:", {
            name: file.name,
            type: file.type,
            size: file.size
          });
        } else {
          throw new Error("Invalid file object");
        }
      }

      // Set proper headers for FormData
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const res = await api.post(
        `/message/send/${selectedConversation._id}`,
        formData,
        config
      );

      if (res.data) {
        setMessage([...messages, res.data]);
      } else {
        throw new Error("Invalid response from server");
      }

    } catch (error) {
      console.error("Error in send messages:", error);
      // More specific error messages
      let errorMsg = "Failed to send message";
      if (error.response?.status === 413) {
        errorMsg = "File is too large";
      } else if (error.response?.data?.error) {
        errorMsg = error.response.data.error;
      } else if (error.message) {
        errorMsg = error.message;
      }
      toast.error(errorMsg);
      throw error; // Propagate error to component
    } finally {
      setLoading(false);
    }
  };
  return { loading, sendMessages };
};

export default useSendMessage;