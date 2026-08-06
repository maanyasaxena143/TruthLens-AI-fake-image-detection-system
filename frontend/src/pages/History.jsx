import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../components/Sidebar';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';
import ScanlineOverlay from '../components/ScanlineOverlay';
import { getThreatColor } from '../components/ThreatBadge';
import { historyAPI, reportsAPI } from '../utils/api';

const PAGE_SIZE = 10;

export default function History() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [threatFilter, setThreatFilter] = useState('');
  const [assessmentFilter, setAssessmentFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortField, setSortField] = useState('timestamp');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);

  const load = () => {
    setLoading(true);
    historyAPI.getAll()
      .then((res) => setRecords(res.data))
      .catch(() => setRecords([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    let data = [...records];
    if (search) data = data.filter((r) => r.filename.toLowerCase().includes(search.toLowerCase()) || r.case_id.toLowerCase().includes(search.toLowerCase()));
    if (threatFilter) data = data.filter((r) => r.threat_level === threatFilter);
    if (assessmentFilter) data = data.filter((r) => r.assessment.includes(assessmentFilter));
    if (dateFrom) data = data.filter((r) => r.timestamp >= dateFrom);
    if (dateTo) data = data.filter((r) => r.timestamp <= dateTo + 'T23:59:59Z');

    data.sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return data;
  }, [records, search, threatFilter, assessmentFilter, dateFrom, dateTo, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('desc'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    await historyAPI.delete(id);
    load();
  };

  const handleDownload = async (caseId) => {
    const res = await reportsAPI.download(caseId);
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = `TruthLens_Report_${caseId}.pdf`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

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
        <h1 className="font-display text-2xl text-text-primary mb-6 tracking-wider">INTELLIGENCE ARCHIVE</h1>

        <GlassCard className="mb-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="font-mono text-[10px] text-text-secondary">DATE FROM</label>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="terminal-input w-full px-3 py-2 rounded-sm mt-1 text-sm" />
            </div>
            <div>
              <label className="font-mono text-[10px] text-text-secondary">DATE TO</label>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="terminal-input w-full px-3 py-2 rounded-sm mt-1 text-sm" />
            </div>
            <div>
              <label className="font-mono text-[10px] text-text-secondary">THREAT LEVEL</label>
              <select value={threatFilter} onChange={(e) => setThreatFilter(e.target.value)} className="terminal-input w-full px-3 py-2 rounded-sm mt-1 text-sm">
                <option value="">ALL</option>
                {['VERY LOW', 'LOW', 'MODERATE', 'HIGH', 'CRITICAL'].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="font-mono text-[10px] text-text-secondary">SEARCH</label>
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filename or case ID" className="terminal-input w-full px-3 py-2 rounded-sm mt-1 text-sm" />
            </div>
          </div>
          <div className="mt-4">
            <select value={assessmentFilter} onChange={(e) => setAssessmentFilter(e.target.value)} className="terminal-input px-3 py-2 rounded-sm text-sm">
              <option value="">ALL ASSESSMENTS</option>
              <option value="AUTHENTIC">AUTHENTIC</option>
              <option value="SYNTHETIC">SYNTHETIC</option>
              <option value="AI GENERATED">AI GENERATED</option>
            </select>
          </div>
        </GlassCard>

        <GlassCard>
          {loading ? (
            <p className="font-mono text-sm text-text-secondary">Loading archive...</p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full font-mono text-xs">
                  <thead>
                    <tr className="text-text-secondary border-b border-border">
                      {[
                        { key: 'case_id', label: 'CASE ID' },
                        { key: 'filename', label: 'FILE' },
                        { key: 'timestamp', label: 'DATE/TIME' },
                        { key: 'trust_score', label: 'TRUST INDEX' },
                        { key: 'assessment', label: 'ASSESSMENT' },
                        { key: 'threat_level', label: 'THREAT LEVEL' },
                      ].map((col) => (
                        <th key={col.key} className="text-left py-3 px-2 cursor-pointer hover:text-cyan-glow" onClick={() => toggleSort(col.key)}>
                          {col.label} {sortField === col.key ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                        </th>
                      ))}
                      <th className="text-left py-3 px-2">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paged.map((row) => (
                      <tr key={row.id || row.case_id} className="border-b border-border/50 hover:bg-panel/50">
                        <td className="py-3 px-2 text-cyan-glow">{row.case_id}</td>
                        <td className="py-3 px-2">{row.filename}</td>
                        <td className="py-3 px-2 text-text-secondary">{row.timestamp}</td>
                        <td className="py-3 px-2">{row.trust_score}</td>
                        <td className="py-3 px-2">{row.assessment}</td>
                        <td className="py-3 px-2">
                          <span style={{ color: getThreatColor(row.threat_level) }} className={row.threat_level === 'CRITICAL' ? 'blink' : ''}>
                            {row.threat_level}
                          </span>
                        </td>
                        <td className="py-3 px-2 space-x-2">
                          <button type="button" className="text-cyan-glow hover:underline" onClick={() => alert(JSON.stringify(row, null, 2))}>VIEW</button>
                          <button type="button" className="text-cyan-glow hover:underline" onClick={() => handleDownload(row.case_id)}>DOWNLOAD PDF</button>
                          <button type="button" className="text-threat-critical hover:underline" onClick={() => handleDelete(row.id)}>DELETE</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between mt-4 font-mono text-xs text-text-secondary">
                <span>Page {page} of {totalPages} ({filtered.length} records)</span>
                <div className="space-x-2">
                  <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="btn-ghost px-3 py-1 text-xs disabled:opacity-30">PREV</button>
                  <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="btn-ghost px-3 py-1 text-xs disabled:opacity-30">NEXT</button>
                </div>
              </div>
            </>
          )}
        </GlassCard>
      </motion.div>
    </DashboardLayout>
  );
}
