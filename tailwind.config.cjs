module.exports = {
  content: ['./public/**/*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#040B16',
          900: '#071326',
          800: '#0D213F',
          700: '#14315A',
        },
        electric: {
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
        },
      },
      opacity: {
        15: '0.15',
      },
    },
  },
};
