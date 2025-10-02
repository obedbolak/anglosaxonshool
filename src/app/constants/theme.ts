// constants/themes.ts
import { Theme } from "../types/theme";
import { baseColors } from "./colors";

export const lightTheme: Theme = {
  name: "light",
  colors: {
    // === BACKGROUND COLORS ===
    background: {
      primary: "#ffffff", // Main page background
      secondary: baseColors.cream[50], // Secondary sections
      tertiary: baseColors.neutral[50], // Cards, modals
      accent: baseColors.cream[100], // Highlighted areas
      overlay: "rgba(255, 255, 255, 0.95)", // Modal overlays
      glass: "rgba(255, 255, 255, 0.8)", // Glassmorphism
    },

    // === TEXT COLORS ===
    text: {
      primary: baseColors.neutral[900], // Main text
      secondary: baseColors.neutral[600], // Secondary text
      muted: baseColors.neutral[500], // Muted text
      inverse: "#ffffff", // Text on dark backgrounds
      accent: baseColors.blue[600], // Accent text/links
      cream: baseColors.cream[800], // Cream-colored text
    },

    // === BORDER COLORS ===
    border: {
      primary: baseColors.neutral[200], // Main borders
      secondary: baseColors.neutral[100], // Light borders
      accent: baseColors.blue[200], // Accent borders
      cream: baseColors.cream[300], // Cream borders
      focus: baseColors.blue[500], // Focus states
    },

    // === BUTTON COLORS ===
    button: {
      // Primary buttons
      primary: {
        bg: baseColors.blue[500],
        bgHover: baseColors.blue[600],
        bgActive: baseColors.blue[700],
        bgDisabled: baseColors.neutral[300],
        text: "#ffffff",
        textDisabled: baseColors.neutral[500],
        border: baseColors.blue[500],
        borderHover: baseColors.blue[600],
      },

      // Secondary buttons (cream themed)
      secondary: {
        bg: baseColors.cream[200],
        bgHover: baseColors.cream[300],
        bgActive: baseColors.cream[400],
        bgDisabled: baseColors.neutral[100],
        text: baseColors.neutral[800],
        textDisabled: baseColors.neutral[400],
        border: baseColors.cream[400],
        borderHover: baseColors.cream[500],
      },

      // Ghost buttons
      ghost: {
        bg: "transparent",
        bgHover: baseColors.neutral[50],
        bgActive: baseColors.neutral[100],
        text: baseColors.blue[600],
        textHover: baseColors.blue[700],
      },

      // Danger buttons
      danger: {
        bg: baseColors.error[500],
        bgHover: baseColors.error[600],
        bgActive: baseColors.error[700],
        text: "#ffffff",
        border: baseColors.error[500],
      },
    },

    // === CARD COLORS ===
    card: {
      background: "#ffffff",
      backgroundElevated: baseColors.cream[50],
      backgroundHighlight: baseColors.cream[100],
      border: baseColors.neutral[200],
      borderHover: baseColors.neutral[300],
      shadow: "rgba(0, 0, 0, 0.1)",
      shadowHover: "rgba(0, 0, 0, 0.15)",
    },

    // === ICON COLORS ===
    icon: {
      primary: baseColors.neutral[600], // Default icons
      secondary: baseColors.neutral[400], // Secondary icons
      accent: baseColors.blue[500], // Accent icons
      cream: baseColors.cream[600], // Cream icons
      success: baseColors.success[500], // Success icons
      warning: baseColors.warning[500], // Warning icons
      error: baseColors.error[500], // Error icons
      info: baseColors.info[500], // Info icons
    },

    // === INPUT COLORS ===
    input: {
      background: "#ffffff",
      backgroundFocus: baseColors.cream[50],
      backgroundDisabled: baseColors.neutral[50],
      border: baseColors.neutral[300],
      borderFocus: baseColors.blue[500],
      borderError: baseColors.error[500],
      text: baseColors.neutral[900],
      textPlaceholder: baseColors.neutral[400],
      textDisabled: baseColors.neutral[400],
    },

    // === NAVIGATION COLORS ===
    nav: {
      background: "#ffffff",
      backgroundMobile: "rgba(255, 255, 255, 0.95)",
      border: baseColors.neutral[200],
      linkText: baseColors.neutral[700],
      linkTextHover: baseColors.blue[600],
      linkTextActive: baseColors.blue[700],
      linkBackground: "transparent",
      linkBackgroundHover: baseColors.cream[100],
      linkBackgroundActive: baseColors.cream[200],
    },

    // === STATUS COLORS ===
    status: {
      success: baseColors.success[500],
      successBg: baseColors.success[50],
      successBorder: baseColors.success[200],
      successText: baseColors.success[800],

      warning: baseColors.warning[500],
      warningBg: baseColors.warning[50],
      warningBorder: baseColors.warning[200],
      warningText: baseColors.warning[800],

      error: baseColors.error[500],
      errorBg: baseColors.error[50],
      errorBorder: baseColors.error[200],
      errorText: baseColors.error[800],

      info: baseColors.info[500],
      infoBg: baseColors.info[50],
      infoBorder: baseColors.info[200],
      infoText: baseColors.info[800],
    },

    // === INTERACTIVE STATES ===
    interactive: {
      hover: baseColors.neutral[50],
      focus: baseColors.blue[50],
      active: baseColors.neutral[100],
      disabled: baseColors.neutral[100],
      selected: baseColors.cream[100],
      selectedBorder: baseColors.cream[400],
    },

    // === GRADIENT COLORS ===
    gradient: {
      primary: `linear-gradient(135deg, ${baseColors.cream[50]} 0%, ${baseColors.blue[100]} 50%, ${baseColors.blue[200]} 100%)`,
      secondary: `linear-gradient(135deg, ${baseColors.blue[50]} 0%, ${baseColors.cream[100]} 100%)`,
      accent: `linear-gradient(135deg, ${baseColors.blue[500]} 0%, ${baseColors.blue[600]} 100%)`,
      subtle: `linear-gradient(135deg, ${baseColors.neutral[50]} 0%, ${baseColors.cream[50]} 100%)`,
      hero: `linear-gradient(135deg, ${baseColors.cream[50]} 0%, ${baseColors.blue[50]} 25%, ${baseColors.blue[100]} 75%, ${baseColors.blue[200]} 100%)`,
    },
  },
};

