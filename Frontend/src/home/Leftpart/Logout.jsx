import React, { useState } from "react";
import { BiLogOutCircle } from "react-icons/bi";
import api from "../../api/axios.js"; // Import our new API module
import Cookies from "js-cookie";
import toast from "react-hot-toast";

function Logout() {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      // Use the 'api' module
      const res = await api.post("/user/logout");
      localStorage.removeItem("ChatApp");
      // This cookie removal is technically not needed if it's httpOnly,
      // but it doesn't hurt.
      Cookies.remove("jwt");
      toast.success("Logged out successfully");
      // Reloading is one way to reset state
      window.location.reload();
    } catch (error) {
      console.log("Error in Logout", error);
      toast.error("Error in logging out");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <hr />
      <div className=" h-[10vh] bg-transparent">
        <div>
          <BiLogOutCircle
            className="text-5xl text-white hover:bg-slate-700 duration-300 cursor-pointer rounded-full p-2 ml-2 mt-1"
            onClick={handleLogout}
          />
        </div>
      </div>
    </>
  );
}

export default Logout;
