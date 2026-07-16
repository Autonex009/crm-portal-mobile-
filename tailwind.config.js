/** @type {import('tailwindcss').Config} */
const withAlpha = (variable) => `rgb(var(${variable}) / <alpha-value>)`;

module.exports = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/screens/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        // "Indigo & Slate" tokens — resolved from CSS variables in global.css
        // so they adapt to light/dark automatically. See src/global.css.
        canvas: withAlpha('--color-canvas'),
        surface: withAlpha('--color-surface'),
        'surface-2': withAlpha('--color-surface-2'),
        chip: withAlpha('--color-chip'),
        ink: withAlpha('--color-ink'),
        'ink-2': withAlpha('--color-ink-2'),
        sub: withAlpha('--color-sub'),
        muted: withAlpha('--color-muted'),
        faint: withAlpha('--color-faint'),
        divider: withAlpha('--color-divider'),
        border: withAlpha('--color-border'),
        track: withAlpha('--color-track'),
        primary: withAlpha('--color-primary'),
        'primary-fg': withAlpha('--color-primary-fg'),
        accent: withAlpha('--color-accent'),
        feature: withAlpha('--color-feature'),
        danger: withAlpha('--color-danger'),
        'danger-border': withAlpha('--color-danger-border'),
        success: withAlpha('--color-success'),
      },
      borderRadius: {
        '4xl': '28px',
      },
    },
  },
  plugins: [],
};
