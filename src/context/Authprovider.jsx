import React, { createContext, useState, useContext } from 'react';

// Create context
export const Authcontext = createContext();

// Provider component
export default function Authprovider({ children }) {
  const initialAuthUser = localStorage.getItem('users');
  const [authuser, setAuthuser] = useState(
    initialAuthUser ? JSON.parse(initialAuthUser) : undefined
  );

  return (
    <Authcontext.Provider value={[authuser, setAuthuser]}>
      {children}
    </Authcontext.Provider>
  );
}

// Custom hook for easy access
export const useAuth = () => useContext(Authcontext);
