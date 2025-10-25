import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import useGetAllUsers from "../../hooks/useGetAllUsers";
import useConversation from "../../zustand/useConversation";
import toast from "react-hot-toast";

function Search() {
  const [search, setSearch] = useState("");
  const [allUsers] = useGetAllUsers();
  const { setSelectedConversation } = useConversation();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) return; // Prevent search on empty/whitespace
    const searchTerm = search.toLowerCase().trim();
    const conversation = allUsers.find((user) =>
      user.fullname?.toLowerCase().includes(searchTerm)
    );
    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
    } else {
      toast.error("User not found");
    }
  };

  return (
    // Adjusted padding
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2">
          {/* Improved styling for search input */}
          <label className="input input-bordered flex items-center gap-2 w-full bg-surface border-border-color focus-within:border-primary text-sm">
            <FaSearch className="text-text-secondary" /> {/* Icon inside */}
            <input
              type="text"
              className="grow bg-transparent placeholder-text-secondary outline-none"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
           {/* Optional: explicit search button if preferred over form submit */}
          {/* <button type="submit" className="btn btn-sm btn-primary btn-square">
            <FaSearch />
          </button> */}
        </div>
      </form>
    </div>
  );
}

export default Search;