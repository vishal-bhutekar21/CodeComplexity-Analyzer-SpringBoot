import React from 'react';

interface ComplexityBadgeProps {
  complexity: string;
  label: string;
  icon?: React.ReactNode;
}

const ComplexityBadge: React.FC<ComplexityBadgeProps> = ({ complexity, label, icon }) => {
  const { textColor, glow, tierClass, tierLabel } = getStyle(complexity);

  return (
    <div
      id={`complexity-${label.toLowerCase().replace(/\s+/g, '-')}`}
      className="card animate-fade-up"
      style={{ padding: '18px 20px', position: 'relative', overflow: 'hidden' }}
    >
      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        top: 0, right: 0,
        width: '100px', height: '100px',
        background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
        transform: 'translate(30px, -30px)',
        pointerEvents: 'none',
      }} />

      {/* Label */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        marginBottom: '14px',
      }}>
        {icon && (
          <span style={{ color: 'var(--text-tertiary)', display: 'flex' }}>
            {icon}
          </span>
        )}
        <span style={{
          fontSize: '10px',
          fontWeight: '600',
          color: 'var(--text-tertiary)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>
          {label}
        </span>
      </div>

      {/* Big-O Value */}
      <div style={{
        fontSize: '26px',
        fontWeight: '700',
        fontFamily: "'JetBrains Mono', monospace",
        color: textColor,
        letterSpacing: '-0.02em',
        lineHeight: 1,
        marginBottom: '14px',
        textShadow: `0 0 24px ${glow}`,
      }}>
        {complexity}
      </div>

      {/* Tier pill */}
      <div className={`badge ${tierClass}`}>
        {tierLabel}
      </div>
    </div>
  );
};

function getStyle(c: string): {
  textColor: string; glow: string; tierClass: string; tierLabel: string;
} {
  const lc = c.toLowerCase().replace(/\s/g, '');

  if (lc.includes('2ⁿ') || lc.includes('2^n') || lc.includes('n!'))
    return { textColor: 'var(--red)',    glow: 'rgba(239,68,68,0.2)',     tierClass: 'tier-exp',       tierLabel: 'Exponential' };
  if (lc.includes('n³') || lc.includes('n3'))
    return { textColor: 'var(--red)',    glow: 'rgba(239,68,68,0.15)',    tierClass: 'tier-cubic',     tierLabel: 'Cubic' };
  if (lc.includes('n²') || lc.includes('n2'))
    return { textColor: 'var(--accent)', glow: 'rgba(245,158,11,0.2)',    tierClass: 'tier-quadratic', tierLabel: 'Quadratic' };
  if (lc.includes('n·m') || lc.includes('nm'))
    return { textColor: 'var(--yellow)', glow: 'rgba(234,179,8,0.2)',     tierClass: 'tier-nlogn',     tierLabel: 'Polynomial' };
  if (lc.includes('nlogn') || lc.includes('nlog'))
    return { textColor: 'var(--yellow)', glow: 'rgba(234,179,8,0.18)',    tierClass: 'tier-nlogn',     tierLabel: 'Log-linear' };
  if (lc.includes('v+e'))
    return { textColor: 'var(--blue)',   glow: 'rgba(59,130,246,0.2)',    tierClass: 'tier-linear',    tierLabel: 'Linear (Graph)' };
  if (lc === 'o(n)' || lc.includes('(n)'))
    return { textColor: 'var(--blue)',   glow: 'rgba(59,130,246,0.18)',   tierClass: 'tier-linear',    tierLabel: 'Linear' };
  if (lc.includes('logn') || lc.includes('log'))
    return { textColor: 'var(--green)',  glow: 'rgba(16,185,129,0.2)',    tierClass: 'tier-log',       tierLabel: 'Logarithmic' };
  if (lc === 'o(1)' || lc.includes('(1)'))
    return { textColor: 'var(--green)',  glow: 'rgba(16,185,129,0.25)',   tierClass: 'tier-optimal',   tierLabel: 'Constant' };

  return { textColor: 'var(--text-tertiary)', glow: 'transparent', tierClass: 'tier-unknown', tierLabel: 'Unknown' };
}

// Small icon components
export const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
  </svg>
);
export const MemoryIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M8 6v12M16 6v12"/>
  </svg>
);

export default ComplexityBadge;
