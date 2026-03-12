/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#1A1A2E", light: "#2D2D4A" },
        accent: { DEFAULT: "#E94560", light: "#FF6B81" },
        blue: { DEFAULT: "#0F3460", light: "#1A4A8A" },
        surface: "#F5F5F5",
      },
      fontFamily: {
        sans: ["Inter"],
        bold: ["Inter-Bold"],
        medium: ["Inter-Medium"],
      },
    },
  },
  plugins: [],
};
