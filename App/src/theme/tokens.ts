/**
 * Central design tokens for colors, spacing, border radii, and typography.
 */

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  border: string;
  divider: string;
  primary: string;
  primarySoft: string;
  danger: string;
  dangerSoft: string;
  success: string;
  successSoft: string;
}

export const lightColors: ThemeColors = {
  background: '#F8F9FB',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F3F7',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',
  border: '#E5E7EB',
  divider: '#F0F1F5',
  primary: '#2563EB',
  primarySoft: '#EFF6FF',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  success: '#16A34A',
  successSoft: '#F0FDF4',
};

export const darkColors: ThemeColors = {
  background: '#0F172A',
  surface: '#1E293B',
  surfaceAlt: '#283548',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',
  border: '#334155',
  divider: '#283548',
  primary: '#3B82F6',
  primarySoft: '#1E3A5F',
  danger: '#EF4444',
  dangerSoft: '#451A1A',
  success: '#10B981',
  successSoft: '#133A2E',
};

export const colors = lightColors;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radii = {
  sm: 6,
  md: 10,
  lg: 14,
  full: 9999,
} as const;

export const typography = {
  title: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 30,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  label: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
} as const;

export type TypographyVariant = keyof typeof typography;

export interface TabColorOption {
  id: string;
  name: string;
  hex: string;
  softHex: string;
}

export const tabColorPalette: TabColorOption[] = [
  { id: 'blue', name: 'Blue', hex: '#3B82F6', softHex: '#EFF6FF' },
  { id: 'green', name: 'Green', hex: '#10B981', softHex: '#ECFDF5' },
  { id: 'red', name: 'Red', hex: '#EF4444', softHex: '#FEF2F2' },
  { id: 'violet', name: 'Violet', hex: '#8B5CF6', softHex: '#F5F3FF' },
  { id: 'orange', name: 'Orange', hex: '#F97316', softHex: '#FFF7ED' },
  { id: 'teal', name: 'Teal', hex: '#14B8A6', softHex: '#F0FDFA' },
  { id: 'pink', name: 'Pink', hex: '#EC4899', softHex: '#FDF2F8' },
  { id: 'amber', name: 'Amber', hex: '#F59E0B', softHex: '#FFFBEB' },
  { id: 'cyan', name: 'Cyan', hex: '#06B6D4', softHex: '#ECFEFF' },
  { id: 'indigo', name: 'Indigo', hex: '#6366F1', softHex: '#EEF2FF' },
];
