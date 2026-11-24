/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0072BC',
          deep: '#0B3D91',
          red: '#D21F26',
          steel: '#C0C5CE',
          dark: '#121212',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'steel-sheen': 'linear-gradient(135deg, #f4f5f7 0%, #C0C5CE 45%, #eef0f3 55%, #aeb4bf 100%)',
        'brand-sweep': 'linear-gradient(120deg, #0B3D91 0%, #0072BC 60%, #D21F26 140%)',
      },
      boxShadow: {
        deep: '0 30px 60px -20px rgba(11, 61, 145, 0.45), 0 18px 36px -18px rgba(0, 0, 0, 0.5)',
        glow: '0 0 0 1px rgba(0, 114, 188, 0.45), 0 18px 50px -10px rgba(0, 114, 188, 0.6)',
        'glow-red': '0 0 0 1px rgba(210, 31, 38, 0.45), 0 18px 50px -10px rgba(210, 31, 38, 0.55)',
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
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        shine: 'shine 7s linear infinite',
      },
    },
  },
  plugins: [],
};
