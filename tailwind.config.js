/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0F',
        graphite: {
          900: '#0F1016',
          800: '#111217',
          700: '#1A1C22',
          600: '#222530'
        },
        performance: {
          red: '#E10600'
        },
        metal: {
          100: '#E8E9ED',
          200: '#C9CCD6',
          300: '#A7ACBC'
        }
      },
      boxShadow: {
        redGlow: '0 0 0 1px rgba(225,6,0,0.55), 0 0 22px rgba(225,6,0,0.18)',
        redGlowSoft: '0 0 18px rgba(225,6,0,0.12)',
        panel: '0 18px 55px rgba(0,0,0,0.55)'
      },
      borderRadius: {
        sm2: '4px'
      },
      keyframes: {
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 0 1px rgba(225,6,0,0.45), 0 0 16px rgba(225,6,0,0.12)' },
          '50%': { boxShadow: '0 0 0 1px rgba(225,6,0,0.75), 0 0 28px rgba(225,6,0,0.20)' }
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' }
        }
      },
      animation: {
        pulseRed: 'pulseRed 2.4s ease-in-out infinite',
        sheen: 'sheen 1.4s ease-in-out'
      }
    }
  },
  plugins: []
};
