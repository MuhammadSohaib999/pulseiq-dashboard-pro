/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-bg)',
        accent: '#2563EB',
        surface: 'var(--color-surface)',
        success: '#1D9E75',
        danger: '#E24B4A',
        warning: '#EF9F27',
        border: 'var(--color-border)',
        textPrimary: 'var(--color-text)',
        textSecondary: 'var(--color-text-secondary)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'max': '16px',
      }
    },
  },
  plugins: [],
}
