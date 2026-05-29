/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        bg: {
          base:    '#0f0f12',
          surface: '#17171d',
          card:    '#1e1e27',
          overlay: '#26263300',
        },
        brand: {
          DEFAULT: '#7c6af5',
          light:   '#a594f9',
          dark:    '#5a4bd1',
        },
        accent: {
          teal:   '#2dd4bf',
          amber:  '#fbbf24',
          coral:  '#f87171',
          green:  '#34d399',
        },
        border: {
          subtle: 'rgba(255,255,255,0.07)',
          base:   'rgba(255,255,255,0.12)',
          strong: 'rgba(255,255,255,0.20)',
        },
        ink: {
          DEFAULT: '#e8e6f0',
          muted:   '#8b8a99',
          faint:   '#5a5968',
        },
      },
      borderRadius: {
        xs: '4px', sm: '6px', md: '10px', lg: '14px', xl: '20px',
      },
      animation: {
        'fade-in':    'fadeIn 0.2s ease-out',
        'slide-up':   'slideUp 0.25s ease-out',
        'pulse-dot':  'pulseDot 1.4s ease-in-out infinite',
        'shimmer':    'shimmer 1.8s infinite',
        'fetch-bar':  'fetchBar 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:   { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:  { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseDot: { '0%,80%,100%': { opacity: '0.2' }, '40%': { opacity: '1' } },
        shimmer:  { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        fetchBar: { '0%': { width: '0%', marginLeft: '0%' }, '50%': { width: '60%', marginLeft: '20%' }, '100%': { width: '0%', marginLeft: '100%' } },
      },
    },
  },
  plugins: [],
}
