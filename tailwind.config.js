/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta obrigatória do Guaiamu
        "guaiamu-blue": "#0969DA",
        "guaiamu-blue-hover": "#0756B5",
        "deep-navy": "#101F59",
        "ocean-blue": "#48C8F5",
        "warm-sand": "#FFF8E8",
        coral: "#FF875C",
        "coral-ink": "#A93D15",
        "mangrove-green": "#38A878",
        "green-ink": "#176B4B",

        // Tokens editoriais costeiros usados nas telas do Stitch
        primary: {
          DEFAULT: "#0969DA",
          soft: "#E8F1FF",
          dark: "#0757B4",
        },
        coastal: {
          surface: "#F0FBFF",
          mist: "#F2F7F7",
          card: "#FFFFFF",
          ink: "#101F59",
          muted: "#5C6B7A",
          line: "#DCE9EF",
          sand: "#FFF8E8",
          "sand-deep": "#F5EBD4",
          teal: "#00636E",
        },

        // Compatibilidade com as classes das telas Stitch
        surface: "#F0FBFF",
        "surface-dim": "#C0DFE8",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#DFF8FF",
        "surface-container": "#D4F3FC",
        "surface-container-high": "#CEEFF6",
        "surface-container-highest": "#C9E8F1",
        "on-surface": "#101F59",
        "on-surface-variant": "#3E494A",
        "inverse-surface": "#16343B",
        "inverse-on-surface": "#D7F6FF",
        outline: "#6E797B",
        "outline-variant": "#BDC8CA",
        "tertiary-container": "#FF875C",
        "on-tertiary-container": "#101F59",
        "secondary-container": "#D6F5EE",
        "on-secondary-container": "#075E4F",
      },
      fontFamily: {
        // DM Sans é a fonte canônica de corpo; display apenas em títulos, preços e números.
        sans: ["DM Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      fontSize: {
        "headline-hero": ["2.25rem", { lineHeight: "2.625rem", letterSpacing: "-0.02em" }],
        "headline-lg": ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "-0.02em" }],
        "headline-md": ["1.375rem", { lineHeight: "1.75rem", letterSpacing: "-0.01em" }],
        "headline-sm": ["1.125rem", { lineHeight: "1.5rem" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75rem" }],
        "body-md": ["0.9375rem", { lineHeight: "1.5rem" }],
        "body-sm": ["0.8125rem", { lineHeight: "1.25rem" }],
        "label-lg": ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "0.02em" }],
        "label-md": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.03em" }],
        "label-sm": ["0.6875rem", { lineHeight: "0.875rem", letterSpacing: "0.05em" }],
      },
      borderRadius: {
        card: "1rem",
        sheet: "1.5rem",
      },
      boxShadow: {
        card: "0 6px 24px -4px rgba(16, 31, 89, 0.10)",
        float: "0 16px 36px -8px rgba(9, 105, 218, 0.22)",
        nav: "0 -8px 32px -8px rgba(16, 31, 89, 0.18)",
      },
      backgroundImage: {
        "coastal-gradient": "linear-gradient(135deg, #0969DA 0%, #48C8F5 100%)",
        "sand-gradient": "linear-gradient(180deg, #FFF8E8 0%, #FFFFFF 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "fade-up": "fade-up 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};
