import React, { useEffect } from "react";
import Chatuser from "./Chatuser";
import Messages from "./Messages";
import Typesend from "./Typesend";
import useConversation from "../../zustand/useConversation.js";
import { useAuth } from "../../context/AuthProvider.jsx";
import { CiMenuFries } from "react-icons/ci";


function Right() {
  const { selectedConversation, setSelectedConversation } = useConversation();

  useEffect(() => {
    return () => setSelectedConversation(null);
  }, [setSelectedConversation]);

  return (
    <div className="w-full  h-screen flex flex-col bg-gradient-to-br from-background-start to-background-end text-text-primary">
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          <Chatuser />
          <div className="flex-1 overflow-y-auto bg-background-end/50 relative"> {/* Added relative for positioning if needed */}
            {/* Ensure key is present */}
            <Messages key={selectedConversation._id} />
          </div>
          <Typesend />
        </>
      )}
    </div>
  );
}
export default Right;

// NoChatSelected Component remains largely the same, maybe adjust text/styling
const NoChatSelected = () => {
  const [authUser] = useAuth();
  return (
    <div className="flex flex-col h-full items-center justify-center text-center p-4 relative">
       {/* Hamburger menu for mobile */}
       <label
         htmlFor="my-drawer-2"
         className="btn btn-ghost drawer-button lg:hidden absolute top-4 left-4"
       >
         <CiMenuFries className="text-text-primary text-xl" />
       </label>
       <div className="animate-fade-in">
          <h1 className="text-xl md:text-2xl text-text-secondary">
            Welcome,{" "}
            <span className="font-semibold text-text-primary">
              {authUser?.user?.fullname || "User"}!
            </span>
          </h1>
          <p className="mt-2 text-text-secondary">
            Select a conversation to start chatting. 💬
          </p>
       </div>
    </div>
  );
};