// hooks/useThemeColors.ts
import { useTheme } from "../contexts/ThemeContext";
import { ThemeColors } from "../types/theme";

export function useThemeColors(): ThemeColors {
  const { theme } = useTheme();
  return theme.colors;
}

// Utility hook for specific color categories
export function useButtonColors() {
  const colors = useThemeColors();
  return colors.button;
}

export function useTextColors() {
  const colors = useThemeColors();
  return colors.text;
}

export function useBackgroundColors() {
  const colors = useThemeColors();
  return colors.background;
}

// And so on for other categories...
