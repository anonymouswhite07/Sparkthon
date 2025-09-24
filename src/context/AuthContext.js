import React, { createContext, useContext, useState, useEffect } from 'react';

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
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // API base URL - adjust based on your backend
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  // Demo accounts for testing
  const demoAccounts = {
    'admin@demo.com': { password: 'admin123', role: 'admin', name: 'Admin User' },
    'teacher@demo.com': { password: 'teacher123', role: 'teacher', name: 'Teacher User' }
  };

  useEffect(() => {
    // Check if user is already logged in
    if (token) {
      validateToken();
    } else {
      // Check for demo user
      const demoUser = localStorage.getItem('demoUser');
      if (demoUser) {
        try {
          setUser(JSON.parse(demoUser));
        } catch (error) {
          localStorage.removeItem('demoUser');
        }
      }
      setLoading(false);
    }
  }, [token]);

  const validateToken = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData.user);
      } else {
        // Token is invalid
        logout();
      }
    } catch (error) {
      console.error('Token validation error:', error);
      // If API is not available, check for demo user
      const demoUser = localStorage.getItem('demoUser');
      if (demoUser) {
        try {
          setUser(JSON.parse(demoUser));
        } catch (error) {
          logout();
        }
      } else {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      
      // Check for demo accounts first
      const demoAccount = demoAccounts[email];
      if (demoAccount && demoAccount.password === password) {
        const mockUser = {
          id: Date.now(),
          email: email,
          name: demoAccount.name,
          role: demoAccount.role
        };
        
        setUser(mockUser);
        localStorage.setItem('demoUser', JSON.stringify(mockUser));
        return { success: true, user: mockUser };
      }

      // For real accounts, use the API
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Login successful
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('token', data.token);
        // Remove any demo user data
        localStorage.removeItem('demoUser');
        return { success: true, user: data.user };
      } else {
        // Login failed
        return { success: false, message: data.message || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Network error. Try demo accounts for testing.' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        // Registration successful
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('token', data.token);
        // Remove any demo user data
        localStorage.removeItem('demoUser');
        return { success: true, user: data.user };
      } else {
        // Registration failed
        return { success: false, message: data.message || 'Registration failed' };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'Network error. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('demoUser');
  };

  const updateProfile = async (profileData) => {
    try {
      // Check if it's a demo user
      if (localStorage.getItem('demoUser')) {
        const updatedUser = { ...user, ...profileData };
        setUser(updatedUser);
        localStorage.setItem('demoUser', JSON.stringify(updatedUser));
        return { success: true, user: updatedUser };
      }

      const response = await fetch(`${API_BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        return { success: false, message: data.message || 'Profile update failed' };
      }
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      // Demo users can't change passwords
      if (localStorage.getItem('demoUser')) {
        return { success: false, message: 'Demo users cannot change passwords' };
      }

      const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        return { success: true, message: 'Password changed successfully' };
      } else {
        return { success: false, message: data.message || 'Password change failed' };
      }
    } catch (error) {
      console.error('Password change error:', error);
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  // Helper function to make authenticated API requests
  const authenticatedRequest = async (url, options = {}) => {
    // Demo users can't make authenticated API requests
    if (localStorage.getItem('demoUser')) {
      throw new Error('Demo users cannot access API endpoints');
    }

    const defaultOptions = {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        ...defaultOptions,
      });

      if (response.status === 401) {
        // Token expired or invalid
        logout();
        throw new Error('Session expired. Please log in again.');
      }

      return response;
    } catch (error) {
      throw error;
    }
  };

  // Helper function to check if current user is a demo user
  const isDemoUser = () => {
    return localStorage.getItem('demoUser') !== null;
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    authenticatedRequest,
    isDemoUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};