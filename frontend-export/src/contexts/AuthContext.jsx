
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '@/services/authService';
import { toast } from '@/components/ui/use-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.error("Session check failed", err);
        localStorage.removeItem('authToken');
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { user: userData } = await authService.login(email, password);
      setUser(userData);
      toast({ title: "Success", description: "Logged in successfully" });
      return userData;
    } catch (err) {
      setError(err.message);
      toast({ title: "Error", description: err.message, variant: "destructive" });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { user: userData } = await authService.register(name, email, password);
      setUser(userData);
      toast({ title: "Welcome!", description: "Account created successfully" });
      return userData;
    } catch (err) {
      setError(err.message);
      toast({ title: "Error", description: err.message, variant: "destructive" });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    toast({ title: "Logged out", description: "See you soon!" });
  };

  const updateProfile = async (data) => {
    try {
      const updatedUser = await authService.updateProfile(user.id, data);
      setUser(updatedUser);
      toast({ title: "Success", description: "Profile updated" });
    } catch (err) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
      throw err;
    }
  };

  const updateTokens = (amount) => {
    // Mock local token update for immediate UI feedback
    if (user) {
        const newTokens = { ...user.tokens };
        if (amount > 0) newTokens.purchased += amount;
        else newTokens.free = Math.max(0, newTokens.free + amount);
        
        const updatedUser = { ...user, tokens: newTokens };
        setUser(updatedUser);
        // Persist to local mock
        authService.updateProfile(user.id, { tokens: newTokens });
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user,
      loading,
      error,
      login, 
      register, 
      logout,
      updateProfile,
      updateTokens,
      authService 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
