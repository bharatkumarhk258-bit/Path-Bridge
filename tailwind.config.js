/**
 * Tailwind CSS Configuration
 * Custom theme based on Smoky Black + Space Cadet palette.
 */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        // Primary theme – Smoky Black
        "smoky-bg": "#100F0F",
        "smoky-sidebar": "#181818",
        "smoky-card": "#242424",
        "smoky-surface": "#2B2B2B",
        "smoky-border": "#343434",
        "primary-text": "#F5F5F5",
        "secondary-text": "#A3A3A3",
        "muted-text": "#737373",
        // Secondary theme – Space Cadet
        "space-bg": "#1D2951",
        "space-surface": "#313D68",
        "space-border": "#56648C",
        "space-text": "#C4CDE7",
        // Accents and alias
        "primary": "#3B82F6",
        "primary-hover": "#2563EB",
        "accent-blue": "#3B82F6",
        "accent-blue-hover": "#2563EB",
        "accent-success": "#34D399",
        "accent-violet": "#A78BFA",
        "accent-warning": "#FBBF24",
        "accent-error": "#F87171",
      },
      // Allow utility classes like bg-primary, text-primary, etc.
      // Map them to our primary accent color.
      backgroundColor: theme => ({
        ...theme("colors"),
        primary: theme("colors")["accent-blue"],
        secondary: theme("colors")["space-bg"],
      }),
      textColor: theme => ({
        ...theme("colors"),
        primary: theme("colors")["primary-text"],
        secondary: theme("colors")["secondary-text"],
      }),
    },
  },
  plugins: [],
};
