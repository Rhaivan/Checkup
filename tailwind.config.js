/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#1a453b', 600: '#2d6b5b', 700: '#235a4d' },
        ink: '#13251f',
        lime: '#c8f169',
        cream: '#f7f5ef',
        mint: '#eef6d9',
        line: '#e6e2d6',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        shine: { '0%': { transform: 'translateX(-120%) skewX(-20deg)' }, '100%': { transform: 'translateX(220%) skewX(-20deg)' } },
        ring: { '0%': { boxShadow: '0 0 0 0 rgba(200,241,105,.55)' }, '100%': { boxShadow: '0 0 0 16px rgba(200,241,105,0)' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        ring: 'ring 2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
