export const colors = {
  primary: '#003527',
  emeraldDeep: '#064E3B',
  secondary: '#9b4500',
  goldLeaf: '#B45309',
  background: '#f8faf6',
  parchmentWhite: '#FDFBF7',
  surface: '#f8faf6',
  surfaceVariant: '#e1e3e0',
  onSurface: '#191c1b',
  onSurfaceVariant: '#404944',
  sandStone: '#E7E5E4',
  midnightGreen: '#022C22',
  white: '#ffffff',
  outline: '#707974',
};

export const typography = {
  headlineLg: {
    fontFamily: 'EBGaramond_600SemiBold',
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.72,
  },
  headlineLgMobile: {
    fontFamily: 'EBGaramond_600SemiBold',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.28,
  },
  headlineMd: {
    fontFamily: 'EBGaramond_500Medium',
    fontSize: 24,
    lineHeight: 32,
  },
  bodyLg: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 18,
    lineHeight: 28,
  },
  bodyMd: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 16,
    lineHeight: 24,
  },
  labelCaps: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },
  quranicText: {
    fontFamily: 'EBGaramond_500Medium',
    fontSize: 22,
    lineHeight: 36,
  },
};

export const spacing = {
  base: 8,
  marginMobile: 20,
  marginDesktop: 40,
  gutter: 16,
  sectionGap: 48,
};

export const rounded = {
  sm: 4,
  default: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const theme = {
  colors,
  typography,
  spacing,
  rounded,
};
