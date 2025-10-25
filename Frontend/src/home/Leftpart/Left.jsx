import React from "react";
import Search from "./Search";
import Users from "./Users";
import Logout from "./Logout";

function Left() {
  return (
    <div className="w-full h-screen flex flex-col bg-background-end text-text-primary border-r border-border-color">
      {/* Search Bar - Fixed height */}
      <div className="flex-shrink-0">
        <Search />
      </div>

      {/* Conversation Header - Fixed height */}
      <div className="flex-shrink-0 border-t border-b border-border-color my-1">
        <h1 className="px-4 py-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">
          Conversations
        </h1>
      </div>

      {/* Users List - Takes all remaining space */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <Users />
      </div>

      {/* Logout Section - Fixed at bottom */}
      <div className="flex-shrink-0 mt-auto">
        <Logout />
      </div>

    </div>
  );
}

export default Left;