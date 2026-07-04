import React from 'react';
import type { AnalyzeResponse } from '../types/analysis';
import ComplexityBadge, { ClockIcon, MemoryIcon } from './ComplexityBadge';
import PatternCard from './PatternCard';
import ExplanationBlock from './ExplanationBlock';
import SuggestionsCard from './SuggestionsCard';
import LoadingSpinner from './LoadingSpinner';

interface AnalysisPanelProps {
  result: AnalyzeResponse | null;
  loading: boolean;
  error: string | null;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ result, loading, error }) => {

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{
        height: '100%',
        minHeight: '400px',
        background: 'var(--bg-elevated)',
        borderRadius: '10px',
        border: '1px solid var(--border-base)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <LoadingSpinner />
      </div>
    );
  }

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div style={{
        minHeight: '360px',
        background: 'var(--bg-elevated)',
        borderRadius: '10px',
        border: '1px solid var(--red-dim)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '340px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'var(--red-dim)',
            border: '1px solid var(--red)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </div>
          <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--red)', marginBottom: '8px' }}>
            Analysis Failed
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '16px' }}>
            {error}
          </div>
          <div style={{
            padding: '10px 14px',
            background: 'var(--red-dim)',
            borderRadius: '8px',
            fontSize: '11px',
            color: 'var(--text-tertiary)',
            fontFamily: "'JetBrains Mono', monospace",
            textAlign: 'left',
          }}>
            Ensure the Spring Boot backend is running on port 8080.
          </div>
        </div>
      </div>
    );
  }

  // ── Empty state ──────────────────────────────────────────────────────────
  if (!result) {
    return (
      <div style={{
        minHeight: '400px',
        background: 'var(--bg-elevated)',
        borderRadius: '10px',
        border: '1px solid var(--border-base)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 32px',
        gap: '20px',
      }}>
        {/* Logo mark */}
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, var(--accent-dim), var(--green-dim))',
          border: '1px solid var(--border-strong)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>

        {/* Text */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.02em' }}>
            Ready to Analyze
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-tertiary)', lineHeight: '1.7', maxWidth: '260px' }}>
            Paste your Java or C++ code in the editor, then click{' '}
            <span style={{ color: 'var(--accent)', fontWeight: '600' }}>Analyze Code</span>{' '}
            to get instant Big-O results.
          </div>
        </div>

        {/* Feature pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', justifyContent: 'center' }}>
          {['Time Complexity', 'Space Complexity', 'DSA Pattern', 'Explanation', 'Suggestions'].map((f) => (
            <span key={f} style={{
              padding: '4px 12px',
              background: 'var(--bg-overlay)',
              border: '1px solid var(--border-base)',
              borderRadius: '99px',
              fontSize: '11px',
              color: 'var(--text-tertiary)',
              fontWeight: '500',
            }}>
              {f}
            </span>
          ))}
        </div>
      </div>
    );
  }

  // ── Results ──────────────────────────────────────────────────────────────
  return (
    <div id="analysis-results" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

      {/* Complexity badges */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <ComplexityBadge
          complexity={result.timeComplexity}
          label="Time Complexity"
          icon={<ClockIcon />}
        />
        <ComplexityBadge
          complexity={result.spaceComplexity}
          label="Space Complexity"
          icon={<MemoryIcon />}
        />
      </div>

      <PatternCard pattern={result.pattern} />
      <ExplanationBlock lines={result.explanation} />
      <SuggestionsCard suggestions={result.suggestions} />
    </div>
  );
};

export default AnalysisPanel;
