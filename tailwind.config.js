/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './pricing/index.html'],
  theme: {
    extend: {
      // Shared design tokens live in src/site.css.
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        fgmuted: 'var(--fg-muted)',
        accent: 'var(--accent)',
        accentmuted: 'var(--accent-muted)',
        hairline: 'var(--border)',
      },
      fontFamily: {
        // Body/UI uses the platform system font.
        sans: ['system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Noto Sans TC"', 'sans-serif'],
        // Brand wordmark + headings (serif, editorial feel).
        brand: ['"Crimson Pro"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
