import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const BOOT_LINES = [
  'Initializing forensic subsystems...',
  'Loading CNN deepfake detection engine...',
  'ORGANIKA transformer pipeline online...',
  'Establishing encrypted session...',
  'Operator identity confirmed...',
];

export default function BootSequence({ onComplete }) {
  const { user } = useAuth();
  const [visibleLines, setVisibleLines] = useState(0);
  const [show, setShow] = useState(!sessionStorage.getItem('truthlens_boot_done'));

  useEffect(() => {
    if (!show) {
      onComplete?.();
      return undefined;
    }

    const timers = BOOT_LINES.map((_, i) =>
      setTimeout(() => setVisibleLines(i + 1), (i + 1) * 300),
    );

    const finishTimer = setTimeout(() => {
      sessionStorage.setItem('truthlens_boot_done', '1');
      setShow(false);
      onComplete?.();
    }, 2800);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finishTimer);
    };
  }, [show, onComplete]);

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="fixed inset-0 z-[10000] bg-void flex items-center justify-center p-8"
      >
        <div className="max-w-xl w-full font-mono text-text-terminal">
          <div className="text-cyan-glow text-lg mb-4 tracking-widest">TRUTHLENS INTELLIGENCE NETWORK</div>
          <div className="text-text-secondary mb-6">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>
          {BOOT_LINES.slice(0, visibleLines).map((line) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="mb-2"
            >
              &gt; {line.padEnd(42)} [OK]
            </motion.div>
          ))}
          {visibleLines >= BOOT_LINES.length && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-text-primary">
              &gt; Welcome, OPERATOR {user?.full_name?.toUpperCase() || 'UNKNOWN'}
            </motion.div>
          )}
          <div className="text-text-secondary mt-6">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>
          {visibleLines >= BOOT_LINES.length && (
            <div className="mt-4 text-cyan-glow blink">SYSTEM READY — ALL MODULES OPERATIONAL</div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
