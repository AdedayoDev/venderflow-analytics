/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // VendorFlow brand colors - African FinTech
        "vendorflow-primary": "#FF6B35", // Warm Orange
        "vendorflow-accent": "#F7931E", // Golden Orange
        "vendorflow-success": "#00A86B", // Green
        "vendorflow-warning": "#FFB81C", // Gold
        "vendorflow-danger": "#E63946", // Red
        "vendorflow-dark": "#F9FAFB", // Light background
        "vendorflow-card": "#FFFFFF", // Card White
        "vendorflow-border": "#333333", // Border dark grey
      },
      backgroundColor: {
        primary: "#FFFFFF",
        card: "#F9FAFB",
        secondary: "#FFFFFF",
      },
      textColor: {
        primary: "#1F2937",
        secondary: "#4B5563",
        tertiary: "#6B7280",
      },
      backgroundImage: {
        "nexlytics-gradient": "linear-gradient(135deg, #4F46E5, #06B6D4)",
        "nexlytics-gradient-alt": "linear-gradient(135deg, #06B6D4, #4F46E5)",
        "nexlytics-glow":
          "radial-gradient(circle at center, rgba(79, 70, 229, 0.3), transparent)",
      },
      boxShadow: {
        "vendorflow-glow": "0 0 20px rgba(255, 107, 53, 0.4)",
        "vendorflow-glow-sm": "0 0 10px rgba(255, 107, 53, 0.2)",
        "vendorflow-card": "0 8px 32px rgba(0, 0, 0, 0.4)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 107, 53, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 107, 53, 0.2)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      transitionDuration: {
        400: "400ms",
        600: "600ms",
      },
    },
  },
  plugins: [],
};
