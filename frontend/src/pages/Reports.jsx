import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../components/Sidebar';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';
import ReportCard from '../components/ReportCard';
import ScanlineOverlay from '../components/ScanlineOverlay';
import { historyAPI } from '../utils/api';

export default function Reports() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    historyAPI.getAll()
      .then((res) => setRecords(res.data.filter((r) => r.report_url)))
      .catch(() => setRecords([]))
      .finally(() => setLoading(false));
  }, []);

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
        <h1 className="font-display text-2xl text-text-primary mb-6 tracking-wider">REPORTS VAULT</h1>

        {loading ? (
          <GlassCard><p className="font-mono text-sm text-text-secondary">Loading reports...</p></GlassCard>
        ) : records.length === 0 ? (
          <GlassCard className="text-center py-16">
            <p className="font-mono text-sm text-text-secondary">
              NO REPORTS GENERATED YET — <Link to="/verify" className="text-cyan-glow">RUN FIRST VERIFICATION</Link>
            </p>
          </GlassCard>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {records.map((record) => (
              <ReportCard key={record.case_id} record={record} />
            ))}
          </div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}
