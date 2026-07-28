/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        twin: {
          darkteal: '#08484B',
          teal: '#008779',
          lightteal: '#E6F4F1',
          mint: '#D1EBE5',
          darkbg: '#0F2628',
          cardbg: '#F5FAF9',
          border: '#E2ECE9',
          textDark: '#1E293B',
          textMuted: '#64748B',
          warningBg: '#FFF8E6',
          warningText: '#B45309',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
