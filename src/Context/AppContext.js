//--usecontext()

// Imagine you have a big React app with many components. You want to share some data (like user info or theme) across multiple components without passing props manually through every level.

// That’s where useContext helps. It lets you create global data and access it anywhere in your app.
import React, { createContext, useState, useEffect } from 'react';
//1.creating the context
export const AppContext = createContext();
//2.wrap the appprovider with the provider
export const AppProvider = ({ children }) => {
  // Load user data from localStorage or initialize default structure
  const [userData, setUserData] = useState(() => {
    const stored = localStorage.getItem('userData');
    return stored
      ? JSON.parse(stored)
      : {
          name: '',
          email: '',
          mobile: '',
          address: '',
          phone: '',
          password: '',
          vehicles: [],
          bookings: [],
          invoices: []
        };
  });

  // Track admin login status
  const [isAdmin, setIsAdmin] = useState(false);

  // ✅ Track user login status
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  // Persist user data to localStorage
  useEffect(() => {
    localStorage.setItem('userData', JSON.stringify(userData));
  }, [userData]);

  return (
    <AppContext.Provider
      value={{
        userData,
        setUserData,
        isAdmin,
        setIsAdmin,
        isUserLoggedIn,
        setIsUserLoggedIn
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
