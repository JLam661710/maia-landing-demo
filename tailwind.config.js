/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          0: '#050505',
          1: '#0F1012',
          2: '#131414',
        },
        text: {
          primary: '#F3F3F3',
          secondary: 'rgba(243,243,243,0.72)',
          tertiary: 'rgba(243,243,243,0.50)',
        },
        border: {
          1: 'rgba(255,255,255,0.12)',
          2: 'rgba(255,255,255,0.08)',
        },
        accent: {
          olive: '#5E6230',
          navy: '#262F52',
          copper: '#714A2A',
          gold: '#F0C713',
          sky: '#2F4E67',
          steel: '#A3A8B2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        '1': '0 8px 24px rgba(0,0,0,0.40)',
        '2': '0 16px 48px rgba(0,0,0,0.55)',
      },
      borderRadius: {
        'card': '12px',
        'lg-card': '16px',
      },
      transitionTimingFunction: {
        'motion-fast': 'ease-out',
        'motion-normal': 'cubic-bezier(0.2,0.8,0.2,1)',
        'motion-slow': 'ease-in-out',
      },
      transitionDuration: {
        'fast': '120ms',
        'normal': '220ms',
        'slow': '420ms',
      },
    },
  },
  plugins: [],
}
