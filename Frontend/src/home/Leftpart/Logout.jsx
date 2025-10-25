import React, { useState } from "react";
import { BiLogOutCircle } from "react-icons/bi";
import api from "../../api/axios.js";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthProvider";
import { FaSpinner } from "react-icons/fa";

const getInitials = (name = "") => {
    // ... (same initials function)
    const names = name.split(' ');
    if (names.length === 1 && names[0].length > 0) return names[0][0].toUpperCase();
    if (names.length > 1) return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    return '?';
};

function Logout() {
  const [loading, setLoading] = useState(false);
  const [authUser] = useAuth();

  const handleLogout = async () => {
    // ... (same handleLogout function)
    setLoading(true);
    try {
      await api.post("/user/logout");
      localStorage.removeItem("ChatApp");
      Cookies.remove("jwt");
      toast.success("Logged out successfully");
      window.location.reload();
    } catch (error) {
      console.error("Error in Logout", error);
      toast.error("Logout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Removed mt-auto. Added slightly more padding.
    <div className="p-4 border-t border-border-color flex items-center justify-between bg-surface/30 backdrop-blur-sm shadow-lg">
      {/* User Info */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="avatar placeholder">
          <div className="w-10 h-10 rounded-full bg-blue-800/50 text-blue-100 flex items-center justify-center ring-2 ring-blue-700/50 shadow-inner">
            <span className="text-sm font-semibold">{getInitials(authUser?.user?.fullname)}</span>
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-blue-100 truncate">
            {authUser?.user?.fullname || "User"}
          </p>
          <p className="text-xs text-blue-300/80 truncate">
            {authUser?.user?.email}
          </p>
        </div>
      </div>

      {/* Logout Button */}
      <button
        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all duration-200 disabled:opacity-50 disabled:hover:bg-transparent"
        onClick={handleLogout}
        disabled={loading}
        title="Logout"
      >
        {loading ? (
          <FaSpinner className="animate-spin text-xl" />
        ) : (
          <BiLogOutCircle className="text-xl" />
        )}
      </button>
    </div>
  );
}

export default Logout;