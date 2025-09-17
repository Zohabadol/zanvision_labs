/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: "'Poppins',sans-serif",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#79D802",
      },

      backgroundImage: {
        "custom-gradient": `linear-gradient(124.65deg, #9DDE4B -14.81%, #79D802 144.37%),
        linear-gradient(276.36deg, #9DDE4B 6.94%, #79D802 98.36%)`,
        "custom-gradient2":
          "linear-gradient(78.42deg, #FFFFFF 1.84%, rgba(255, 255, 255, 0.85) 53.91%, rgba(255, 255, 255, 0) 92.76%)",
        "custom-gradient3":
          "linear-gradient(180deg, rgba(255, 255, 255, 0.61) 0%, #FFFFFF 100%)",
      },
    },
  },
  plugins: [],
};
