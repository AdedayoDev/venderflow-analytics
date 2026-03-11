/\*\*

- Project Architecture & Component Reference
-
- This file documents the component hierarchy and data flow in the Nexlytics dashboard.
  \*/

/\*\*

- COMPONENT HIERARCHY
-
- App (./App.jsx)
- └── Dashboard (./pages/Dashboard.tsx)
-     └── Layout (./components/layout/DashboardLayout.tsx)
-         ├── Sidebar (./components/layout/Sidebar.tsx)
-         │   └── Menu Items [Dashboard, Analytics, Reports, Users, Revenue, Settings]
-         │
-         ├── Navbar (./components/layout/Navbar.tsx)
-         │   ├── Search Bar
-         │   ├── Notifications Dropdown
-         │   ├── Theme Toggle
-         │   └── User Menu
-         │
-         └── Main Content
-             ├── Header Section
-             │
-             ├── KPI Metrics Grid (4 columns)
-             │   └── MetricCard x4 (./components/ui/MetricCard.tsx)
-             │
-             ├── Charts Grid Row 1 (2 columns)
-             │   ├── RevenueChart (./components/charts/RevenueChart.tsx)
-             │   └── UserGrowthChart (./components/charts/UserGrowthChart.tsx)
-             │
-             ├── Charts Grid Row 2 (2 columns)
-             │   ├── TrafficChart (./components/charts/TrafficChart.tsx)
-             │   └── ConversionChart (./components/charts/ConversionChart.tsx)
-             │
-             └── Data Tables Row (3 columns)
-                 ├── TopProductsTable (./components/dashboard/TopProductsTable.tsx)
-                 └── RecentActivity (./components/dashboard/RecentActivity.tsx)
  \*/

/\*\*

- STATE MANAGEMENT FLOW
-
- Store: ./store/dashboard.ts (Zustand)
- ├── theme: 'dark' | 'light'
- ├── sidebarOpen: boolean
- ├── activeMenuItem: string
- ├── isLoading: boolean
- ├── searchOpen: boolean
- └── notificationCount: number
-
- Accessed by:
- - Sidebar: sidebarOpen, activeMenuItem, toggleSidebar, setActiveMenuItem
- - Navbar: theme, toggleTheme, notificationCount, searchOpen, toggleSearch
- - Dashboard: setActiveMenuItem, isLoading, setIsLoading
    \*/

/\*\*

- DATA FLOW
-
- Mock Data: ./data/mockAnalytics.ts
- ├── revenueData (12 months)
- ├── userGrowthData (12 months)
- ├── trafficSources (5 sources)
- ├── conversionData (4 stages)
- ├── topProducts (5 products)
- ├── recentActivity (6 items)
- ├── keyMetrics (4 metrics)
- └── Additional data (regions, funnel, etc.)
-
- API Service: ./services/api.ts
- ├── getDashboardMetrics() -> keyMetrics
- ├── getRevenueAnalytics() -> revenueData
- ├── getUserGrowthData() -> userGrowthData
- ├── getTrafficSources() -> trafficSources
- ├── getConversionMetrics() -> conversionData
- ├── getTopProducts() -> topProducts
- ├── getRecentActivity() -> recentActivity
- └── loadDashboardData() -> all combined
-
- Dashboard Component imports and uses data directly for demo
- (In production, call API functions instead)
  \*/

/\*\*

- STYLING LAYERS
-
- Global Styles: ./styles/globals.css
- ├── Root CSS variables (colors, transitions)
- ├── Typography (h1-h6, p)
- ├── Glassmorphism (.glass, .glass-sm)
- ├── Glow effects (.glow-primary, .glow-accent)
- ├── Gradient utilities (.gradient-text, gradients in CSS vars)
- ├── Card styles (.card, .card:hover)
- ├── Button styles (.btn, .btn-primary, .btn-secondary, etc.)
- ├── Input styles (.input)
- ├── Badge styles (.badge, .badge-primary, etc.)
- ├── Animations (@keyframes gradientShift, pulseGlow, shimmer)
- ├── Scrollbar customization
- └── Dark/Light mode support
-
- Tailwind: ./tailwind.config.js
- ├── Brand colors (nexlytics-primary, nexlytics-accent, etc.)
- ├── Extended theme colors
- ├── Custom animations (pulse-glow, gradient-shift)
- ├── Custom shadows (nexlytics-glow, nexlytics-card)
- └── Backdrop blur
-
- Index CSS: ./index.css
- ├── @tailwind base/components/utilities
- └── Imports globals.css
-
- Component-specific: Inline className attributes with Tailwind
  \*/

