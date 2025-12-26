// Campus FixIt Theme - Inspired by modern dark UI with vibrant accents
export const COLORS = {
  // Primary colors
  primary: '#6366f1', // Indigo
  primaryLight: '#818cf8',
  primaryDark: '#4f46e5',

  // Secondary colors
  secondary: '#f59e0b', // Amber
  secondaryLight: '#fbbf24',
  secondaryDark: '#d97706',

  // Background colors
  background: '#0f0f1a',
  backgroundLight: '#1a1a2e',
  backgroundCard: '#16213e',

  // Surface colors
  surface: '#1e1e32',
  surfaceLight: '#2a2a4a',

  // Text colors
  text: '#f8fafc',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',

  // Status colors
  success: '#10b981',
  successLight: '#34d399',
  warning: '#f59e0b',
  warningLight: '#fbbf24',
  error: '#ef4444',
  errorLight: '#f87171',
  info: '#3b82f6',
  infoLight: '#60a5fa',

  // Issue status colors
  statusOpen: '#ef4444',
  statusInProgress: '#f59e0b',
  statusResolved: '#10b981',

  // Category colors
  categoryElectrical: '#fbbf24',
  categoryWater: '#3b82f6',
  categoryInternet: '#8b5cf6',
  categoryInfrastructure: '#f97316',

  // Priority colors
  priorityLow: '#22c55e',
  priorityMedium: '#eab308',
  priorityHigh: '#f97316',
  priorityCritical: '#ef4444',

  // Utility colors
  border: '#2a2a4a',
  divider: '#1e293b',
  overlay: 'rgba(0, 0, 0, 0.7)',
  white: '#ffffff',
  black: '#000000',
};

export const FONTS = {
  regular: {
    fontFamily: 'System',
    fontWeight: '400',
  },
  medium: {
    fontFamily: 'System',
    fontWeight: '500',
  },
  semiBold: {
    fontFamily: 'System',
    fontWeight: '600',
  },
  bold: {
    fontFamily: 'System',
    fontWeight: '700',
  },
};

export const SIZES = {
  // Font sizes
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,

  // Spacing
  paddingXS: 4,
  paddingSM: 8,
  padding: 12,
  paddingMD: 16,
  paddingLG: 20,
  paddingXL: 24,

  // Border radius
  radiusSM: 6,
  radius: 10,
  radiusMD: 12,
  radiusLG: 16,
  radiusXL: 20,
  radiusFull: 9999,

  // Icon sizes
  iconSM: 16,
  icon: 20,
  iconMD: 24,
  iconLG: 28,
  iconXL: 32,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 8,
  },
};

// Helper functions
export const getStatusColor = (status) => {
  switch (status) {
    case 'Open':
      return COLORS.statusOpen;
    case 'In Progress':
      return COLORS.statusInProgress;
    case 'Resolved':
      return COLORS.statusResolved;
    default:
      return COLORS.textSecondary;
  }
};

export const getCategoryColor = (category) => {
  switch (category) {
    case 'Electrical':
      return COLORS.categoryElectrical;
    case 'Water':
      return COLORS.categoryWater;
    case 'Internet':
      return COLORS.categoryInternet;
    case 'Infrastructure':
      return COLORS.categoryInfrastructure;
    default:
      return COLORS.textSecondary;
  }
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'Low':
      return COLORS.priorityLow;
    case 'Medium':
      return COLORS.priorityMedium;
    case 'High':
      return COLORS.priorityHigh;
    case 'Critical':
      return COLORS.priorityCritical;
    default:
      return COLORS.textSecondary;
  }
};

export const getCategoryIcon = (category) => {
  switch (category) {
    case 'Electrical':
      return 'flash';
    case 'Water':
      return 'water';
    case 'Internet':
      return 'wifi';
    case 'Infrastructure':
      return 'construct';
    default:
      return 'help-circle';
  }
};

