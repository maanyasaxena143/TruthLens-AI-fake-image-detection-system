import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-void relative flex items-center justify-center p-4">
      <ParticleBackground />
      <ScanlineOverlay />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        <GlassCard>
          <h1 className="font-display text-2xl text-center text-cyan-glow mb-2">IDENTITY VERIFICATION</h1>
          <p className="font-mono text-xs text-center text-threat-high blink mb-8">AUTHENTICATION REQUIRED</p>

          {error && (
            <div className="bg-threat-critical/10 border border-threat-critical text-threat-critical font-mono text-xs p-3 mb-4">
              ⚠ ACCESS DENIED — INVALID CREDENTIALS
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-mono text-xs text-text-secondary block mb-2">OPERATOR EMAIL</label>
              <div className="flex items-center gap-2 terminal-input rounded-sm px-3 py-2">
                <span className="text-text-terminal">&gt;_</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none font-mono text-sm"
                  required
                />
              </div>
            </div>
            <div>
              <label className="font-mono text-xs text-text-secondary block mb-2">ACCESS CODE</label>
              <div className="flex items-center gap-2 terminal-input rounded-sm px-3 py-2">
                <span className="text-text-terminal">&gt;_</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none font-mono text-sm"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-sm relative overflow-hidden"
            >
              {loading ? 'AUTHENTICATING...' : 'AUTHENTICATE →'}
            </button>
          </form>

          <p className="text-center mt-6 font-mono text-xs text-text-secondary">
            NEW OPERATOR? <Link to="/register" className="text-cyan-glow hover:underline">ENROLL HERE</Link>
          </p>
        </GlassCard>
        <p className="text-center mt-6 font-mono text-[10px] text-text-secondary">
          UNAUTHORIZED ACCESS IS AN OFFENSE UNDER IT ACT SECTION 66
        </p>
      </motion.div>
    </div>
  );
}
