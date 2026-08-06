import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Access codes do not match');
      return;
    }
    setLoading(true);
    try {
      await register(fullName, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Enrollment failed');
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
          <h1 className="font-display text-2xl text-center text-cyan-glow mb-8">OPERATOR ENROLLMENT</h1>

          {error && (
            <div className="bg-threat-critical/10 border border-threat-critical text-threat-critical font-mono text-xs p-3 mb-4">
              ⚠ {error.toUpperCase()}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: 'FULL NAME', value: fullName, set: setFullName, type: 'text' },
              { label: 'EMAIL ADDRESS', value: email, set: setEmail, type: 'email' },
              { label: 'CREATE ACCESS CODE', value: password, set: setPassword, type: 'password' },
              { label: 'CONFIRM ACCESS CODE', value: confirm, set: setConfirm, type: 'password' },
            ].map((field) => (
              <div key={field.label}>
                <label className="font-mono text-xs text-text-secondary block mb-2">{field.label}</label>
                <div className="flex items-center gap-2 terminal-input rounded-sm px-3 py-2">
                  <span className="text-text-terminal">&gt;_</span>
                  <input
                    type={field.type}
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none font-mono text-sm"
                    required
                  />
                </div>
              </div>
            ))}
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-sm mt-2">
              {loading ? 'ENROLLING...' : 'ENROLL OPERATOR'}
            </button>
          </form>

          <p className="text-center mt-6 font-mono text-xs text-text-secondary">
            EXISTING OPERATOR? <Link to="/login" className="text-cyan-glow hover:underline">AUTHENTICATE HERE</Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
