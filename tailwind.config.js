/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7f5',
          100: '#b3e8e2',
          200: '#80d9cf',
          300: '#4dcabc',
          400: '#26bfb0',
          500: '#00b4a3',
          600: '#009d8e',
          700: '#008275',
          800: '#00675d',
          900: '#004d45',
        },
        secondary: {
          50: '#fff8e6',
          100: '#ffedb3',
          200: '#ffe280',
          300: '#ffd74d',
          400: '#ffce26',
          500: '#ffc500',
          600: '#e0ae00',
          700: '#b88f00',
          800: '#906f00',
          900: '#684f00',
        },
        accent: {
          50: '#fff0e6',
          100: '#ffd4b3',
          200: '#ffb880',
          300: '#ff9c4d',
          400: '#ff8826',
          500: '#ff7400',
          600: '#e06500',
          700: '#b85200',
          800: '#904000',
          900: '#682e00',
        },
        success: { 50: '#e8f5e9', 500: '#4caf50', 700: '#388e3c' },
        warning: { 50: '#fffde7', 500: '#ffeb3b', 700: '#f9a825' },
        error:   { 50: '#ffebee', 500: '#f44336', 700: '#d32f2f' },
        neutral: {
          50: '#fafafa', 100: '#f5f5f5', 200: '#eeeeee', 300: '#e0e0e0',
          400: '#bdbdbd', 500: '#9e9e9e', 600: '#757575', 700: '#616161',
          800: '#424242', 900: '#212121',
        },
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 24px rgba(0,0,0,0.14)',
        nav: '0 -2px 16px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
