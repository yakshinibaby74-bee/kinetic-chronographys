export interface ColorPalette {
  primary: string;
  primarySoft: string;
  secondary: string;
  secondarySoft: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  danger: string;
  dangerSoft: string;
  success: string;
  warning: string;
  favorite: string;
  white: string;
}

export const lightColors: ColorPalette = {
  primary: '#6D28D9',       // Accessible rich purple (~7.0:1 with white text)
  primarySoft: '#F3E8FF',   // Soft lavender tint
  secondary: '#2563EB',     // Accessible crisp blue
  secondarySoft: '#EFF6FF', // Soft blue tint
  background: '#F7F8FC',    // Crisp white with a subtle cool-blue undertone
  surface: '#FFFFFF',       // Pure white cards & inputs
  surfaceElevated: '#EEF2FF', // Soft periwinkle tint for tags & badges
  text: '#1E1B4B',          // Deep indigo ink (high contrast on white)
  textSecondary: '#475569', // Accessible slate (>7:1 on white)
  textMuted: '#64748B',     // Accessible muted slate (>=4.6:1 on white)
  border: '#E2E8F0',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
  success: '#15803D',
  warning: '#B45309',
  favorite: '#D97706',
  white: '#FFFFFF',
};

export const darkColors: ColorPalette = {
  primary: '#A78BFA',       // Soft luminous purple for dark backgrounds
  primarySoft: '#2E1065',   // Deep violet surface
  secondary: '#93C5FD',     // Soft sky blue
  secondarySoft: '#1E3A5F', // Deep soft-blue surface
  background: '#0F0D1F',    // Deep indigo-night
  surface: '#1A1730',       // Elevated violet-slate card
  surfaceElevated: '#272347',
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  border: '#2E2A52',
  danger: '#F87171',
  dangerSoft: '#450A0A',
  success: '#4ADE80',
  warning: '#FBBF24',
  favorite: '#FBBF24',
  white: '#FFFFFF',
};
