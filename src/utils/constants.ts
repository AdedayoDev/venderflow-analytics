/**
 * Constants and Configuration
 * Brand colors, theme settings, and application constants
 */

// VendorFlow Brand Colors - African FinTech
export const BRAND_COLORS = {
  primary: '#FF6B35',      // Warm Orange
  accent: '#F7931E',       // Golden Orange
  success: '#00A86B',      // Green
  warning: '#FFB81C',      // Gold
  danger: '#E63946',       // Red
  info: '#FF6B35',         // Orange
  dark: '#F9FAFB',         // Light background
  card: '#FFFFFF',         // Card background (white)
  border: '#333333',       // Dark border color
};

// Text Colors - High Contrast
export const TEXT_COLORS = {
  primary: '#1F2937',      // Dark gray - headings
  secondary: '#4B5563',    // Medium gray - body text
  tertiary: '#6B7280',     // Gray - hints
};

// Gradients
export const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND_COLORS.primary}, ${BRAND_COLORS.accent})`,
  primaryAlt: `linear-gradient(135deg, ${BRAND_COLORS.accent}, ${BRAND_COLORS.primary})`,
  glow: `radial-gradient(circle at center, rgba(255, 107, 53, 0.3), transparent)`,
};

// Shadow Effects
export const SHADOWS = {
  glow: '0 0 20px rgba(255, 107, 53, 0.4)',
  glowSm: '0 0 10px rgba(255, 107, 53, 0.2)',
  card: '0 8px 32px rgba(0, 0, 0, 0.4)',
};

// Application Metadata
export const APP_CONFIG = {
  name: 'VendorFlow',
  description: 'Sales Analytics Platform for African SME Vendors',
  version: '1.0.0',
  tagline: 'Vendor Intelligence',
};

// Menu Items
export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'reports', label: 'Reports' },
  { id: 'users', label: 'Users' },
  { id: 'revenue', label: 'Revenue' },
  { id: 'settings', label: 'Settings' },
];

// Chart Palette
export const CHART_COLORS = [
  BRAND_COLORS.primary,
  BRAND_COLORS.accent,
  BRAND_COLORS.success,
  BRAND_COLORS.warning,
  BRAND_COLORS.danger,
  BRAND_COLORS.info,
];

// Animation Duration (milliseconds)
export const ANIMATION_DURATION = {
  fast: 150,
  base: 300,
  slow: 500,
};

// Real African Users - VendorFlow Team
export const REAL_USERS = [
  {
    id: 1,
    name: 'Amara Okafor',
    email: 'amara@vendorflow.com',
    role: 'Platform Manager',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Folake Johnson',
    email: 'folake@vendorflow.com',
    role: 'Vendor Agent',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Chinedu Nwankwo',
    email: 'chinedu@vendorflow.com',
    role: 'Analytics Lead',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Zainab Abubakar',
    email: 'zainab@vendorflow.com',
    role: 'Sales Director',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
];

// Pages Configuration
export const PAGES = {
  dashboard: 'dashboard',
  analytics: 'analytics',
  reports: 'reports',
  users: 'users',
  revenue: 'revenue',
  settings: 'settings',
};

