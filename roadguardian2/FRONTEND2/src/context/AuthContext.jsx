import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

const DEFAULT_OPERATOR = {
  id: 'OP-8492',
  name: 'Rajesh Kumar',
  email: 'operator@nhai.gov.in',
  phone: '+91 98765 43210',
  nh_number: 'NH-44',
  toll_gate: 'Kanyakumari Toll Plaza #04',
  role: 'Chief Incident Controller'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('nhai_operator_session');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_OPERATOR;
      }
    }
    return DEFAULT_OPERATOR;
  });

  const [token, setToken] = useState(() => localStorage.getItem('nhai_operator_token') || 'demo_token_default');

  useEffect(() => {
    if (user) {
      localStorage.setItem('nhai_operator_session', JSON.stringify(user));
    } else {
      localStorage.removeItem('nhai_operator_session');
    }
  }, [user]);

  const login = async (credentials) => {
    const res = await authService.login(credentials);
    setUser(res.user);
    setToken(res.access_token);
    localStorage.setItem('nhai_operator_token', res.access_token);
    return res;
  };

  const register = async (userData) => {
    const res = await authService.register(userData);
    setUser(res.user);
    setToken(res.access_token);
    localStorage.setItem('nhai_operator_token', res.access_token);
    return res;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('nhai_operator_session');
    localStorage.removeItem('nhai_operator_token');
  };

  const updateStation = (nh_number, toll_gate) => {
    if (user) {
      setUser((prev) => ({
        ...prev,
        nh_number: nh_number || prev.nh_number,
        toll_gate: toll_gate || prev.toll_gate
      }));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateStation }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
