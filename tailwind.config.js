/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        script: ['Great Vibes', 'cursive'],
        display: ['Cinzel Decorative', 'Playfair Display', 'serif'],
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Lato', 'sans-serif'],
      },
      colors: {
        // Indian Hindu wedding palette
        cream: '#FFF5EF',          // warm ivory (jasmine/mogra)
        gold: '#c8a84b',           // traditional gold
        'gold-lt': '#f0d68c',      // light gold / haldi
        'gold-dk': '#9c7a28',      // deep gold
        blush: '#fde8da',          // soft rose
        'deep': '#150010',         // deep maroon night
        'warm': '#3A0E1A',         // deep crimson-warm text
        crimson: '#9B1B30',        // wedding red
        saffron: '#E07820',        // saffron / turmeric orange
        haldi: '#F0BE30',          // haldi / turmeric yellow
        marigold: '#E8600A',       // marigold orange
        mehendi: '#2E5040',        // mehendi / mango leaf green
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'count-flip': 'countFlip 0.4s ease',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(155,27,48,0.35)' },
          '50%': { boxShadow: '0 0 0 14px rgba(155,27,48,0)' },
        },
        countFlip: {
          '0%': { opacity: 0, transform: 'translateY(-12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}

