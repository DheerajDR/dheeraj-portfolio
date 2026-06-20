/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0d1117',
          900: '#111827',
          800: '#182233',
          100: '#f5f7fb',
        },
        accent: {
          teal: '#2dd4bf',
          amber: '#fbbf24',
          blue: '#38bdf8',
        },
      },
      boxShadow: {
        glow: '0 0 30px rgba(45, 212, 191, 0.16)',
      },
    },
  },
  plugins: [],
};
