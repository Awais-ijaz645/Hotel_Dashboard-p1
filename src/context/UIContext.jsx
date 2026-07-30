import React, { createContext, useContext, useState } from 'react';

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <UIContext.Provider value={{ sidebarOpen, toggleSidebar, mobileMenuOpen, toggleMobileMenu }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);