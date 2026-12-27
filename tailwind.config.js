export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: '#05070f', 2: '#0b0f1a' },
      },
      borderColor: { DEFAULT: 'rgba(148, 163, 184, 0.14)' },
    },
  },
  plugins: [],
}
