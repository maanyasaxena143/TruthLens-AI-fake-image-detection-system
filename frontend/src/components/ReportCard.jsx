import GlassCard from './GlassCard';
import ThreatBadge from './ThreatBadge';
import TrustScoreGauge from './TrustScoreGauge';
import { reportsAPI } from '../utils/api';

export default function ReportCard({ record, onDownload }) {
  const handleDownload = async () => {
    try {
      const res = await reportsAPI.download(record.case_id);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = `TruthLens_Report_${record.case_id}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
      onDownload?.();
    } catch {
      alert('PDF download failed');
    }
  };

  return (
    <GlassCard className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-mono text-xs text-text-secondary">{record.case_id}</div>
          <div className="font-mono text-sm text-text-primary truncate max-w-[180px]">{record.filename}</div>
          <div className="font-mono text-[10px] text-text-secondary mt-1">{record.timestamp}</div>
        </div>
        <TrustScoreGauge score={record.trust_score} size={80} strokeWidth={6} />
      </div>
      <div className="text-xs font-display text-text-primary">{record.assessment}</div>
      <ThreatBadge level={record.threat_level} />
      <button type="button" onClick={handleDownload} className="btn-primary w-full py-2 text-xs mt-auto">
        ↓ Download PDF Report
      </button>
    </GlassCard>
  );
}
