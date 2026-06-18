import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#0EA5E9',
          hover: '#0284C7',
          dark: '#0369A1',
        },
        'bg-secondary': '#F0F9FF',
        'bg-tertiary': '#E0F2FE',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        'temp-cold': '#3B82F6',
        'temp-hot': '#EF4444',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
