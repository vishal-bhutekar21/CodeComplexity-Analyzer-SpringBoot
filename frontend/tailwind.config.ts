/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lc: {
          bg:         '#1a1a1a',
          panel:      '#282828',
          card:       '#1f1f1f',
          border:     '#3e3e3e',
          orange:     '#ffa116',
          'orange-dim':'#cc8010',
          green:      '#00b8a3',
          red:        '#ef4743',
          yellow:     '#ffb800',
          blue:       '#4f9eed',
          text:       '#eff1f6',
          muted:      '#8d8d8d',
          header:     '#1a1a1a',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in':    'fadeIn 0.3s ease-in-out',
        'slide-up':   'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
