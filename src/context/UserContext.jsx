import React, { createContext, useState, useContext } from "react";
import TokenManager from "../apis/TokenManager";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (user) => setCurrentUser(user);
  const logout = () => {
    TokenManager.clear();
    setCurrentUser(null);
  };

  return (
    <UserContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
