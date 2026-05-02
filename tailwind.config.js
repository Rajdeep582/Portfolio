/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#030014',
        deep: {
          900: '#050816',
          800: '#0a1128',
          700: '#0f172a',
          600: '#1a2744',
          500: '#233554',
        },
        gold: {
          DEFAULT: '#c9a96e',
          light: '#e8d5a3',
          dim: '#8b7340',
        },
        steel: {
          DEFAULT: '#8892b0',
          light: '#a8b2d1',
          dark: '#495670',
        },
        sakura: {
          DEFAULT: '#ffb7c5',
          light: '#ffd6de',
          dark: '#e89aaa',
        },
        mint: {
          DEFAULT: '#64ffda',
          dim: '#44c9a8',
        },
        neon: {
          blue: '#00d4ff',
          purple: '#8b5cf6',
          cyan: '#06ffa5',
          pink: '#ff0080',
        },
        dark: {
          900: '#030712',
          800: '#0a0f1e',
          700: '#0d1526',
          600: '#111827',
          500: '#1f2937',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 6s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 3s linear infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow': {
          from: { 'box-shadow': '0 0 20px rgba(201,169,110,0.2), 0 0 40px rgba(201,169,110,0.1)' },
          to: { 'box-shadow': '0 0 40px rgba(201,169,110,0.4), 0 0 80px rgba(201,169,110,0.2)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'breathe': {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 0.8 },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201, 169, 110, 0.3)',
        'gold-lg': '0 0 40px rgba(201, 169, 110, 0.4)',
        'mint': '0 0 20px rgba(100, 255, 218, 0.3)',
        'sakura': '0 0 20px rgba(255, 183, 197, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
    },
  },
  plugins: [],
}
