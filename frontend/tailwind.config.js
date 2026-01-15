/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          "very-light": "#EAF6FF",
          soft: "#BEE3F8",
          sky: "#90CDF4",
          primary: "#63B3ED",
          deep: "#3182CE",
          strong: "#2B6CB0",
        },
        gray: {
          light: "#F7FAFC",
          soft: "#EDF2F7",
          medium: "#CBD5E0",
          neutral: "#A0AEC0",
          dark: "#2D3748",
          black: "#1A202C",
        },
      },
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
