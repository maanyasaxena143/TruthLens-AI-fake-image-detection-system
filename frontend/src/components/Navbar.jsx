import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ showStatus = true }) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="border-b border-border bg-terminal/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="font-display text-xl font-bold text-cyan-glow tracking-widest">
          TRUTHLENS
        </Link>
        <div className="flex items-center gap-6">
          {showStatus && (
            <span className="hidden md:inline font-mono text-xs text-text-terminal">
              <span className="blink">●</span> FORENSIC ENGINE ONLINE
            </span>
          )}
          {isAuthenticated ? (
            <>
              <span className="font-mono text-xs text-text-secondary hidden sm:inline">
                {user?.full_name}
              </span>
              <button type="button" onClick={handleLogout} className="btn-ghost px-4 py-2 text-xs">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-ghost px-4 py-2 text-xs inline-block">
              Access Portal
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
