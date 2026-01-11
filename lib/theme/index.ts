export const theme = {
  colors: {
    // Owais Brand Colors (Dark Teal Theme - from actual app)
    primary: "#1A5F6F", // Dark teal (main brand color from app)
    secondary: "#2D8A9E", // Medium teal (accent)
    background: "#0D4F5C", // Dark teal-green background (matches Owais app)
    surface: "#FFFFFF", // Pure white for cards and surfaces
    cardBackground: "#FFFFFF", // White cards (cleaner look)
    text: "#0F172A", // Dark slate (better than pure black)
    textSecondary: "#64748B", // Medium slate gray (softer than before)
    border: "#E2E8F0", // Light slate border (softer, more modern)
    white: "#FFFFFF",
    error: "#DC2626", // Red for errors
    success: "#059669", // Green for success (financial positive)
    disabled: "#94A3B8", // Slate gray for disabled states
    accent: "#F59E0B", // Amber/gold for premium/investment highlights (matches app)
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: "bold" as const,
    },
    h2: {
      fontSize: 24,
      fontWeight: "600" as const,
    },
    h3: {
      fontSize: 20,
      fontWeight: "600" as const,
    },
    body: {
      fontSize: 16,
    },
    caption: {
      fontSize: 14,
    },
  },
};

export type Theme = typeof theme;
