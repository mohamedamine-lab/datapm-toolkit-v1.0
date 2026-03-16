import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          base: '#060B18',
          surface: '#0D1424',
          elevated: '#141D2E',
          border: '#1E2D45',
          'border-bright': '#2A3F5F',
          accent: '#5B7FFF',
          'accent-bright': '#7B9FFF',
          text: '#F0F4FF',
          muted: '#8899BB',
          tertiary: '#506080',
          success: '#00D084',
          warning: '#FFB547',
          error: '#FF5B5B',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Plus Jakarta Sans', 'sans-serif'],
        body: ['var(--font-body)', 'Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['4rem', { lineHeight: '1.05', fontWeight: '800' }],
        'display-sm': ['3rem', { lineHeight: '1.08', fontWeight: '800' }],
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
