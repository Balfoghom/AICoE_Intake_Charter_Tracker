/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "#F8FAFC",
          card: "#FFFFFF",
          charcoal: "#1F2937",
          slate: "#111827",
          blue: "#3B82F6",
          lavender: "#8B5CF6",
          lavenderLight: "#F3F0FF",
          border: "#E5E7EB"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: []
};