/\*\*

- UI COMPONENT API
-
- Button
- - Props: variant, size, isLoading, icon, children, ...ButtonHTMLAttributes
- - Variants: primary, secondary, ghost, danger
- - Sizes: sm, md, lg
-
- Card
- - Props: children, className, interactive, onClick
- - Features: Hover animation, glassmorphism
-
- MetricCard
- - Props: title, value, change, isPositive, unit, icon
- - Shows: Value, trend indicator, percentage change
-
- Badge
- - Props: children, variant, className
- - Variants: primary, success, warning, danger
-
- Skeleton (CardSkeleton)
- - Props: width, height, className, circle
- - Usage: Loading placeholders
-
- Charts
- - RevenueChart: LineChart with dual lines (revenue & target)
- - UserGrowthChart: AreaChart with stacked areas
- - TrafficChart: PieChart with 5 segments
- - ConversionChart: BarChart with 4 bars
- All include tooltips and smooth animations
  \*/

/\*\*

- HOOKS AVAILABLE
-
- ./hooks/index.ts
- - useMount(callback) - Run code after mount
- - useTitle(title) - Update page title
- - useClickOutside(ref, callback) - Click outside detection
- - useWindowSize() - Get window dimensions
- - useIsMobile(breakpoint?) - Detect mobile viewport
- - useAsync<T>(asyncFn, immediate?) - Handle async data loading
- - usePrevious<T>(value) - Get previous value
- - useDebounce<T>(value, delay?) - Debounce value
- - useLocalStorage<T>(key, initialValue) - Local storage hook
    \*/

/\*\*

- UTILITIES AVAILABLE
-
- ./utils/formatting.ts
- - formatCurrency(value) - $68,500
- - formatNumber(value) - 13.5K, 1.2M
- - formatPercentage(value) - +15.8%
- - formatDate(date) - Mar 9, 2024
- - formatTime(date) - 9:35 AM
- - formatDateRange(start, end)
- - calculatePercentageChange(current, previous)
- - debounce<T>(func, delay)
- - throttle<T>(func, limit)
- - Chart colors and utilities
-
- ./utils/constants.ts
- - BRAND_COLORS
- - TEXT_COLORS
- - GRADIENTS
- - SHADOWS
- - APP_CONFIG
- - MENU_ITEMS
- - CHART_COLORS
- - ANIMATION_DURATION
    \*/

/\*\*

- ANIMATION PATTERNS
-
- Framer Motion Usage:
- - motion.div, motion.button, motion.span etc.
- - whileHover={{ scale: 1.02 }}
- - whileTap={{ scale: 0.98 }}
- - initial, animate, exit for page transitions
- - layoutId for shared layout animations
- - staggerChildren for sequential animations
-
- CSS Animations (globals.css):
- - @keyframes gradientShift - Animated gradient backgrounds
- - @keyframes pulseGlow - Pulsing glow effect
- - @keyframes shimmer - Loading shimmer effect
- - transition utilities for smooth state changes
    \*/

/\*\*

- RESPONSIVE BEHAVIOR
-
- Mobile (< 768px):
- - Sidebar becomes drawer menu
- - Navbar icons only mode
- - Single column layouts
- - Touch-friendly spacing
-
- Tablet (768px - 1024px):
- - 2-column chart layout
- - Sidebar visible
- - Adjusted spacing
-
- Desktop (> 1024px):
- - 4-column metric cards
- - 2-column charts
- - Full feature display
- - Optimized whitespace
    \*/

/\*\*

- PERFORMANCE CONSIDERATIONS
-
- - Charts use ResponsiveContainer for adaptive sizing
- - Skeleton loaders show while mock data loads
- - Images lazy loaded (when used)
- - CSS is purged in production build
- - No unnecessary re-renders (memoization available)
- - Zustand for minimal state updates
- - CSS-in-JS kept minimal (tailwind utilities)
    \*/

/\*\*

- NEXT STEPS - BRIDGE TO PRODUCTION
-
- 1.  Remove mock data loading setTimeout delay
- 2.  Replace mock API functions with real endpoint calls
- 3.  Add error handling and retry logic
- 4.  Implement authentication/token management
- 5.  Add loading/error states to charts
- 6.  Implement real-time data updates (websockets)
- 7.  Add analytics event tracking
- 8.  Implement feature flags
- 9.  Add logging/error reporting
- 10. Performance monitoring integration
      \*/
