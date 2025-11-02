/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dashboard: "#0f172a",     // bg-slate-900
        card: "rgba(15,23,42,0.6)",
      },
    },
  },
  plugins: [],
};
