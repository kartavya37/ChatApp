// This is our authentication manager. It remembers if we're logged in or not,
// and shares that information with the rest of the app. Think of it as the bouncer
// who checks if you're allowed in and gives you a wristband (token) to prove it.
import React, { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // FIX: We can't read the httpOnly cookie. We must rely on localStorage.
  const initialUserState = localStorage.getItem("ChatApp");

  // parse the user data and storing in state.
  const [authUser, setAuthUser] = useState(
    initialUserState ? JSON.parse(initialUserState) : null // Use null instead of undefined
  );
  return (
    <AuthContext.Provider value={[authUser, setAuthUser]}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);