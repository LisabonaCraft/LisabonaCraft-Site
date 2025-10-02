/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#DAA520",
        ink: {
          DEFAULT: "#111111",
          light: "#333333"
        }
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      boxShadow: {
        soft: "0 6px 24px rgba(0,0,0,0.06)"
      }
    },
  },
  plugins: [],
};
