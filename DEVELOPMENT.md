# Nexlytics Dashboard - Development Guide

## Project Setup

This project uses Vite as the build tool with React for the UI framework. It includes all modern tooling for a professional analytics dashboard.

### Installation

```bash
# Install dependencies with legacy peer deps flag (required for React 19 compatibility)
npm install --legacy-peer-deps

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/           # Sidebar, Navbar, Layout wrapper
│   ├── charts/           # Recharts components (Revenue, Users, Traffic, Conversion)
│   ├── ui/              # Reusable UI components (Button, Card, Badge, Skeleton, MetricCard)
│   └── dashboard/       # Dashboard-specific components (TopProductsTable, RecentActivity)
├── pages/
│   └── Dashboard.tsx    # Main dashboard page
├── services/
│   └── api.ts           # Mock API service layer
├── data/
│   └── mockAnalytics.ts # Analytics mock data
├── store/
│   └── dashboard.ts     # Zustand state management
├── hooks/
│   └── index.ts         # Custom React hooks
├── utils/
│   ├── formatting.ts    # Formatting utilities (currency, numbers, dates)
│   └── constants.ts     # Branding, colors, config constants
├── styles/
│   └── globals.css      # Global styles, animations, glassmorphism
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Tailwind & global CSS imports

public/                  # Static assets

config/
├── tailwind.config.js   # Tailwind CSS configuration with brand colors
├── postcss.config.js    # PostCSS configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.js       # Vite configuration
```

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Framer Motion 11** - Animation library
- **Recharts 2.10** - Data visualization
- **Zustand 4.4** - State management
- **Lucide React 0.408** - Icon library
- **Vite 7.3** - Build tool
- **PostCSS & Autoprefixer** - CSS processing

## Key Features

### Design System

- **Brand Colors**: Indigo (#4F46E5) primary, Cyan (#06B6D4) accent
- **Glassmorphism**: Frosted glass effect on cards with backdrop blur
- **Animated Gradients**: Smooth color transitions on UI elements
- **Custom Animations**: Pulse glows, smooth transitions, hover effects
- **Responsive**: Mobile, tablet, and desktop breakpoints

### Components

#### Layout

- **Sidebar**: Collapsible navigation with smooth animations
- **Navbar**: Search, notifications, theme toggle, user menu
- **Dashboard Layout**: Responsive main layout wrapper

#### UI Components

- **Button**: Multiple variants (primary, secondary, ghost, danger) with loading state
- **Card**: Interactive cards with hover animations
- **MetricCard**: KPI display with trend indicators
- **Badge**: Colored badges for categorization
- **Skeleton**: Loading placeholder components

#### Charts

- **RevenueChart**: Line chart with revenue vs target
- **UserGrowthChart**: Area chart for user trends
- **TrafficChart**: Pie chart for traffic sources
- **ConversionChart**: Bar chart for conversion funnel

#### Dashboard Widgets

- **MetricCards**: 4 KPI cards with change indicators
- **TopProductsTable**: Product performance table
- **RecentActivity**: Activity feed with timeline
- **Multiple Charts**: Revenue, users, traffic, conversion analysis

### State Management

Uses **Zustand** for lightweight global state:

- Theme toggle (dark/light)
- Sidebar open/close state
- Active menu item tracking
- Loading states
- Search functionality
- Notification count

### Mock Data

Comprehensive mock data in `src/data/mockAnalytics.ts`:

- 12 months of revenue data
- User growth metrics
- Traffic source breakdown
- Product performance data
- Recent activity feed
- Conversion funnel metrics

### API Service Layer

`src/services/api.ts` provides simulated API calls:

- `getDashboardMetrics()` - KPI metrics
- `getRevenueAnalytics()` - Revenue data
- `getUserGrowthData()` - User statistics
- `getTrafficSources()` - Traffic breakdown
- `getConversionMetrics()` - Conversion data
- `getTopProducts()` - Product performance
- `getRecentActivity()` - Activity feed
- `loadDashboardData()` - Batch load all data

All API calls include realistic network delay simulation for development.

## Configuration

### Tailwind Configuration

Custom Tailwind config with Nexlytics branding:

- Brand colors and gradients
- Custom animations (pulse-glow, gradient-shift)
- Shadow effects and blur utilities
- Extended theme colors and utilities

### PostCSS

Configured with:

- Tailwind CSS plugin
- Autoprefixer for browser compatibility

### TypeScript

Strict mode enabled with path aliases:

- `@/*` maps to `src/*`

## Customization

### Colors

Edit `src/utils/constants.ts` and `tailwind.config.js`:

```javascript
const BRAND_COLORS = {
  primary: "#4F46E5", // Change primary color
  accent: "#06B6D4", // Change accent color
  // ... more colors
};
```

### Data

Mock data is in `src/data/mockAnalytics.ts`. Replace with real API calls:

```typescript
// Replace setTimeout with actual API call
export async function getDashboardMetrics() {
  const response = await fetch("/api/metrics");
  return response.json();
}
```

### Branding

Update in `src/utils/constants.ts`:

```typescript
export const APP_CONFIG = {
  name: "Nexlytics",
  description: "Your description",
  version: "1.0.0",
};
```

## Performance Optimization

- Code splitting with Vite
- Lazy loading of components
- Image optimization ready
- CSS purged in production build
- Tree shaking enabled

## Browser Support

Modern browsers with ES2020 support:

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

## Future Enhancements

- [ ] Backend API integration
- [ ] Authentication/Authorization
- [ ] User preferences persistence
- [ ] Advanced filtering and search
- [ ] Export functionality
- [ ] Real-time data updates with WebSockets
- [ ] Dark/Light mode with system preference detection
- [ ] Responsive mobile drawer improvements
- [ ] Accessibility improvements (WCAG 2.1)
- [ ] Performance monitoring

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, edit `vite.config.js`:

```javascript
server: {
  port: 3001,  // Change to available port
}
```

### Dependency Issues

If npm install fails, use:

```bash
npm install --legacy-peer-deps --force
```

### Hot Module Replacement Issues

Clear node_modules and reinstall:

```bash
rm -rf node_modules
npm install --legacy-peer-deps
```

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## License

This is a portfolio project.
