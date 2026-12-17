// Tailwind sozlamalari (CDN uchun). Ranglar logotipdan olingan.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0c0f0d', 800: '#161a17', 700: '#232825', 500: '#5b625d' },
        volt: { DEFAULT: '#c4f82a', 600: '#a3d916', 50: '#f6fde3' },
        paper: '#f3f4f0'
      },
      fontFamily: {
        display: ['Unbounded', 'Manrope', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif']
      },
      boxShadow: { soft: '0 18px 40px -18px rgba(12,15,13,.28)' }
    }
  }
};
