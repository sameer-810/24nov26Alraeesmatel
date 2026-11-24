/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0F4CC8',
          bright: '#1A6BFF',
          deep: '#0B2A5B',
          red: '#E11D2E',
          steel: '#C0C5CE',
          dark: '#0A0A0A',
        },
        navy: {
          DEFAULT: '#050D1F',
          midnight: '#0A1A3A',
          royal: '#0B2A5B',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C766',
          deep: '#C9A227',
          pale: '#F5D67B',
        },
        chrome: {
          DEFAULT: '#E8EBEF',
          light: '#F5F7FA',
        },
        ivory: '#FAFAF8',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        luxe: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'steel-sheen': 'linear-gradient(135deg, #F8FAFC, #CBD5E1, #94A3B8, #E2E8F0)',
        'gold-sheen': 'linear-gradient(135deg, #D4AF37 0%, #F5D67B 50%, #C9A227 100%)',
      },
      boxShadow: {
        deep: '0 30px 60px -20px rgba(5, 13, 31, 0.55), 0 18px 36px -18px rgba(0, 0, 0, 0.5)',
        card: '0 20px 40px rgba(0, 0, 0, 0.12)',
        glow: '0 0 0 1px rgba(212, 175, 55, 0.55), 0 22px 50px -12px rgba(212, 175, 55, 0.45)',
        'glow-blue': '0 0 0 1px rgba(26, 107, 255, 0.45), 0 18px 50px -10px rgba(15, 76, 200, 0.6)',
        'glow-red': '0 0 0 1px rgba(225, 29, 46, 0.45), 0 18px 50px -10px rgba(225, 29, 46, 0.55)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shine: {
          from: { backgroundPosition: '200% center' },
          to: { backgroundPosition: '-200% center' },
        },
        'gold-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.9' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        shine: 'shine 7s linear infinite',
        shimmer: 'shine 9s linear infinite',
        'gold-ring': 'gold-ring 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
};
