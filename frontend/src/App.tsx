import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import CodeEditor from './components/CodeEditor';
import AnalysisPanel from './components/AnalysisPanel';
import { analyzeCode } from './api/analyzerApi';
import type { AnalysisState, Language } from './types/analysis';

type Theme = 'dark' | 'light';

const App: React.FC = () => {
  const [theme, setTheme]     = useState<Theme>('dark');
  const [language, setLanguage] = useState<Language>('java');
  const [code, setCode]         = useState<string>('');
  const [state, setState]       = useState<AnalysisState>({
    result: null,
    loading: false,
    error: null,
  });

  const toggleTheme = () => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setCode('');
    setState({ result: null, loading: false, error: null });
  };

  const handleAnalyze = useCallback(async () => {
    if (!code.trim()) {
      setState((s) => ({ ...s, error: 'Please enter some code to analyze.' }));
      return;
    }
    setState({ result: null, loading: true, error: null });
    try {
      const result = await analyzeCode({ language, code });
      setState({ result, loading: false, error: null });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Could not connect to the backend. Is Spring Boot running on port 8080?';
      setState({ result: null, loading: false, error: message });
    }
  }, [language, code]);

  return (
    <div
      id="app-root"
      data-theme={theme}
      style={{
        minHeight: '100vh',
        background: 'var(--bg-base)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header
        language={language}
        theme={theme}
        onLanguageChange={handleLanguageChange}
        onAnalyze={handleAnalyze}
        onToggleTheme={toggleTheme}
        loading={state.loading}
      />

      <main
        id="main-layout"
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 440px',
          height: 'calc(100vh - 57px)',
          overflow: 'hidden',
        }}
      >
        {/* Left: Code Editor */}
        <div
          id="editor-pane"
          style={{
            height: '100%',
            overflow: 'hidden',
            borderRight: '1px solid var(--border-base)',
          }}
        >
          <CodeEditor code={code} language={language} theme={theme} onChange={setCode} />
        </div>

        {/* Right: Analysis Panel */}
        <div
          id="analysis-pane"
          style={{
            height: '100%',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg-base)',
          }}
        >
          {/* Pane header */}
          <div style={{
            padding: '10px 16px',
            background: 'var(--bg-surface)',
            borderBottom: '1px solid var(--border-base)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Analysis Output
            </span>
            {state.result && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--green)' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
                Complete
              </span>
            )}
          </div>

          {/* Scrollable results */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '14px' }}>
            <AnalysisPanel result={state.result} loading={state.loading} error={state.error} />
          </div>
        </div>
      </main>

      {/* Status bar */}
      <footer style={{
        height: '24px',
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-dim)',
        display: 'flex',
        alignItems: 'center',
        paddingInline: '16px',
        gap: '12px',
        fontSize: '11px',
        color: 'var(--text-tertiary)',
        fontFamily: "'JetBrains Mono', monospace",
        flexShrink: 0,
      }}>
        <span>CodeComplexity Analyzer v1.0</span>
        <span style={{ opacity: 0.4 }}>|</span>
        <span>Rule-Based Static Analysis</span>
        <span style={{ marginLeft: 'auto' }}>
          {language === 'java' ? 'Java · JavaParser AST' : 'C++ · Regex Engine'}
        </span>
      </footer>
    </div>
  );
};

export default App;
