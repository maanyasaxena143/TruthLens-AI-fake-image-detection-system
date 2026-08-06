import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';
import GlassCard from '../components/GlassCard';
import Navbar from '../components/Navbar';

const features = [
  { title: 'FORENSIC CNN ANALYSIS', desc: 'Xception deep neural network' },
  { title: 'TRANSFORMER VISION SCAN', desc: 'ORGANIKA semantic intelligence' },
  { title: 'FUSION THREAT ENGINE', desc: '60/40 weighted dual-model pipeline' },
];

const steps = [
  { num: '01', label: 'UPLOAD EVIDENCE' },
  { num: '02', label: 'DUAL-MODEL ANALYSIS' },
  { num: '03', label: 'RECEIVE VERDICT' },
];

const headline = 'DETECT. VERIFY. NEUTRALIZE.'.split(' ');

export default function Landing() {
  return (
    <div className="min-h-screen bg-void relative overflow-hidden">
      <ParticleBackground />
      <ScanlineOverlay />
      <div className="watermark">TOP SECRET // FORENSIC AI // TLP:RED</div>

      <div className="relative z-10">
        <div className="bg-terminal/80 border-b border-border px-4 py-2 font-mono text-xs text-text-terminal flex items-center gap-2">
          <span className="blink">●</span>
          TRUTHLENS INTELLIGENCE NETWORK
          <span className="ml-auto text-text-secondary">● SYSTEM ONLINE</span>
        </div>

        <Navbar showStatus={false} />

        <section className="max-w-6xl mx-auto px-4 py-20 text-center">
          <p className="font-mono text-sm text-text-secondary mb-4">// NATIONAL MEDIA FORENSICS DIVISION</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-wider mb-6">
            {headline.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: i * 0.15 }}
                className="inline-block mr-3 text-text-primary"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto mb-10 font-body">
            AI-powered deepfake intelligence platform trusted by forensic analysts worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/verify" className="btn-primary px-8 py-3 text-sm">Initiate Analysis</Link>
            <Link to="/login" className="btn-ghost px-8 py-3 text-sm">Access Portal</Link>
          </div>
        </section>

        <div className="border-y border-border bg-panel/50 overflow-hidden py-3">
          <div className="ticker whitespace-nowrap font-mono text-xs text-text-terminal inline-flex">
            <span className="mx-8">THREATS NEUTRALIZED: 2,847,291</span>
            <span className="mx-8">|</span>
            <span className="mx-8">DEEPFAKES DETECTED TODAY: 1,204</span>
            <span className="mx-8">|</span>
            <span className="mx-8">SYSTEM STATUS: OPERATIONAL</span>
            <span className="mx-8">|</span>
            <span className="mx-8">ENCRYPTION: AES-256 ACTIVE</span>
            <span className="mx-8">THREATS NEUTRALIZED: 2,847,291</span>
            <span className="mx-8">|</span>
            <span className="mx-8">DEEPFAKES DETECTED TODAY: 1,204</span>
            <span className="mx-8">|</span>
            <span className="mx-8">SYSTEM STATUS: OPERATIONAL</span>
            <span className="mx-8">|</span>
            <span className="mx-8">ENCRYPTION: AES-256 ACTIVE</span>
          </div>
        </div>

        <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: i * 0.1 }}
            >
              <GlassCard>
                <h3 className="font-display text-lg text-cyan-glow mb-2">{f.title}</h3>
                <p className="text-text-secondary text-sm">{f.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </section>

        <section className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="font-display text-2xl text-center text-text-primary mb-10">HOW IT WORKS</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-4">
                <GlassCard className="text-center min-w-[180px]">
                  <div className="font-mono text-cyan-glow text-lg">[{s.num}]</div>
                  <div className="font-display text-sm mt-2">{s.label}</div>
                </GlassCard>
                {i < steps.length - 1 && <span className="text-cyan-glow hidden md:inline">→</span>}
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-border py-6 text-center font-mono text-xs text-text-secondary">
          TRUTHLENS AI FORENSICS // CLASSIFICATION: RESTRICTED // v3.1.0
        </footer>
      </div>
    </div>
  );
}
