export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        emerald: "#073B35",
        jade: "#12665B",
        gold: "#C6A56B",
        ivory: "#F6F3EC",
        charcoal: "#202827",
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 60px rgba(7, 59, 53, 0.08)",
      },
    },
  },
  plugins: [],
};
