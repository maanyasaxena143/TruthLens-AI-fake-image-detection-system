import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const STAGE_LABELS = [
  'EVIDENCE UPLOAD',
  'PIPELINE INITIALIZATION',
  'FEATURE EXTRACTION',
  'CNN DEEPFAKE DETECTION',
  'TRANSFORMER SEMANTIC SCAN',
  'FUSION ENGINE CALIBRATION',
  'TRUST INDEX COMPUTATION',
  'INTELLIGENCE REPORT SYNTHESIS',
];

function StageRow({ index, label, status }) {
  const barFill = status === 'done' ? '████████████' : status === 'running' ? '██████░░░░░░' : '░░░░░░░░░░░░';
  const icon = status === 'done' ? '✓' : status === 'running' ? '⟳' : ' ';
  const statusText = status === 'done' ? 'DONE' : status === 'running' ? 'RUNNING' : 'QUEUED';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.25 }}
      className={`font-mono text-xs sm:text-sm py-1 ${status === 'running' ? 'text-cyan-glow' : status === 'done' ? 'text-text-terminal' : 'text-text-secondary'}`}
    >
      <span className="inline-block w-6">[{icon}]</span>
      <span>{index + 1}/8</span>
      <span className="ml-2">{label.padEnd(28)}</span>
      <span className={`ml-2 ${status === 'running' ? 'animate-pulse text-cyan-glow' : ''}`}>{barFill}</span>
      <span className="ml-2">{statusText}</span>
    </motion.div>
  );
}

export default function StageLoader({ currentStage, logs, totalStages = 8 }) {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 glass-card p-4 font-mono">
        <div className="border border-border mb-4 p-3 text-cyan-glow text-sm uppercase tracking-wider">
          Forensic Analysis Pipeline — In Progress
        </div>
        {STAGE_LABELS.map((label, i) => {
          let status = 'queued';
          if (i + 1 < currentStage) status = 'done';
          else if (i + 1 === currentStage) status = 'running';
          return <StageRow key={label} index={i} label={label} status={status} />;
        })}
      </div>
      <div className="glass-card p-4">
        <div className="text-xs font-mono text-text-secondary mb-2 uppercase">Terminal Log</div>
        <div
          ref={logRef}
          className="h-64 overflow-y-auto bg-panel border border-border p-3 font-mono text-xs text-text-terminal space-y-1"
        >
          {logs.map((log, i) => (
            <div key={`${log}-${i}`}>{log}</div>
          ))}
          {logs.length === 0 && <div>&gt; Awaiting pipeline...</div>}
        </div>
      </div>
    </div>
  );
}
