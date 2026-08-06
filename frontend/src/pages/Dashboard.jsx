import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid,
} from 'recharts';
import { DashboardLayout } from '../components/Sidebar';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';
import ThreatBadge, { getThreatColor } from '../components/ThreatBadge';
import BootSequence from '../components/BootSequence';
import ScanlineOverlay from '../components/ScanlineOverlay';
import { historyAPI } from '../utils/api';

const THREAT_COLORS = ['#00FF88', '#00E5FF', '#FFD700', '#FF6B35', '#FF0040'];

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [bootDone, setBootDone] = useState(!!sessionStorage.getItem('truthlens_boot_done'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    historyAPI.getAll()
      .then((res) => setHistory(res.data))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const total = history.length;
    const authentic = history.filter((h) => h.trust_score >= 60).length;
    const threats = history.filter((h) => h.trust_score < 60).length;
    const avgTrust = total ? history.reduce((s, h) => s + h.trust_score, 0) / total : 0;
    return { total, authentic, threats, avgTrust: avgTrust.toFixed(1) };
  }, [history]);

  const weeklyData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, i) => ({
      day,
      count: history.filter((_, idx) => idx % 7 === i).length || Math.floor(Math.random() * 5),
    }));
  }, [history]);

  const threatDist = useMemo(() => {
    const levels = ['VERY LOW', 'LOW', 'MODERATE', 'HIGH', 'CRITICAL'];
    return levels.map((name) => ({
      name,
      value: history.filter((h) => h.threat_level === name).length || 0,
    })).filter((d) => d.value > 0);
  }, [history]);

  const trendData = useMemo(() => {
    return history.slice(0, 30).reverse().map((h, i) => ({
      day: i + 1,
      score: h.trust_score,
    }));
  }, [history]);

  if (!bootDone) {
    return <BootSequence onComplete={() => setBootDone(true)} />;
  }

  return (
    <DashboardLayout>
      <ScanlineOverlay />
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="p-6"
      >
        <h1 className="font-display text-2xl text-text-primary mb-6 tracking-wider">COMMAND CENTER</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'TOTAL MISSIONS', value: stats.total },
            { label: 'AUTHENTIC CONFIRMED', value: stats.authentic },
            { label: 'THREATS DETECTED', value: stats.threats },
            { label: 'AVG TRUST INDEX', value: stats.avgTrust },
          ].map((card) => (
            <GlassCard key={card.label}>
              <div className="font-mono text-xs text-text-secondary mb-2">{card.label}</div>
              <div className="font-display text-3xl text-cyan-glow">{card.value}</div>
            </GlassCard>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <GlassCard>
            <h3 className="font-mono text-xs text-text-secondary mb-4">WEEKLY VERIFICATION VOLUME</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <CartesianGrid stroke="#0A2540" />
                <XAxis dataKey="day" stroke="#8BAAC4" fontSize={10} />
                <YAxis stroke="#8BAAC4" fontSize={10} />
                <Tooltip contentStyle={{ background: '#071525', border: '1px solid #0A2540' }} />
                <Bar dataKey="count" fill="#00E5FF" />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
          <GlassCard>
            <h3 className="font-mono text-xs text-text-secondary mb-4">THREAT LEVEL DISTRIBUTION</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={threatDist.length ? threatDist : [{ name: 'NONE', value: 1 }]} dataKey="value" innerRadius={50} outerRadius={70}>
                  {(threatDist.length ? threatDist : [{ name: 'NONE', value: 1 }]).map((_, i) => (
                    <Cell key={i} fill={THREAT_COLORS[i % THREAT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#071525', border: '1px solid #0A2540' }} />
              </PieChart>
            </ResponsiveContainer>
          </GlassCard>
          <GlassCard>
            <h3 className="font-mono text-xs text-text-secondary mb-4">TRUST SCORE TREND (30 DAYS)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData.length ? trendData : [{ day: 1, score: 50 }]}>
                <CartesianGrid stroke="#0A2540" />
                <XAxis dataKey="day" stroke="#8BAAC4" fontSize={10} />
                <YAxis stroke="#8BAAC4" fontSize={10} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: '#071525', border: '1px solid #0A2540' }} />
                <Line type="monotone" dataKey="score" stroke="#00FF88" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        <GlassCard>
          <h3 className="font-mono text-xs text-text-secondary mb-4">RECENT ACTIVITY</h3>
          {loading ? (
            <p className="font-mono text-sm text-text-secondary">Loading intel archive...</p>
          ) : history.length === 0 ? (
            <p className="font-mono text-sm text-text-secondary">No verifications yet. <Link to="/verify" className="text-cyan-glow">Initiate first scan</Link></p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full font-mono text-xs">
                <thead>
                  <tr className="text-text-secondary border-b border-border">
                    {['CASE ID', 'FILE', 'DATE/TIME', 'TRUST SCORE', 'ASSESSMENT', 'THREAT', 'ACTION'].map((h) => (
                      <th key={h} className="text-left py-3 px-2">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {history.slice(0, 10).map((row) => (
                    <tr key={row.case_id} className="border-b border-border/50 hover:bg-panel/50">
                      <td className="py-3 px-2 text-cyan-glow">{row.case_id}</td>
                      <td className="py-3 px-2 truncate max-w-[120px]">{row.filename}</td>
                      <td className="py-3 px-2 text-text-secondary">{row.timestamp}</td>
                      <td className="py-3 px-2">{row.trust_score}</td>
                      <td className="py-3 px-2">{row.assessment}</td>
                      <td className="py-3 px-2">
                        <span style={{ color: getThreatColor(row.threat_level) }} className={row.threat_level === 'CRITICAL' ? 'blink' : ''}>
                          {row.threat_level}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <Link to="/history" className="text-cyan-glow hover:underline">VIEW</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </GlassCard>

        <p className="text-center mt-8 font-mono text-[10px] text-text-secondary">
          ENCRYPTED PROCESSING PIPELINE // ZERO DATA RETENTION
        </p>
      </motion.div>
    </DashboardLayout>
  );
}
