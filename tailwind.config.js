/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(220, 70%, 55%)",
          50: "hsl(220, 90%, 95%)",
          100: "hsl(220, 75%, 90%)",
          200: "hsl(220, 70%, 85%)",
          300: "hsl(220, 65%, 75%)",
          400: "hsl(220, 60%, 65%)",
          500: "hsl(220, 70%, 55%)",
          600: "hsl(220, 75%, 45%)",
          700: "hsl(220, 80%, 35%)",
          800: "hsl(220, 85%, 25%)",
          900: "hsl(220, 90%, 15%)",
        },
        dark: {
          DEFAULT: "#0e1111",
          50: "#161b1d",
          100: "#1e2527",
          200: "#2c3436",
          300: "#3a4143",
          400: "#4c5456",
          500: "#5c6466",
          600: "#6c7476",
          700: "#8c9496",
          800: "#a8b0b2",
          900: "#e0e2e3",
        },
        gray: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
      },
      borderRadius: {
        "2xl": "1rem",
      },
      boxShadow: {
        "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      },
      fontFamily: {
        sans: [
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",
        ],
      },
    },
  },
  corePlugins: {
    container: false,
  },
  plugins: [],
};