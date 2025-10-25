import React from "react";
import Left from "./home/Leftpart/Left";
import Right from "./home/Rightpart/Right";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useAuth } from "./context/AuthProvider";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";

function App() {
  const [authUser] = useAuth();
  console.log(authUser);

  return (
    <>
      {/* Container with background gradient defined in index.css */}
      <div className="min-h-screen text-text-primary">
        <Routes>
          <Route
            path="/"
            element={
              authUser ? (
                <div className="drawer lg:drawer-open">
                  <input
                    id="my-drawer-2"
                    type="checkbox"
                    className="drawer-toggle"
                  />
                  <div className="drawer-content flex flex-col items-center justify-center bg-gradient-to-br from-background-start to-background-end">
                    {/* Right panel takes remaining space */}
                    <Right  />
                  </div>
                  <div className="drawer-side">
                    <label
                      htmlFor="my-drawer-2"
                      aria-label="close sidebar"
                      className="drawer-overlay"
                    ></label>
                    {/* Left panel styling */}
                    <ul className="menu w-80 h-screen bg-background-end text-base-content border-r border-border-color">
                      <Left />
                    </ul>
                  </div>
                </div>
              ) : (
                <Navigate to={"/login"} />
              )
            }
          />
          <Route
            path="/login"
            element={authUser ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/signup"
            element={authUser ? <Navigate to="/" /> : <Signup />}
          />
        </Routes>
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
             // Consistent styling for toasts
            style: {
              background: '#374151', // Surface color
              color: '#f3f4f6',      // Text primary color
            },
          }}
        />
      </div>
    </>
  );
}

export default App;