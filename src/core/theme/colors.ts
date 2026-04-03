export const colors = {
  // Brand
  primary: '#002f34',
  accent: '#ffce32',
  accentDark: '#d4a800',

  // Price
  priceRed: '#c9232d',

  // Backgrounds
  white: '#ffffff',
  background: '#f5f5f5',
  surface: '#ffffff',
  overlay: 'rgba(0, 0, 0, 0.5)',

  // Text
  textPrimary: '#002f34',
  textSecondary: '#5b6e74',
  textTertiary: '#90a0a7',
  textInverse: '#ffffff',

  // Borders
  border: '#e0e0e0',
  borderLight: '#f0f0f0',
  borderFocus: '#002f34',

  // Status
  success: '#13a538',
  error: '#d32f2f',
  warning: '#f9a825',
  info: '#1e88e5',

  // Filter chip
  chipDefault: '#f2f4f5',
  chipSelected: '#e8f4f5',
  chipSelectedBorder: '#b2d8db',

  // Badges
  eliteBg: '#d4a800',
  featuredBg: '#ffce32',

  // Skeleton
  skeletonBase: '#e0e0e0',
  skeletonHighlight: '#f5f5f5',

  // Tab bar
  tabInactive: '#90a0a7',
  tabActive: '#002f34',
} as const;

export type ColorKey = keyof typeof colors;
