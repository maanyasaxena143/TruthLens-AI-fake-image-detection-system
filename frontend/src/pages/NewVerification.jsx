import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { DashboardLayout } from '../components/Sidebar';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';
import StageLoader from '../components/StageLoader';
import TrustScoreGauge from '../components/TrustScoreGauge';
import ThreatBadge from '../components/ThreatBadge';
import ScanlineOverlay from '../components/ScanlineOverlay';
import { useVerification } from '../hooks/useVerification';
import { reportsAPI } from '../utils/api';

export default function NewVerification() {
  const [mode, setMode] = useState('single');
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);
  const {
    phase, currentStage, logs, result, batchResult, error,
    verifySingle, verifyBatch, reset, totalStages,
  } = useVerification();

  const handleFiles = (selected) => {
    const list = Array.from(selected);
    setFiles(list);
    if (list.length === 1) {
      setPreview(URL.createObjectURL(list[0]));
    } else {
      setPreview(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const startScan = async () => {
    if (!files.length) return;
    if (mode === 'single') {
      await verifySingle(files[0]);
    } else {
      await verifyBatch(files);
    }
  };

  const downloadPdf = async (caseId) => {
    const res = await reportsAPI.download(caseId);
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = `TruthLens_Report_${caseId}.pdf`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const downloadBatchZip = async () => {
    if (!batchResult?.results) return;
    const caseIds = batchResult.results.map((r) => r.case_id);
    const res = await reportsAPI.downloadBatch(caseIds);
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'TruthLens_Batch_Reports.zip';
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const chartData = result ? [
    { name: 'CNN', score: result.cnn_ai_score },
    { name: 'ORGANIKA', score: result.organika_ai_score },
    { name: 'FUSION', score: result.fused_ai_score },
  ] : [];

  return (
    <DashboardLayout>
      <ScanlineOverlay />
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="p-6 max-w-6xl"
      >
        <h1 className="font-display text-2xl text-text-primary mb-2 tracking-wider">EVIDENCE SUBMISSION TERMINAL</h1>
        <p className="font-mono text-xs text-text-secondary mb-6">IMAGES PROCESSED IN SECURE ENCLAVE</p>

        {phase === 'idle' && (
          <>
            <div className="flex gap-2 mb-6">
              <button
                type="button"
                onClick={() => { setMode('single'); reset(); setFiles([]); setPreview(null); }}
                className={`px-4 py-2 font-mono text-xs ${mode === 'single' ? 'btn-primary' : 'btn-ghost'}`}
              >
                SINGLE ANALYSIS
              </button>
              <button
                type="button"
                onClick={() => { setMode('batch'); reset(); setFiles([]); setPreview(null); }}
                className={`px-4 py-2 font-mono text-xs ${mode === 'batch' ? 'btn-primary' : 'btn-ghost'}`}
              >
                BATCH PROCESSING
              </button>
            </div>

            <GlassCard
              className="border-dashed border-2 border-cyan-glow/50 cursor-pointer mb-6"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                multiple={mode === 'batch'}
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <div className="text-center py-12">
                <p className="font-display text-lg text-cyan-glow mb-2">DRAG & DROP EVIDENCE FILE</p>
                <p className="font-mono text-sm text-text-secondary">OR CLICK TO SELECT</p>
                <p className="font-mono text-xs text-text-secondary mt-4">JPG · JPEG · PNG · WEBP</p>
              </div>
            </GlassCard>

            {files.length > 0 && (
              <GlassCard className="mb-6">
                {preview && <img src={preview} alt="Preview" className="max-h-48 mx-auto mb-4 border border-border" />}
                <p className="font-mono text-sm text-text-primary mb-4">
                  {mode === 'batch' ? `${files.length} files selected` : files[0].name}
                </p>
                <button type="button" onClick={startScan} className="btn-primary px-8 py-3 text-sm">
                  INITIATE FORENSIC SCAN
                </button>
              </GlassCard>
            )}

            {error && (
              <div className="text-threat-critical font-mono text-sm">{error}</div>
            )}
          </>
        )}

        {phase === 'analyzing' && (
          <StageLoader currentStage={currentStage} logs={logs} totalStages={totalStages} />
        )}

        {phase === 'complete' && result && (
          <div className="space-y-6">
            <GlassCard>
              <div className="font-mono text-xs text-text-classified mb-2">
                CLASSIFICATION: RESTRICTED // AUTHORIZED PERSONNEL ONLY
              </div>
              <h2 className="font-display text-xl text-cyan-glow mb-4">FORENSIC INTELLIGENCE REPORT</h2>
              <div className="font-mono text-xs text-text-secondary mb-6">
                Case ID: {result.case_id} | {result.timestamp}
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="font-mono text-sm text-text-secondary mb-2">TRUST INDEX</div>
                  <div className="font-display text-4xl text-text-primary mb-2">{result.trust_score} / 100</div>
                  <div className="h-3 bg-panel border border-border mb-4">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${result.trust_score}%`,
                        background: result.trust_score >= 60 ? '#00FF88' : '#FF0040',
                      }}
                    />
                  </div>
                  <div className="space-y-2 font-mono text-sm">
                    <div>ASSESSMENT: <span className="text-threat-high">⚠ {result.assessment}</span></div>
                    <div>CONFIDENCE: {result.confidence}%</div>
                    <div className="flex items-center gap-2">THREAT LEVEL: <ThreatBadge level={result.threat_level} /></div>
                  </div>
                </div>
                <div className="flex justify-center">
                  <TrustScoreGauge score={result.trust_score} />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border font-mono text-sm space-y-2">
                <div className="text-text-secondary mb-2">MODEL ANALYSIS BREAKDOWN:</div>
                <div>CNN Deepfake Score: {result.cnn_ai_score}% AI probability</div>
                <div>ORGANIKA Vision Score: {result.organika_ai_score}% AI probability</div>
                <div>Fusion Weight: 60% CNN + 40% ORGANIKA</div>
                <div>Fused AI Score: {result.fused_ai_score}%</div>
              </div>

              <div className="mt-6 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid stroke="#0A2540" />
                    <XAxis dataKey="name" stroke="#8BAAC4" />
                    <YAxis stroke="#8BAAC4" domain={[0, 100]} />
                    <Tooltip contentStyle={{ background: '#071525', border: '1px solid #0A2540' }} />
                    <Bar dataKey="score" fill="#00E5FF" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex gap-4 mt-6">
                <button type="button" onClick={() => downloadPdf(result.case_id)} className="btn-primary px-6 py-2 text-xs">
                  ↓ DOWNLOAD PDF REPORT
                </button>
                <button type="button" onClick={reset} className="btn-ghost px-6 py-2 text-xs">
                  + NEW ANALYSIS
                </button>
              </div>
            </GlassCard>
          </div>
        )}

        {phase === 'batch_complete' && batchResult && (
          <div className="space-y-6">
            <GlassCard>
              <h2 className="font-display text-xl text-cyan-glow mb-4">BATCH ANALYSIS COMPLETE</h2>
              <div className="font-mono text-sm text-text-secondary border-y border-border py-4 mb-6">
                Total Submitted: {batchResult.summary.total} | Authentic: {batchResult.summary.authentic} | AI Generated: {batchResult.summary.ai_generated}
                <br />
                Average Trust Index: {batchResult.summary.average_trust_index} / 100 | Highest Threat: {batchResult.summary.highest_threat}
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {batchResult.results.map((r) => (
                  <GlassCard key={r.case_id} className="p-4">
                    <div className="font-mono text-xs text-cyan-glow">{r.case_id}</div>
                    <div className="font-mono text-sm truncate">{r.filename}</div>
                    <div className="flex items-center justify-between mt-3">
                      <TrustScoreGauge score={r.trust_score} size={70} strokeWidth={5} />
                      <ThreatBadge level={r.threat_level} />
                    </div>
                    <div className="font-mono text-[10px] mt-2">{r.assessment}</div>
                  </GlassCard>
                ))}
              </div>

              <div className="h-48 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={batchResult.results.map((r) => ({ name: r.filename.slice(0, 12), score: r.fused_ai_score }))}>
                    <CartesianGrid stroke="#0A2540" />
                    <XAxis dataKey="name" stroke="#8BAAC4" fontSize={10} />
                    <YAxis stroke="#8BAAC4" domain={[0, 100]} />
                    <Tooltip contentStyle={{ background: '#071525', border: '1px solid #0A2540' }} />
                    <Bar dataKey="score" fill="#FF0040" name="AI Probability %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={downloadBatchZip} className="btn-primary px-6 py-2 text-xs">
                  DOWNLOAD ALL REPORTS (ZIP)
                </button>
                <button type="button" onClick={reset} className="btn-ghost px-6 py-2 text-xs">
                  + NEW ANALYSIS
                </button>
              </div>
            </GlassCard>
          </div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}
