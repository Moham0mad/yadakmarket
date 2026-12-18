import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2A4A",
          50: "#F3F5F9",
          100: "#E8ECF4",
          200: "#C9D3E5",
          400: "#5A6B8C",
          600: "#2F4570",
          700: "#24365C",
          800: "#1B2A4A",
          900: "#111A2E",
        },
        accent: {
          DEFAULT: "#F97316",
          50: "#FFF7ED",
          100: "#FFEDD5",
          600: "#EA580C",
          700: "#C2410C",
        },
        surface: "#F5F6F8",
        muted: "#6B7280",
      },
      fontFamily: {
        sans: ["var(--font-vazirmatn)", "Tahoma", "Arial", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        panel: "16px",
      },
      boxShadow: {
        soft: "0 1px 3px rgba(27, 42, 74, 0.08)",
        card: "0 2px 8px rgba(27, 42, 74, 0.10)",
      },
      transitionDuration: {
        fast: "150ms",
      },
    },
  },
  plugins: [],
};

export default config;
