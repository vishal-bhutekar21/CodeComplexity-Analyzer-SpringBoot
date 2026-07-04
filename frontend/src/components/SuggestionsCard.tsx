import React from 'react';

interface SuggestionsCardProps {
  suggestions: string[];
}

type Severity = 'critical' | 'warning' | 'good' | 'tip' | 'neutral';

interface SuggestionItem {
  severity: Severity;
  text: string;
}

function parseSuggestion(raw: string): SuggestionItem {
  if (raw.startsWith('🔴') || raw.toLowerCase().includes('critical'))
    return { severity: 'critical', text: strip(raw) };
  if (raw.startsWith('⚠') || raw.startsWith('⚠️'))
    return { severity: 'warning', text: strip(raw) };
  if (raw.startsWith('✅'))
    return { severity: 'good', text: strip(raw) };
  if (raw.startsWith('💡'))
    return { severity: 'tip', text: strip(raw) };
  return { severity: 'neutral', text: strip(raw) };
}

function strip(s: string): string {
  return s
    .replace(/^[🔴⚠️✅💡⚠\s]+/, '')
    .replace(/^(CRITICAL|WARNING|TIP):\s*/i, '')
    .trim();
}

const SEVERITY_STYLE: Record<Severity, { borderColor: string; bg: string; label: string; icon: React.ReactNode }> = {
  critical: {
    borderColor: 'var(--red)',
    bg:          'var(--red-dim)',
    label:       'Critical',
    icon: <SvgCritical />,
  },
  warning: {
    borderColor: 'var(--yellow)',
    bg:          'var(--yellow-dim)',
    label:       'Warning',
    icon: <SvgWarning />,
  },
  good: {
    borderColor: 'var(--green)',
    bg:          'var(--green-dim)',
    label:       'Best Practice',
    icon: <SvgGood />,
  },
  tip: {
    borderColor: 'var(--blue)',
    bg:          'var(--blue-dim)',
    label:       'Tip',
    icon: <SvgTip />,
  },
  neutral: {
    borderColor: 'var(--border-strong)',
    bg:          'var(--bg-overlay)',
    label:       'Note',
    icon: <SvgNote />,
  },
};

const SuggestionsCard: React.FC<SuggestionsCardProps> = ({ suggestions }) => {
  const parsed = suggestions.map(parseSuggestion);

  return (
    <div id="suggestions-card" className="card animate-fade-up">
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '14px 18px',
        borderBottom: '1px solid var(--border-dim)',
      }}>
        <RocketIcon />
        <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Optimization Suggestions
        </span>
        <span style={{
          fontSize: '10px',
          color: 'var(--text-tertiary)',
          padding: '1px 7px',
          background: 'var(--bg-overlay)',
          borderRadius: '4px',
          border: '1px solid var(--border-base)',
          fontFamily: "'JetBrains Mono', monospace",
          marginLeft: 'auto',
        }}>
          {parsed.length}
        </span>
      </div>

      {/* Suggestions list */}
      <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
        {parsed.map((item, idx) => {
          const style = SEVERITY_STYLE[item.severity];
          return (
            <div
              key={idx}
              id={`suggestion-${idx}`}
              style={{
                display: 'flex',
                gap: '11px',
                padding: '11px 13px',
                borderRadius: '8px',
                background: style.bg,
                border: '1px solid transparent',
                borderLeft: `3px solid ${style.borderColor}`,
                animation: `fadeUp 0.3s ease ${idx * 0.06}s both`,
              }}
            >
              {/* Icon */}
              <div style={{ flexShrink: 0, color: style.borderColor, marginTop: '1px' }}>
                {style.icon}
              </div>
              {/* Text */}
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: '10px',
                  fontWeight: '600',
                  color: style.borderColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '3px',
                }}>
                  {style.label}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-primary)', lineHeight: '1.65' }}>
                  {item.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px',
        padding: '10px 18px',
        borderTop: '1px solid var(--border-dim)',
      }}>
        {(Object.entries(SEVERITY_STYLE) as [Severity, typeof SEVERITY_STYLE[Severity]][]).map(
          ([key, s]) => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ color: s.borderColor, display: 'flex' }}>{s.icon}</div>
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{s.label}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
};

/* ── SVG Icons ──────────────────────────────────────────────────────────── */
function SvgCritical() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}
function SvgWarning() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  );
}
function SvgGood() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function SvgTip() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
      <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
    </svg>
  );
}
function SvgNote() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
    </svg>
  );
}
function RocketIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  );
}

export default SuggestionsCard;
