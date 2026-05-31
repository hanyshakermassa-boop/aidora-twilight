/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/views/**/*.twig',
    './src/assets/js/**/*.js',
    './node_modules/@salla.sa/twilight-tailwind-theme/safe-list-css.txt',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D2137',
          dark: '#091829',
          light: '#163351',
          50: '#E8EDF2',
        },
        teal: {
          DEFAULT: '#00B4D8',
          dark: '#0096C7',
          light: '#48CAE4',
          50: '#E0F7FB',
        },
        aidora: {
          primary: '#0D2137',
          secondary: '#00B4D8',
          accent: '#0096C7',
          bg: '#F8FAFB',
          text: '#1A1A2E',
          muted: '#6B7280',
          border: '#E5E9ED',
        },
      },
      fontFamily: {
        arabic: ['DINNextLTArabic', 'Dubai', 'Tahoma', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 16px rgba(13, 33, 55, 0.08)',
        'card-hover': '0 8px 32px rgba(13, 33, 55, 0.15)',
        'btn': '0 4px 14px rgba(0, 180, 216, 0.35)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
};
