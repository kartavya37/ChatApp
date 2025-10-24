import { useEffect, useState } from "react";
import api from "../api/axios.js"; // Import our new API module
import toast from "react-hot-toast";

function useGetAllUsers() {
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        // Use the 'api' module. No headers or cookies needed!
        const response = await api.get("/user/allusers");
        setAllUsers(response.data);
      } catch (error) {
        console.log("Error in useGetAllUsers: ", error.message);
        toast.error("Could not fetch users");
      } finally {
        setLoading(false);
      }
    };
    getUsers();
  }, []);
  return [allUsers, loading];
}

export default useGetAllUsers;