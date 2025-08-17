export const colors = {
  primary: '#4A90E2',
  secondary: '#F5F7FA',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#E0E0E0',
  darkGray: '#A9A9A9',
  lightGray: '#F5F7FA',
  text: '#333333',
  background: '#FFFFFF',

  // Dark Mode Colors
  dark: {
    primary: '#4A90E2',
    secondary: '#2C2C2E',
    background: '#1C1C1E',
    text: '#FFFFFF',
    lightGray: '#3A3A3C',
  },
};

export const typography = {
  fontFamily: {
    regular: 'Inter-Regular', // Assuming Inter font files are added
    bold: 'Inter-Bold',
    light: 'Inter-Light',
  },
  fontSize: {
    largeTitle: 34,
    title1: 28,
    title2: 22,
    headline: 17,
    body: 17,
    callout: 16,
    subhead: 15,
    footnote: 13,
    caption1: 12,
    caption2: 11,
  },
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 40,
};

export const theme = {
  light: {
    colors: {
      primary: colors.primary,
      secondary: colors.secondary,
      background: colors.background,
      card: colors.white,
      text: colors.text,
      border: colors.gray,
      notification: colors.primary,
    },
    typography,
    spacing,
  },
  dark: {
    colors: {
      primary: colors.dark.primary,
      secondary: colors.dark.secondary,
      background: colors.dark.background,
      card: colors.dark.secondary,
      text: colors.dark.text,
      border: colors.dark.lightGray,
      notification: colors.dark.primary,
    },
    typography,
    spacing,
  },
};
