// src/context/AuthContext.js
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (role, credentials) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      
      let demoUser;
      switch (role) {
        case 'student':
          demoUser = {
            id: '1',
            name: 'Himanshu Singh',
            email: credentials.email,
            role: role,
            avatar: null
          };
          break;
        case 'teacher':
          demoUser = {
            id: '2',
            name: 'Dr. V.S. Dixit',
            email: credentials.email,
            role: role,
            avatar: null
          };
          break;
        case 'main_admin':
          demoUser = {
            id: '3',
            name: 'Mr. Rajesh Kumar',
            email: credentials.email,
            role: role,
            avatar: null,
            department: 'Administration'
          };
          break;
        case 'library_admin':
          demoUser = {
            id: '4',
            name: 'Mrs. Anjali Verma',
            email: credentials.email,
            role: role,
            avatar: null,
            department: 'Library'
          };
          break;
        default:
          demoUser = {
            id: '1',
            name: 'User',
            email: credentials.email,
            role: role,
            avatar: null
          };
      }
      
      setUser(demoUser);
      setUserRole(role);
      return { success: true, user: demoUser };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setUserRole(null);
  };

  const value = {
    user,
    userRole,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
