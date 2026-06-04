/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#0038FF',
          red:  '#D10000',
          sky:  '#32C5FF',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #0038FF, #0080FF, #32C5FF)',
        'gradient-luxe':  'linear-gradient(180deg, #080814, #111130)',
      },
      boxShadow: {
        luxe: '0 30px 80px -20px rgba(0,56,255,0.35)',
        glow: '0 0 60px rgba(50,197,255,0.4)',
      },
      animation: {
        float:       'float 6s ease-in-out infinite',
        'pulse-ring':'pulseRing 2s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-up':   'fadeUp 0.8s ease-out both',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        pulseRing: {
          '0%':   { boxShadow: '0 0 0 0 rgba(37,211,102,0.7)' },
          '70%':  { boxShadow: '0 0 0 22px transparent' },
          '100%': { boxShadow: '0 0 0 0 transparent' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
