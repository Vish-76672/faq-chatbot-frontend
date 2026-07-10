/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FAF7F2",
        panel: "#FFFFFF",
        panel2: "#F3EEE5",
        border: "#E8E2D8",
        muted: "#8A8478",
        text: "#2B2A28",
        teal: "#1F6F5C",
        "teal-dark": "#154F41",
        "teal-tint": "#E4EFEC",
        amber: "#C97B3D",
        "amber-tint": "#F6E9DC",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        typing: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out forwards",
        typing: "typing 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
