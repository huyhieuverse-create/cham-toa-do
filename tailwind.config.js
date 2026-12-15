/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // [CTĐ26] BND palette — tweak brand colours here only
        ink: '#1F291F',          // Neutral Charcoal (body)
        meta: '#4A594A',         // Neutral Charcoal soft (metadata)
        beige: '#F5F8EC',        // Warm Cream canvas
        beige2: '#F4F8E8',       // Warm Cream surface (alt)
        cream2: '#F4F8E8',       // Light pill surface alt
        line: '#D9E5C4',         // Sage tint border (#92CF83 @ ~25% on cream)
        sage: '#92CF83',         // Soft Sage / Mint highlight
        primary: '#1F6B12',      // Accessible leaf green (WCAG AA w/ white + cream) — filled buttons, active chips, badges, labels
        primaryAccessible: '#1F6B12',
        leaf: '#328E1F',         // Decorative leaf green only (large icons, dots, borders)
        primaryDark: '#0D5107',  // Deep Forest Green
        accent: '#0D5107',       // Hover / deep accents
        accentLight: '#92CF83',  // Sage (use on dark/green surfaces; on cream use primary)
      },
      fontFamily: {
        // `serif` intentionally maps to the clean sans stack: small UI/card titles use font-serif classes
        // and must stay crisp sans (Be Vietnam Pro). Large display headings (>=24px) use `brand`.
        serif: ['"Be Vietnam Pro"', '"Plus Jakarta Sans"', 'sans-serif'],
        brand: ['"DFVN Le Petit Cochon"', '"Be Vietnam Pro"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,81,7,0.05)',
        lift: '0 12px 32px rgba(13,81,7,0.14)',
      },
    },
  },
  plugins: [],
};
