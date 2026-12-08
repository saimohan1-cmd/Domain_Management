import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, setUnauthorizedHandler } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setUser(null);
  }, []);

  // Restore the session on page reload; an invalid/expired token simply logs the user out.
  useEffect(() => {
    setUnauthorizedHandler(logout);
    if (!localStorage.getItem('token')) {
      setLoading(false);
      return;
    }
    api.me()
      .then(setUser)
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false));
  }, [logout]);

  const login = useCallback(async (googleIdToken) => {
    const res = await api.googleLogin(googleIdToken);
    localStorage.setItem('token', res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const value = { user, loading, login, logout, isAdmin: user?.role === 'ADMIN' };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
