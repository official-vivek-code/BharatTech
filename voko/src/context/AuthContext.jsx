import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Stub Firebase Mock Authentication
    const checkUser = setTimeout(() => {
      // Auto-login logic would go here if a session exists
      setLoading(false);
    }, 1000);

    return () => clearTimeout(checkUser);
  }, []);

  const login = (email, password) => {
    // Mock login
    setUser({ email, name: 'Voko User', uid: '12345' });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
