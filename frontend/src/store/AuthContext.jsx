import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchCurrent() {
    try {
      const res = await api.get('/auth/current');
      setUser(res.data.user || null);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchCurrent(); }, []);

  const logout = async () => {
    try { await api.post('/auth/logout'); setUser(null); }
    catch(e){ setUser(null); }
  };

  return <AuthContext.Provider value={{ user, setUser, loading, fetchCurrent, logout }}>{children}</AuthContext.Provider>;
}
