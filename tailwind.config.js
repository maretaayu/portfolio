/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "976px",
      xl: "1440px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["Merriweather", "serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#7C55D4",
          hover: "#6A43C2",
          soft: "#F0EAFC",
          light: "#B9A0F2",
        },
        night: "#0C0A12",
        canvas: "#F4F3F6",
        accent: "#374060",
        lightPink: "#FFEDFB",
        lightRed: "#FBEAEA",
        accentDark: "#0E183B",
        ink: "#333333",
        subtle: "#FAFAFA",
        border: "#E5E5E5",
        invert: "#ffffff",
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
};
