import type { Config } from "tailwindcss";

// Generated for theme "Graphite". Tokens mirror src/app/globals.css :root.
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#54585f",
        "primary-2": "#42454a",
        "primary-soft": "#e5e5e4",
        ink: "#1b1a18",
        text: "#3a3834",
        muted: "#8c8882",
        bg: "#fdfcfa",
        "bg-2": "#f3f1ec",
        line: "#e5e1da",
        green: "#5f8a5a",
        plum: "#82596f",
        amber: "#c99550",
        teal: "#4f8a8c",
      },
      fontFamily: {
        script: ["var(--font-script)", "cursive"],
        head: ["var(--font-head)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "10px",
        sm: "5px",
      },
      maxWidth: {
        wrap: "1200px",
        post: "720px",
      },
    },
  },
  plugins: [],
};

export default config;
