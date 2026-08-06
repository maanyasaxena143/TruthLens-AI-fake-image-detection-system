import { getThreatColor } from './ThreatBadge';

export default function TrustScoreGauge({ score, size = 160, strokeWidth = 10 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const normalized = Math.max(0, Math.min(100, score));
  const offset = circumference - (normalized / 100) * circumference;
  const color = normalized >= 60 ? '#00FF88' : normalized >= 40 ? '#FFD700' : '#FF0040';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#0A2540"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="butt"
          style={{ transition: 'stroke-dashoffset 0.6s ease-out' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-mono text-2xl font-bold" style={{ color: getThreatColor(normalized >= 60 ? 'VERY LOW' : normalized >= 40 ? 'MODERATE' : 'CRITICAL') }}>
          {normalized.toFixed(1)}
        </div>
        <div className="font-mono text-[10px] text-text-secondary">/ 100</div>
      </div>
    </div>
  );
}
