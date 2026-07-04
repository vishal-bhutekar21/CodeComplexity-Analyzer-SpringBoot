import React, { useState } from 'react';

interface ExplanationBlockProps {
  lines: string[];
}

const ExplanationBlock: React.FC<ExplanationBlockProps> = ({ lines }) => {
  const [expanded, setExpanded] = useState(true);

  // Strip separator lines, emoji, and special chars; keep meaningful content
  const cleaned = lines
    .filter((l) => l.trim() !== '' && !l.startsWith('─') && !l.includes('─'))
    .map(cleanLine);

  // Separate into sections
  const header  = cleaned.filter((l) => l.type === 'header');
  const bullets = cleaned.filter((l) => l.type === 'bullet');
  const body    = cleaned.filter((l) => l.type === 'body');

  return (
    <div id="explanation-block" className="card animate-fade-up" style={{ overflow: 'hidden' }}>

      {/* Toggle header */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 18px',
          background: 'transparent',
          border: 'none',
          borderBottom: expanded ? '1px solid var(--border-dim)' : 'none',
          cursor: 'pointer',
          color: 'var(--text-primary)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookIcon />
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Analysis Explanation
          </span>
          <span style={{
            fontSize: '10px',
            color: 'var(--text-tertiary)',
            padding: '1px 7px',
            background: 'var(--bg-overlay)',
            borderRadius: '4px',
            border: '1px solid var(--border-base)',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            {cleaned.length}
          </span>
        </div>
        <ChevronIcon open={expanded} />
      </button>

      {expanded && (
        <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

          {/* Header summary */}
          {header.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '8px',
            }}>
              {header.map((item, i) => (
                <div key={i} style={{
                  padding: '8px 12px',
                  background: 'var(--bg-overlay)',
                  borderRadius: '7px',
                  border: '1px solid var(--border-dim)',
                }}>
                  <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '3px' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', fontFamily: "'JetBrains Mono', monospace" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Divider */}
          {header.length > 0 && body.length > 0 && <div className="divider" />}

          {/* Body explanation */}
          {body.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {body.map((item, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '3px 0',
                  animation: `fadeIn 0.3s ease ${i * 0.04}s both`,
                }}>
                  <span style={{
                    fontSize: '10px',
                    color: 'var(--text-tertiary)',
                    fontFamily: "'JetBrains Mono', monospace",
                    minWidth: '20px',
                    paddingTop: '3px',
                    flexShrink: 0,
                    textAlign: 'right',
                  }}>
                    {i + 1}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Bullets (signals detected) */}
          {bullets.length > 0 && (
            <>
              <div className="divider" />
              <div>
                <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                  Signals Detected
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {bullets.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginTop: '3px', flexShrink: 0 }}>
                        <path d="M2 6l3 3 5-5" stroke="var(--green)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

/* ── Line parser ────────────────────────────────────────────────────────── */
type ParsedLine =
  | { type: 'header'; label: string; value: string; text?: never }
  | { type: 'bullet'; text: string; label?: never; value?: never }
  | { type: 'body';   text: string; label?: never; value?: never };

function cleanLine(raw: string): ParsedLine {
  // Strip known emoji prefixes and special unicode symbols
  const stripped = raw
    .replace(/^[\u{1F300}-\u{1FAFF}\u{2700}-\u{27BF}\u{2600}-\u{26FF}⏱💾📊📐🔍📖🚀→\s]+/u, '')
    .trim();

  // Header lines with colon separation (Pattern: X, Time: X, Space: X)
  const headerMatch = stripped.match(/^(Pattern Detected|Time Complexity|Space Complexity|Derivation)[:\s]+(.+)/i);
  if (headerMatch) {
    return { type: 'header', label: headerMatch[1].replace(' Detected', ''), value: headerMatch[2].trim() };
  }

  // Derivation sub-lines
  const derivMatch = stripped.match(/^(Time|Space)\s+[→\->\s]+(.+)/i);
  if (derivMatch) {
    return { type: 'header', label: derivMatch[1], value: derivMatch[2].trim() };
  }

  // Bullet / signal lines
  if (raw.trim().startsWith('  •') || raw.trim().startsWith('•')) {
    return { type: 'bullet', text: stripped.replace(/^[•\s]+/, '').trim() };
  }

  // Label lines (all-caps section names)
  if (stripped.match(/^[A-Z\s]+:$/)) {
    return { type: 'body', text: stripped };
  }

  return { type: 'body', text: stripped };
}

/* ── Small Icons ────────────────────────────────────────────────────────── */
const BookIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="var(--text-tertiary)" strokeWidth="2"
    style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s ease' }}
  >
    <path d="M6 9l6 6 6-6"/>
  </svg>
);

export default ExplanationBlock;
