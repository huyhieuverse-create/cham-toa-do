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
        primary: '#328E1F',      // Primary Leaf Green
        primaryDark: '#0D5107',  // Deep Forest Green
        accent: '#0D5107',       // Hover / deep accents
        accentLight: '#92CF83',  // Sage (use on dark/green surfaces; on cream use primary)
      },
      fontFamily: {
        serif: ['"DFVN Le Petit Cochon"', '"Be Vietnam Pro"', 'sans-serif'],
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
