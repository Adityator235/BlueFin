import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#1A3C2A',
        secondary: '#2D6A4F',
        accent: '#D4A017',
        background: '#FFF7ED',
        foreground: '#0F172A',
        muted: '#F5F9F6',
        border: '#E2EDE6',
        destructive: '#DC2626',
        ring: '#1A3C2A',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        'open-sans': ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config