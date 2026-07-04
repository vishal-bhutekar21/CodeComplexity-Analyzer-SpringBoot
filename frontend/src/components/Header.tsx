import React from 'react';
import type { Language } from '../types/analysis';

interface HeaderProps {
  language: Language;
  theme: 'dark' | 'light';
  onLanguageChange: (lang: Language) => void;
  onAnalyze: () => void;
  onToggleTheme: () => void;
  loading: boolean;
}

const Header: React.FC<HeaderProps> = ({
  language, theme, onLanguageChange, onAnalyze, onToggleTheme, loading,
}) => {
  return (
    <header
      id="app-header"
      style={{
        background: 'var(--header-bg)',
        borderBottom: '1px solid var(--border-base)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        height: '56px',
        padding: '0 20px',
        gap: '16px',
      }}>

        {/* ── Logo ──────────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: '8px' }}>
          <LogoMark />
          <div>
            <div style={{
              fontSize: '14px',
              fontWeight: '700',
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              fontFamily: "'Space Grotesk', sans-serif",
              lineHeight: 1,
            }}>
              CodeComplexity
            </div>
            <div style={{
              fontSize: '10px',
              color: 'var(--text-tertiary)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: '500',
              marginTop: '2px',
            }}>
              Analyzer
            </div>
          </div>
        </div>

        {/* ── Separator ───────────────────────────────────────────────── */}
        <div style={{ width: '1px', height: '20px', background: 'var(--border-base)' }} />

        {/* ── Language Selector ───────────────────────────────────────── */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '3px',
          background: 'var(--bg-elevated)',
          borderRadius: '8px',
          padding: '3px',
          border: '1px solid var(--border-base)',
        }}>
          {(['java', 'cpp'] as Language[]).map((lang) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                id={`lang-${lang}`}
                onClick={() => onLanguageChange(lang)}
                style={{
                  padding: '5px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '600',
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.02em',
                  transition: 'all 0.18s ease',
                  background: active ? 'var(--accent)' : 'transparent',
                  color: active ? '#000' : 'var(--text-tertiary)',
                  boxShadow: active ? '0 2px 8px var(--accent-glow)' : 'none',
                }}
              >
                {lang === 'java' ? 'Java' : 'C++'}
              </button>
            );
          })}
        </div>

        {/* ── Spacer ──────────────────────────────────────────────────── */}
        <div style={{ flex: 1 }} />

        {/* ── Theme Toggle ────────────────────────────────────────────── */}
        <button
          id="theme-toggle"
          onClick={onToggleTheme}
          className="btn-icon"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>

        {/* ── Analyze Button ──────────────────────────────────────────── */}
        <button
          id="analyze-btn"
          onClick={onAnalyze}
          disabled={loading}
          className="btn-primary"
          style={{ minWidth: '136px', justifyContent: 'center' }}
        >
          {loading ? (
            <>
              <SpinIcon />
              Analyzing
            </>
          ) : (
            <>
              <RunIcon />
              Analyze Code
            </>
          )}
        </button>
      </div>

      {/* Accent line */}
      <div className="header-accent" />
    </header>
  );
};

/* ── SVG Icons ──────────────────────────────────────────────────────────── */

const LogoMark = () => (
  <div style={{
    width: '30px',
    height: '30px',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, var(--accent) 0%, #ff8c00 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 10px var(--accent-glow)',
    flexShrink: 0,
  }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
        stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

const RunIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z"/>
  </svg>
);

const SpinIcon = () => (
  <svg
    width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5"
    style={{ animation: 'spin 0.75s linear infinite' }}
  >
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const SunIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

export default Header;
