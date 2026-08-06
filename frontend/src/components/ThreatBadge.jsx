const THREAT_COLORS = {
  'VERY LOW': 'text-threat-verylow border-threat-verylow',
  LOW: 'text-threat-low border-threat-low',
  MODERATE: 'text-threat-moderate border-threat-moderate',
  HIGH: 'text-threat-high border-threat-high',
  CRITICAL: 'text-threat-critical border-threat-critical',
};

export default function ThreatBadge({ level, className = '' }) {
  const isCritical = level === 'CRITICAL';
  const colors = THREAT_COLORS[level] || 'text-text-secondary border-border';

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 border font-mono text-xs uppercase tracking-wider ${colors} ${isCritical ? 'blink' : ''} ${className}`}
    >
      <span className={`w-2 h-2 rounded-full bg-current ${isCritical ? 'blink' : ''}`} />
      {level}
    </span>
  );
}

export function getThreatColor(level) {
  const map = {
    'VERY LOW': '#00FF88',
    LOW: '#00E5FF',
    MODERATE: '#FFD700',
    HIGH: '#FF6B35',
    CRITICAL: '#FF0040',
  };
  return map[level] || '#8BAAC4';
}