export const darkTheme: Theme = {
  name: "dark",
  colors: {
    // === BACKGROUND COLORS ===
    background: {
      primary: baseColors.neutral[950], // Main page background
      secondary: baseColors.neutral[900], // Secondary sections
      tertiary: baseColors.neutral[800], // Cards, modals
      accent: "#2d2d1a", // Dark cream accent
      overlay: "rgba(0, 0, 0, 0.95)", // Modal overlays
      glass: "rgba(0, 0, 0, 0.8)", // Glassmorphism
    },

    // === TEXT COLORS ===
    text: {
      primary: baseColors.neutral[50], // Main text
      secondary: baseColors.neutral[300], // Secondary text
      muted: baseColors.neutral[400], // Muted text
      inverse: baseColors.neutral[900], // Text on light backgrounds
      accent: baseColors.blue[400], // Accent text/links
      cream: baseColors.cream[300], // Cream-colored text
    },

    // === BORDER COLORS ===
    border: {
      primary: baseColors.neutral[700], // Main borders
      secondary: baseColors.neutral[800], // Light borders
      accent: baseColors.blue[700], // Accent borders
      cream: "#4d4d2e", // Dark cream borders
      focus: baseColors.blue[400], // Focus states
    },

    // === BUTTON COLORS ===
    button: {
      // Primary buttons
      primary: {
        bg: baseColors.blue[600],
        bgHover: baseColors.blue[500],
        bgActive: baseColors.blue[700],
        bgDisabled: baseColors.neutral[700],
        text: "#ffffff",
        textDisabled: baseColors.neutral[500],
        border: baseColors.blue[600],
        borderHover: baseColors.blue[500],
      },

      // Secondary buttons (dark cream themed)
      secondary: {
        bg: "#3d3d26", // Dark cream
        bgHover: "#4d4d2e",
        bgActive: "#5d5d36",
        bgDisabled: baseColors.neutral[800],
        text: baseColors.cream[200],
        textDisabled: baseColors.neutral[500],
        border: "#4d4d2e",
        borderHover: "#5d5d36",
      },

      // Ghost buttons
      ghost: {
        bg: "transparent",
        bgHover: baseColors.neutral[800],
        bgActive: baseColors.neutral[700],
        text: baseColors.blue[400],
        textHover: baseColors.blue[300],
      },

      // Danger buttons
      danger: {
        bg: baseColors.error[600],
        bgHover: baseColors.error[500],
        bgActive: baseColors.error[700],
        text: "#ffffff",
        border: baseColors.error[600],
      },
    },

    // === CARD COLORS ===
    card: {
      background: baseColors.neutral[900],
      backgroundElevated: baseColors.neutral[800],
      backgroundHighlight: "#2d2d1a",
      border: baseColors.neutral[700],
      borderHover: baseColors.neutral[600],
      shadow: "rgba(0, 0, 0, 0.3)",
      shadowHover: "rgba(0, 0, 0, 0.4)",
    },

    // === ICON COLORS ===
    icon: {
      primary: baseColors.neutral[400], // Default icons
      secondary: baseColors.neutral[500], // Secondary icons
      accent: baseColors.blue[400], // Accent icons
      cream: baseColors.cream[400], // Cream icons
      success: baseColors.success[400], // Success icons
      warning: baseColors.warning[400], // Warning icons
      error: baseColors.error[400], // Error icons
      info: baseColors.info[400], // Info icons
    },

    // === INPUT COLORS ===
    input: {
      background: baseColors.neutral[900],
      backgroundFocus: "#2d2d1a",
      backgroundDisabled: baseColors.neutral[800],
      border: baseColors.neutral[600],
      borderFocus: baseColors.blue[500],
      borderError: baseColors.error[500],
      text: baseColors.neutral[100],
      textPlaceholder: baseColors.neutral[500],
      textDisabled: baseColors.neutral[600],
    },

    // === NAVIGATION COLORS ===
    nav: {
      background: baseColors.neutral[950],
      backgroundMobile: "rgba(0, 0, 0, 0.95)",
      border: baseColors.neutral[800],
      linkText: baseColors.neutral[300],
      linkTextHover: baseColors.blue[400],
      linkTextActive: baseColors.blue[300],
      linkBackground: "transparent",
      linkBackgroundHover: baseColors.neutral[800],
      linkBackgroundActive: baseColors.neutral[700],
    },

    // === STATUS COLORS ===
    status: {
      success: baseColors.success[400],
      successBg: baseColors.success[950],
      successBorder: baseColors.success[800],
      successText: baseColors.success[200],

      warning: baseColors.warning[400],
      warningBg: baseColors.warning[950],
      warningBorder: baseColors.warning[800],
      warningText: baseColors.warning[200],

      error: baseColors.error[400],
      errorBg: baseColors.error[950],
      errorBorder: baseColors.error[800],
      errorText: baseColors.error[200],

      info: baseColors.info[400],
      infoBg: baseColors.info[950],
      infoBorder: baseColors.info[800],
      infoText: baseColors.info[200],
    },

    // === INTERACTIVE STATES ===
    interactive: {
      hover: baseColors.neutral[800],
      focus: baseColors.neutral[800],
      active: baseColors.neutral[700],
      disabled: baseColors.neutral[800],
      selected: "#2d2d1a",
      selectedBorder: "#4d4d2e",
    },

    // === GRADIENT COLORS ===
    gradient: {
      primary: `linear-gradient(135deg, ${baseColors.neutral[900]} 0%, ${baseColors.blue[900]} 50%, ${baseColors.blue[800]} 100%)`,
      secondary: `linear-gradient(135deg, ${baseColors.blue[950]} 0%, #2d2d1a 100%)`,
      accent: `linear-gradient(135deg, ${baseColors.blue[600]} 0%, ${baseColors.blue[500]} 100%)`,
      subtle: `linear-gradient(135deg, ${baseColors.neutral[900]} 0%, #2d2d1a 100%)`,
      hero: `linear-gradient(135deg, ${baseColors.neutral[950]} 0%, ${baseColors.blue[950]} 25%, ${baseColors.blue[900]} 75%, ${baseColors.blue[800]} 100%)`,
    },
  },
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;
