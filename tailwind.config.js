/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        editorial: ["'Cormorant Garamond'", "Georgia", "serif"],
      },
      colors: {
        brand: {
          navy: "#0F172A",       // 30% Brand Identity
          "navy-soft": "#1E293B",
          orange: "#F97316",     // 10% Primary CTA Accent ONLY
          "orange-hover": "#EA580C",
        },
        primary: {
          DEFAULT: "#0F172A",
          60: "#0F172A",
          70: "#1E293B",
        },
        secondary: {
          DEFAULT: "#FFFFFF",
        },
        tertiary: {
          DEFAULT: "#F97316",
        },
        neutral: {
          DEFAULT: "#E2E8F0",    // Slate 200 hairline border
          border: "#E2E8F0",
          muted: "#64748B",      // Slate 500 meta text
        },
        surface: {
          DEFAULT: "#FFFFFF",    // 60% Dominant white
          2: "#F8FAFC",          // 60% Soft offset slate
          3: "#E2E8F0",
        },
        "on-surface": {
          DEFAULT: "#0F172A",
          body: "#334155",       // Slate 700 paragraph copy
          muted: "#64748B",
        },
        "muted-text": "#64748B",
        error: {
          DEFAULT: "#D92D20",
        },
      },
      borderRadius: {
        none: "0px",
        sm: "4px",
        md: "6px",
        lg: "8px",
        xl: "8px",
        full: "9999px",
      },
      maxWidth: {
        container: "1152px",
      },
    },
  },
  plugins: [],
};
