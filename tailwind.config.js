const withMT = require('@material-tailwind/react/utils/withMT');

module.exports = withMT({
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    require.resolve('react-widgets/styles.css'),
  ],
  theme: {
    borderWidth: {
      DEFAULT: '1px',
      0: '0',
      2: '2px',
      3: '3px',
      4: '4px',
      6: '6px',
      8: '8px',
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        'light-gray': {
          50: '#EDEDED',
          100: '#C5BBBB',
          150: '#D9D9D9',
          200: '#B9B5B5',
          250: '#EDEAEA',
          300: '#A0A8BB',
          // #d5d5d5
        },
        'sub-primary': {
          50: '#54595E',
          100: '#D5E6FB',
          150: '#88ACDD',
          200: '#D6E6FB',
          250: '#9DB9DE',
        },
        green: {
          100: '#5CAF5F',
          200: '#43A047',
        },
        'primary-alert': {
          100: '#A41616',
          200: '#E00000',
        },
        'dark-primary': {
          50: '#495877',
          100: '#304064',
          200: '#272F4A',
        },
        'dark-primary-disabled': {
          50: '#606A81',
          100: '#CFCFCF',
          150: '#77828F',
        },
        'dark-primary-text-disabled': {
          100: '#BEBEBE',
        },
        'primary-alert-hover': {
          50: '#DCEFF8',
          100: '#830909',
        },
        'primary-alert-disabled': {
          100: '#9F6060',
        },
        'primary-dark-hover': {
          100: '#11295F',
        },
        'white-disabled': {
          50: '#DCD6D6',
          100: '#C3D8E3',
        },
        primary: {
          100: '#2F80ED',
          150: '#3080ed33',
          200: '#3080ED',
        },
        'primary-hover': {
          100: '#125ABB',
        },
        'primary-disabled': {
          50: '#B4B4B4',
          100: '#698BB9',
        },
        'border-default': {
          50: '#6B737A',
        },
        'status-focus': {
          50: '#1A73E8',
        },
        'favourites-text': {
          100: '#00A3FF',
        },
        'favourites-bg': {
          100: '#CCEDFF',
        },
        'notice-text': {
          100: '#F00',
        },
        'notice-bg': {
          100: '#FFDCDC',
        },
        'gradient-post-title': 'rgba(213, 230, 251, 0.00)',
      },
      width: {
        1725: '107.8rem',
      },
      maxWidth: {
        805: '805px',
      },
      padding: {
        '86px': '86px',
        '60px': '60px',
      },
      inset: {
        '60px': '60px',
      },
      fontSize: {
        xxs: '0.75rem',
      },
    },
  },

  plugins: [],
});
