/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#020B18',
        terminal: '#050F1E',
        panel: '#071525',
        border: '#0A2540',
        cyan: {
          glow: '#00E5FF',
          dim: '#00B8CC',
          ghost: '#003D4D',
        },
        threat: {
          verylow: '#00FF88',
          low: '#00E5FF',
          moderate: '#FFD700',
          high: '#FF6B35',
          critical: '#FF0040',
        },
        text: {
          primary: '#E8F4FD',
          secondary: '#8BAAC4',
          terminal: '#00FF88',
          classified: '#FF0040',
        },
      },
      fontFamily: {
        display: ['Rajdhani', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        blink: 'blink 1.2s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
      },
    },
  },
  plugins: [],
};
