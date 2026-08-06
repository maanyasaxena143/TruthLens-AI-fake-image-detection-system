import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../components/Sidebar';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';
import ScanlineOverlay from '../components/ScanlineOverlay';
import { useAuth } from '../context/AuthContext';
import { historyAPI } from '../utils/api';

export default function Profile() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    historyAPI.getAll().then((res) => setHistory(res.data)).catch(() => {});
  }, []);

  const stats = useMemo(() => ({
    total: history.length,
    authentic: history.filter((h) => h.trust_score >= 60).length,
    threats: history.filter((h) => h.trust_score < 60).length,
    avgTrust: history.length ? (history.reduce((s, h) => s + h.trust_score, 0) / history.length).toFixed(1) : '0.0',
  }), [history]);

  return (
    <DashboardLayout>
      <ScanlineOverlay />
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="p-6 max-w-3xl"
      >
        <h1 className="font-display text-2xl text-text-primary mb-6 tracking-wider">OPERATOR PROFILE</h1>

        <GlassCard className="mb-6">
          <div className="font-mono text-xs text-text-secondary mb-4">CLASSIFICATION: RESTRICTED</div>
          <div className="space-y-3 font-mono text-sm">
            <div><span className="text-text-secondary">FULL NAME:</span> {user?.full_name}</div>
            <div><span className="text-text-secondary">EMAIL:</span> {user?.email}</div>
            <div><span className="text-text-secondary">OPERATOR ID:</span> TL-OP-{user?.id?.toString().padStart(5, '0')}</div>
            <div><span className="text-text-secondary">ENROLLED:</span> {user?.created_at || 'N/A'}</div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'TOTAL SCANS', value: stats.total },
            { label: 'AUTHENTIC', value: stats.authentic },
            { label: 'THREATS', value: stats.threats },
            { label: 'AVG TRUST', value: stats.avgTrust },
          ].map((s) => (
            <GlassCard key={s.label}>
              <div className="font-mono text-[10px] text-text-secondary">{s.label}</div>
              <div className="font-display text-2xl text-cyan-glow">{s.value}</div>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
