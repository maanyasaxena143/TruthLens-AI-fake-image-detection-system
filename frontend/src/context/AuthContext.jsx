import { createContext, useContext, useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { authAPI } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('truthlens_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('truthlens_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token && !user) {
      authAPI.me()
        .then((res) => {
          setUser(res.data.user);
          localStorage.setItem('truthlens_user', JSON.stringify(res.data.user));
        })
        .catch(() => logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { token: jwt, user: userData } = res.data;
    localStorage.setItem('truthlens_token', jwt);
    localStorage.setItem('truthlens_user', JSON.stringify(userData));
    setToken(jwt);
    setUser(userData);
    return userData;
  };

  const register = async (fullName, email, password) => {
    const res = await authAPI.register({ full_name: fullName, email, password });
    const { token: jwt, user: userData } = res.data;
    localStorage.setItem('truthlens_token', jwt);
    localStorage.setItem('truthlens_user', JSON.stringify(userData));
    setToken(jwt);
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('truthlens_token');
    localStorage.removeItem('truthlens_user');
    sessionStorage.removeItem('truthlens_boot_done');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-void flex items-center justify-center font-mono text-text-terminal">
        Establishing secure session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
