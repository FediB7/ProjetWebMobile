import { Platform } from 'react-native';

/**
 * Thème professionnel Smart Factory Platform
 */
export const Theme = {
  colors: {
    background: '#0C1222',
    surface: '#1A2332',
    surfaceElevated: '#1E293B',
    border: '#334155',
    borderLight: 'rgba(51, 65, 85, 0.5)',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    primary: '#2563EB',
    primaryLight: 'rgba(37, 99, 235, 0.15)',
    success: '#10B981',
    successLight: 'rgba(16, 185, 129, 0.2)',
    warning: '#F59E0B',
    warningLight: 'rgba(245, 158, 11, 0.2)',
    error: '#EF4444',
    errorLight: 'rgba(239, 68, 68, 0.2)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 9999,
  },
  typography: {
    title: { fontSize: 24, fontWeight: '700' as const, letterSpacing: 0.2 },
    subtitle: { fontSize: 18, fontWeight: '600' as const },
    body: { fontSize: 16 },
    bodySmall: { fontSize: 14 },
    caption: { fontSize: 12 },
    label: { fontSize: 13, fontWeight: '600' as const },
  },
};

// Compatibilité
export const Colors = {
  light: { text: '#11181C', background: '#fff', icon: '#687076', tint: '#0a7ea4' },
  dark: { text: '#F8FAFC', background: '#0C1222', icon: '#94A3B8', tint: '#60A5FA' },
};
export const Fonts = Platform.select({
  default: { sans: 'normal', serif: 'serif', mono: 'monospace' },
  web: { sans: "system-ui, sans-serif", serif: "Georgia, serif", mono: "monospace" },
});
