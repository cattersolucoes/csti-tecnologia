module.exports = {
  content: ['./public/**/*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#041524',
          900: '#07223B',
          800: '#00385D',
          700: '#004B7B',
        },
        electric: {
          400: '#33B8F2',
          500: '#00A0E6',
          600: '#0082BD',
        },
        brandlime: {
          400: '#93C020',
          500: '#7CC100',
          600: '#659E00',
        },
      },
      opacity: {
        15: '0.15',
      },
    },
  },
};
