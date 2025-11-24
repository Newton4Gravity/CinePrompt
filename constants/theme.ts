import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#e2e8f0",
    buttonText: "#FFFFFF",
    tabIconDefault: "#94a3b8",
    tabIconSelected: "#ef4444",
    link: "#ef4444",
    backgroundRoot: "#0f0f11",
    backgroundDefault: "#1a1a1d",
    backgroundSecondary: "#2a2a2d",
    backgroundTertiary: "#3a3a3d",
    accent: "#ef4444",
    accentDark: "#dc2626",
    textSecondary: "#94a3b8",
    textDim: "#64748b",
    border: "rgba(239, 68, 68, 0.2)",
    borderActive: "rgba(239, 68, 68, 0.6)",
  },
  dark: {
    text: "#e2e8f0",
    buttonText: "#FFFFFF",
    tabIconDefault: "#94a3b8",
    tabIconSelected: "#ef4444",
    link: "#ef4444",
    backgroundRoot: "#0f0f11",
    backgroundDefault: "#1a1a1d",
    backgroundSecondary: "#2a2a2d",
    backgroundTertiary: "#3a3a3d",
    accent: "#ef4444",
    accentDark: "#dc2626",
    textSecondary: "#94a3b8",
    textDim: "#64748b",
    border: "rgba(239, 68, 68, 0.2)",
    borderActive: "rgba(239, 68, 68, 0.6)",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  "2xl": 30,
  "3xl": 40,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  label: {
    fontSize: 12,
    fontWeight: "600" as const,
    textTransform: "uppercase" as const,
    letterSpacing: 2,
  },
  mono: {
    fontSize: 13,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
