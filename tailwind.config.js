/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // All colours are CSS variables so `.tone-tint` / `.tone-deep` bands can re-map them.
      colors: {
        paper: 'var(--paper)',
        surface: 'var(--surface)',
        tint: 'var(--tint)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        rule: 'var(--rule)',
        accent: 'var(--accent)',
        'accent-soft': 'var(--accent-soft)',
        'on-accent': 'var(--on-accent)',
        spark: 'var(--spark)',
        'spark-soft': 'var(--spark-soft)',
        deep: 'var(--deep)',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        sm: ['0.875rem', { lineHeight: '1.5' }],
        base: ['1.0625rem', { lineHeight: '1.65' }],
        lg: ['1.25rem', { lineHeight: '1.5' }],
        xl: ['1.5rem', { lineHeight: '1.35' }],
        '2xl': ['1.875rem', { lineHeight: '1.25' }],
        h2: ['clamp(2.1rem, 1.4rem + 2.6vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
        figure: ['clamp(2.5rem, 1.8rem + 2.2vw, 3.5rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
        display: ['clamp(2.75rem, 1.4rem + 4.6vw, 5rem)', { lineHeight: '0.98', letterSpacing: '-0.045em' }],
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 150ms ease-out',
      },
    },
  },
  plugins: [],
}
