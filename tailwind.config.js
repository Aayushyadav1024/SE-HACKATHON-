/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          500: '#14b8a6', // Teal
          600: '#0d9488', // Deep Teal
          700: '#0f766e',
        },
        secondary: {
          50: '#f0f9ff',
          100: '#e0f2fe', // Soft Blue
          200: '#bae6fd',
          500: '#0ea5e9', // Blue
          600: '#0284c7', // Sky Deep
        },
        accent: {
          teal: '#14b8a6',
          sky: '#0ea5e9',
        },
        dark: {
          bg: '#0f172a',    // Dark Slate Background
          card: '#1e293b',  // Dark Slate Card
          text: '#f8fafc',
          muted: '#94a3b8'
        },
        light: {
          bg: '#f8fafc',    // Pure light background
          card: '#ffffff',  // Card background
          text: '#0f172a',
          muted: '#64748b'
        }
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem'
      }
    },
  },
  plugins: [],
}
