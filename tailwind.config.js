/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#19C319",
          dark:    "#15a815",
          darker:  "#0f8c0f",
          light:   "#d4f7d4",
          lighter: "#f0fdf0",
        },
        surface: {
          DEFAULT: "#ffffff",
          muted:   "#f8f9fa",
          subtle:  "#f1f3f5",
        },
        border: {
          DEFAULT: "#e5e7eb",
          strong:  "#d1d5db",
        },
        text: {
          primary:   "#111827",
          secondary: "#6b7280",
          muted:     "#9ca3af",
          inverse:   "#ffffff",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        card:   "0 1px 4px 0 rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
        panel:  "0 4px 24px 0 rgba(0,0,0,0.10)",
        green:  "0 4px 14px 0 rgba(25,195,25,0.25)",
        dialog: "0 25px 60px -12px rgba(0,0,0,0.35)",
      },
      keyframes: {
        /* Search modal zoom-in */
        searchModalShow: {
          "0%":   { opacity: "0", transform: "translate(-50%, -48%) scale(0.93)" },
          "100%": { opacity: "1", transform: "translate(-50%, -50%) scale(1)"    },
        },
        searchModalHide: {
          "0%":   { opacity: "1", transform: "translate(-50%, -50%) scale(1)"    },
          "100%": { opacity: "0", transform: "translate(-50%, -48%) scale(0.93)" },
        },
        /* Overlay fade */
        overlayShow: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        overlayHide: {
          "0%":   { opacity: "1" },
          "100%": { opacity: "0" },
        },
        /* Dialog slide-up + fade */
        contentShow: {
          "0%":   { opacity: "0", transform: "translate(-50%, -46%) scale(0.96)" },
          "100%": { opacity: "1", transform: "translate(-50%, -50%) scale(1)"    },
        },
        contentHide: {
          "0%":   { opacity: "1", transform: "translate(-50%, -50%) scale(1)"    },
          "100%": { opacity: "0", transform: "translate(-50%, -46%) scale(0.96)" },
        },
      },
      animation: {
        searchModalShow: "searchModalShow 240ms cubic-bezier(0.16, 1, 0.3, 1)",
        searchModalHide: "searchModalHide 160ms ease-in",
        overlayShow:     "overlayShow 180ms ease-out",
        overlayHide:     "overlayHide 150ms ease-in",
        contentShow:     "contentShow 220ms cubic-bezier(0.16, 1, 0.3, 1)",
        contentHide:     "contentHide 150ms ease-in",
      },
    },
  },
  plugins: [],
};
