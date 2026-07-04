import React from 'react';

interface PatternCardProps {
  pattern: string;
}

interface PatternMeta {
  icon: React.ReactNode;
  color: string;
  bg: string;
  desc: string;
}

const PATTERN_MAP: Array<{ key: string; meta: PatternMeta }> = [
  {
    key: 'BFS',
    meta: { icon: <GraphIcon />, color: 'var(--blue)',   bg: 'var(--blue-dim)',   desc: 'Level-by-level graph traversal using a queue' },
  },
  {
    key: 'DFS',
    meta: { icon: <TreeIcon />,  color: 'var(--purple)', bg: 'var(--purple-dim)', desc: 'Deep recursive graph traversal with backtracking' },
  },
  {
    key: 'Dynamic Programming',
    meta: { icon: <TableIcon />, color: 'var(--yellow)', bg: 'var(--yellow-dim)', desc: 'Memoized subproblem decomposition with optimal substructure' },
  },
  {
    key: 'Binary Search',
    meta: { icon: <SearchIcon />, color: 'var(--green)', bg: 'var(--green-dim)',  desc: 'Logarithmic reduction of search space per step' },
  },
  {
    key: 'Sorting',
    meta: { icon: <SortIcon />,  color: 'var(--accent)', bg: 'var(--accent-dim)', desc: 'Comparison-based ordering algorithm' },
  },
  {
    key: 'Sliding Window',
    meta: { icon: <WindowIcon />, color: 'var(--green)', bg: 'var(--green-dim)',  desc: 'Variable or fixed window advancing across input' },
  },
  {
    key: 'Two Pointers',
    meta: { icon: <PointerIcon />, color: 'var(--blue)', bg: 'var(--blue-dim)',   desc: 'Dual-index technique on sorted or linear data' },
  },
  {
    key: 'Heap',
    meta: { icon: <HeapIcon />,   color: 'var(--accent)', bg: 'var(--accent-dim)', desc: 'Priority-ordered extraction using a binary heap' },
  },
  {
    key: 'Hash',
    meta: { icon: <HashIcon />,   color: 'var(--blue)',  bg: 'var(--blue-dim)',   desc: 'O(1) amortized key-value lookup via hash table' },
  },
  {
    key: 'Divide',
    meta: { icon: <DivideIcon />, color: 'var(--green)', bg: 'var(--green-dim)', desc: 'Recursive problem halving with merge step' },
  },
  {
    key: 'Recursion',
    meta: { icon: <RecurIcon />,  color: 'var(--purple)', bg: 'var(--purple-dim)', desc: 'Self-referential function with base case termination' },
  },
  {
    key: 'Brute Force',
    meta: { icon: <LoopIcon />,   color: 'var(--red)',   bg: 'var(--red-dim)',    desc: 'Exhaustive enumeration of all possibilities' },
  },
  {
    key: 'Linear Scan',
    meta: { icon: <LinearIcon />, color: 'var(--blue)',  bg: 'var(--blue-dim)',   desc: 'Single linear pass over input elements' },
  },
];

function getPatternMeta(pattern: string): PatternMeta {
  for (const { key, meta } of PATTERN_MAP) {
    if (pattern.toLowerCase().includes(key.toLowerCase())) return meta;
  }
  return {
    icon: <DefaultIcon />,
    color: 'var(--text-tertiary)',
    bg: 'var(--bg-overlay)',
    desc: 'Algorithm pattern detected',
  };
}

const PatternCard: React.FC<PatternCardProps> = ({ pattern }) => {
  const meta = getPatternMeta(pattern);

  return (
    <div
      id="pattern-card"
      className="card animate-fade-up"
      style={{ padding: '18px 20px', borderLeft: `3px solid ${meta.color}`, position: 'relative', overflow: 'hidden' }}
    >
      {/* Subtle bg tint */}
      <div style={{ position: 'absolute', inset: 0, background: meta.bg, opacity: 0.4, pointerEvents: 'none' }} />

      <div style={{ position: 'relative' }}>
        {/* Header label */}
        <div style={{
          fontSize: '10px',
          fontWeight: '600',
          color: 'var(--text-tertiary)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: '12px',
        }}>
          Detected Pattern
        </div>

        {/* Pattern row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '9px',
            background: meta.bg,
            border: `1px solid ${meta.color}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: meta.color,
            flexShrink: 0,
          }}>
            {meta.icon}
          </div>
          <span style={{
            fontSize: '17px',
            fontWeight: '700',
            color: meta.color,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}>
            {pattern}
          </span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: '12px',
          color: 'var(--text-secondary)',
          lineHeight: '1.6',
          margin: 0,
        }}>
          {meta.desc}
        </p>
      </div>
    </div>
  );
};

/* ── SVG Icons ──────────────────────────────────────────────────────────── */
function GraphIcon()   { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 12h10M17 7l-5 4M17 17l-5-4"/></svg>; }
function TreeIcon()    { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h10M2 6l5 5M2 18l5-5"/></svg>; }
function TableIcon()   { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>; }
function SearchIcon()  { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>; }
function SortIcon()    { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M6 12h12M9 18h6"/></svg>; }
function WindowIcon()  { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="8" width="7" height="8" rx="1"/><rect x="14" y="8" width="7" height="8" rx="1"/></svg>; }
function PointerIcon() { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M5 12l4-4M5 12l4 4M19 12l-4-4M19 12l-4 4"/></svg>; }
function HeapIcon()    { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l9 16H3L12 2z"/></svg>; }
function HashIcon()    { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>; }
function DivideIcon()  { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20"/><path d="M7 7l5 5 5-5M7 17l5-5 5 5"/></svg>; }
function RecurIcon()   { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>; }
function LoopIcon()    { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12h8M8 8h8M8 16h8"/></svg>; }
function LinearIcon()  { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><circle cx="5" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>; }
function DefaultIcon() { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>; }

export default PatternCard;
