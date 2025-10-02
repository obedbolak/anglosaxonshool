// types/theme.ts
export interface ColorScale {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
}

export interface BaseColors {
  cream: ColorScale;
  blue: ColorScale;
  neutral: ColorScale;
  success: ColorScale;
  warning: ColorScale;
  error: ColorScale;
  info: ColorScale;
}

export interface ButtonColors {
  bg: string;
  bgHover: string;
  bgActive: string;
  bgDisabled: string;
  text: string;
  textDisabled: string;
  border: string;
  borderHover: string;
}

export interface GhostButtonColors {
  bg: string;
  bgHover: string;
  bgActive: string;
  text: string;
  textHover: string;
}

export interface DangerButtonColors {
  bg: string;
  bgHover: string;
  bgActive: string;
  text: string;
  border: string;
}

export interface ThemeColors {
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    accent: string;
    overlay: string;
    glass: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
    accent: string;
    cream: string;
  };
  border: {
    primary: string;
    secondary: string;
    accent: string;
    cream: string;
    focus: string;
  };
  button: {
    primary: ButtonColors;
    secondary: ButtonColors;
    ghost: GhostButtonColors;
    danger: DangerButtonColors;
  };
  card: {
    background: string;
    backgroundElevated: string;
    backgroundHighlight: string;
    border: string;
    borderHover: string;
    shadow: string;
    shadowHover: string;
  };
  icon: {
    primary: string;
    secondary: string;
    accent: string;
    cream: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  input: {
    background: string;
    backgroundFocus: string;
    backgroundDisabled: string;
    border: string;
    borderFocus: string;
    borderError: string;
    text: string;
    textPlaceholder: string;
    textDisabled: string;
  };
  nav: {
    background: string;
    backgroundMobile: string;
    border: string;
    linkText: string;
    linkTextHover: string;
    linkTextActive: string;
    linkBackground: string;
    linkBackgroundHover: string;
    linkBackgroundActive: string;
  };
  status: {
    success: string;
    successBg: string;
    successBorder: string;
    successText: string;
    warning: string;
    warningBg: string;
    warningBorder: string;
    warningText: string;
    error: string;
    errorBg: string;
    errorBorder: string;
    errorText: string;
    info: string;
    infoBg: string;
    infoBorder: string;
    infoText: string;
  };
  interactive: {
    hover: string;
    focus: string;
    active: string;
    disabled: string;
    selected: string;
    selectedBorder: string;
  };
  gradient: {
    primary: string;
    secondary: string;
    accent: string;
    subtle: string;
    hero: string;
  };
}

export interface Theme {
  name: "light" | "dark";
  colors: ThemeColors;
}

export type ThemeMode = "light" | "dark";
