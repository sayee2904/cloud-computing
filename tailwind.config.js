/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // 👈 Enables class-based dark mode
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#4f46e5', // indigo-600 (light theme accent)
          dark: '#7c3aed',  // violet-600 (dark theme accent)
        },
        background: {
          light: '#f9fafb',
          dark: '#0e0e12',
        },
        card: {
          light: '#ffffff',
          dark: '#1b1b2f',
        },
      },

      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },

      // 🔮 Gradients and glass effects
      backgroundImage: {
        'gradient-radial':
          'radial-gradient(circle at 30% 30%, #1b1b2f, #0e0e12 80%)',
        'gradient-glow':
          'linear-gradient(to right, rgba(139,92,246,0.4), rgba(99,102,241,0.4), rgba(59,130,246,0.4))',
      },

      backdropBlur: {
        xs: '2px',
      },

      boxShadow: {
        glow: '0 0 25px rgba(139, 92, 246, 0.4)',
      },

      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [],
};
