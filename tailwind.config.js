/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        crown: {
          background: "#0A0E1A", // Deep Midnight Blue
          gold: "#D4AF37",       // Royal Gold
          surface: "#1F2937",    // Slate Gray
          text: "#E5E7EB",       // Off-White
          subtext: "#9CA3AF",    // Gray
        }
      }
    },
  },
  plugins: [],
};