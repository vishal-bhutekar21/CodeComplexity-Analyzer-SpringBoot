import React, { useState, useEffect } from 'react';

const STEPS = [
  'Parsing syntax tree',
  'Detecting loop structures',
  'Identifying DSA patterns',
  'Computing Big-O bounds',
  'Generating suggestions',
];

const LoadingSpinner: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    // Simulate realistic analysis progress
    let current = 0;
    const tick = () => {
      setProgress((prev) => {
        if (prev >= 94) return prev;
        // Fast at start, decelerates toward end
        const increment = Math.max(0.4, (94 - prev) * 0.045 + Math.random() * 1.2);
        const next = Math.min(94, prev + increment);
        current = next;
        return next;
      });
    };

    const progressTimer = setInterval(tick, 80);

    // Step transitions tied roughly to progress milestones
    const stepTimers = [
      setTimeout(() => setStepIndex(1), 450),
      setTimeout(() => setStepIndex(2), 900),
      setTimeout(() => setStepIndex(3), 1350),
      setTimeout(() => setStepIndex(4), 1800),
    ];

    return () => {
      clearInterval(progressTimer);
      stepTimers.forEach(clearTimeout);
    };
  }, []);

  const displayProgress = Math.round(progress);

  return (
    <div
      id="loading-spinner"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '28px',
        padding: '52px 32px',
        animation: 'fadeIn 0.3s ease',
      }}
    >
      {/* Animated Logo */}
      <div style={{ position: 'relative' }}>
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, var(--accent) 0%, #ff8c00 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 28px var(--accent-glow)',
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {/* Pulsing ring */}
        <div style={{
          position: 'absolute',
          inset: '-4px',
          borderRadius: '18px',
          border: '2px solid var(--accent)',
          opacity: 0.3,
          animation: 'pulse 1.5s ease-in-out infinite',
        }} />
      </div>

      {/* Progress section */}
      <div style={{ width: '100%', maxWidth: '280px', display: 'flex', flexDirection: 'column', gap: '12px' }}>

        {/* Label row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>
            {STEPS[stepIndex]}
          </span>
          <span style={{
            fontSize: '13px',
            fontWeight: '700',
            color: 'var(--accent)',
            fontFamily: "'JetBrains Mono', monospace",
            minWidth: '40px',
            textAlign: 'right',
          }}>
            {displayProgress}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step dots */}
        <div style={{ display: 'flex', gap: '6px', paddingTop: '4px' }}>
          {STEPS.map((step, i) => (
            <div
              key={step}
              title={step}
              style={{
                flex: 1,
                height: '3px',
                borderRadius: '99px',
                background: i <= stepIndex ? 'var(--accent)' : 'var(--border-base)',
                transition: 'background 0.4s ease',
                opacity: i < stepIndex ? 0.5 : 1,
              }}
            />
          ))}
        </div>
      </div>

      {/* Step list */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '7px',
        width: '100%',
        maxWidth: '280px',
      }}>
        {STEPS.map((step, i) => {
          const done    = i < stepIndex;
          const active  = i === stepIndex;
          const pending = i > stepIndex;
          return (
            <div
              key={step}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                opacity: pending ? 0.3 : 1,
                transition: 'opacity 0.3s ease',
              }}
            >
              {/* Icon */}
              <div style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                border: done ? 'none' : `1px solid ${active ? 'var(--accent)' : 'var(--border-base)'}`,
                background: done ? 'var(--green)' : active ? 'var(--accent-dim)' : 'transparent',
              }}>
                {done ? (
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : active ? (
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent)', animation: 'pulse 1s ease infinite' }} />
                ) : null}
              </div>
              {/* Label */}
              <span style={{
                fontSize: '12px',
                fontWeight: active ? '600' : '400',
                color: done ? 'var(--text-tertiary)' : active ? 'var(--text-primary)' : 'var(--text-tertiary)',
                textDecoration: done ? 'line-through' : 'none',
              }}>
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LoadingSpinner;
