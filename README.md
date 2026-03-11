# Nexlytics Analytics Dashboard 📊

A production-quality, modern analytics dashboard built with React, TypeScript, and Tailwind CSS. Designed to look like a real SaaS product with smooth animations, responsive layout, and professional UI/UX.

![Nexlytics Dashboard](https://img.shields.io/badge/React-19-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-blue) ![Vite](https://img.shields.io/badge/Vite-7.3-purple)

## 🎯 Features

### Design & UX

- **Modern Glassmorphism** - Frosted glass effect with backdrop blur
- **Smooth Animations** - Framer Motion for page transitions and micro-interactions
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Dark Mode** - Beautiful dark theme with professional color palette
- **Brand Colors** - Indigo primary (#4F46E5) with cyan accents (#06B6D4)

### Analytics Widgets

- 📈 **Revenue Analytics** - Line chart with target vs actual revenue
- 👥 **User Growth** - Area chart showing user trends
- 🔗 **Traffic Sources** - Pie chart breakdown by source
- 🎯 **Conversion Funnel** - Bar chart conversion stages
- 🏆 **Top Products** - Table with revenue and growth metrics
- 📋 **Recent Activity** - Timeline feed of user events
- 📊 **KPI Cards** - 4 key metrics with trend indicators

### Navigation

- **Sidebar** - Collapsible navigation menu with 6 main sections
- **Top Navbar** - Search, notifications, theme toggle, user profile
- **Active Route Highlighting** - Visual feedback for current page
- **Mobile Drawer** - Sidebar becomes drawer on mobile devices

### Components

- **Reusable UI Library** - Button, Card, Badge, Skeleton, MetricCard
- **Chart Components** - Pre-configured Recharts with custom styling
- **Loading States** - Skeleton loaders for better perceived performance
- **Micro-interactions** - Hover effects, animated transitions, scroll animations

### State Management

- **Zustand Store** - Lightweight global state for UI (theme, sidebar, menu)
- **Mock API Layer** - Realistic API simulation with network delays
- **Mock Data** - 12 months of realistic analytics data

## 🚀 Quick Start

### Prerequisites

- Node.js 16.0 or higher
- npm 7.0 or higher

### Installation

```bash
# Clone or download the project
cd dashboard-analytics

# Install dependencies (use legacy-peer-deps for React 19 compatibility)
npm install --legacy-peer-deps

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview  # Preview the production build locally
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/           # Sidebar, Navbar, Layout
│   ├── charts/           # Recharts components
│   ├── ui/              # Button, Card, Badge, Skeleton
│   └── dashboard/       # TopProductsTable, RecentActivity
├── pages/
│   └── Dashboard.tsx    # Main dashboard page
├── services/
│   └── api.ts           # Mock API service
├── data/
│   └── mockAnalytics.ts # Analytics mock data
├── store/
│   └── dashboard.ts     # Zustand state management
├── hooks/
│   └── index.ts         # Custom React hooks
├── utils/
│   ├── formatting.ts    # Format utilities
│   └── constants.ts     # Branding & config
├── styles/
│   └── globals.css      # Global styles & animations
├── App.jsx              # Main component
└── main.jsx             # Entry point
```

## 🛠️ Tech Stack

| Technology    | Version | Purpose               |
| ------------- | ------- | --------------------- |
| React         | 19      | UI framework          |
| TypeScript    | 5.3     | Type safety           |
| Tailwind CSS  | 3.4     | Utility CSS framework |
| Framer Motion | 11      | Animations            |
| Recharts      | 2.10    | Data visualization    |
| Zustand       | 4.4     | State management      |
| Lucide React  | 0.408   | Icons                 |
| Vite          | 7.3     | Build tool            |

## 🎨 Design System

### Brand Colors

- **Primary**: `#4F46E5` (Indigo)
- **Accent**: `#06B6D4` (Cyan)
- **Success**: `#10B981` (Green)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)
- **Dark BG**: `#0F172A`
- **Card BG**: `#1E293B`

### Key Features

- **Gradients**: Linear gradients for headers and accents
- **Shadows**: Glow effects for depth
- **Animations**: Smooth transitions and micro-interactions
- **Typography**: Professional Inter font family
- **Spacing**: Consistent rhythm and visual hierarchy

## 📊 Mock Data

The dashboard includes comprehensive mock data:

- 12 months of revenue trends
- User growth statistics
- Traffic source breakdown
- Top 5 products with performance metrics
- 6 recent activity items
- Conversion funnel data
- Regional revenue breakdown

All data is realistic and simulates a real analytics platform.

## 🔧 Customization

### Change Brand Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  'nexlytics-primary': '#YOUR_COLOR',
  'nexlytics-accent': '#YOUR_COLOR',
}
```

### Update Company Name

Edit `src/utils/constants.ts`:

```typescript
export const APP_CONFIG = {
  name: "Your Company Name",
  description: "Your description",
  version: "1.0.0",
};
```

### Add Real Data

Replace mock API calls in `src/services/api.ts` with real backend endpoints:

```typescript
export async function getDashboardMetrics() {
  const response = await fetch("/api/metrics");
  return response.json();
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px - Single column, drawer sidebar
- **Tablet**: 640px - 1024px - 2 column layout
- **Desktop**: > 1024px - Full 3-4 column layout

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance
- Focus indicators on buttons

## 🚀 Performance

- Code splitting with Vite
- Lazy component loading
- CSS purged in production
- Tree shaking enabled
- Optimized bundle size (~200KB gzipped)

## 📝 API Integration

The dashboard is ready for real backend integration. To connect your API:

1. Update endpoints in `src/services/api.ts`
2. Replace mock data with API responses
3. Update types as needed
4. Implement error handling

## 🐛 Troubleshooting

### Port in Use

```bash
npm run dev -- --port 3001
```

### Dependency Issues

```bash
npm install --legacy-peer-deps --force
```

## 📄 License

This is a portfolio project created as a demonstration of modern frontend development practices.

## 🤝 Contributing

Feel free to fork, modify, and use this dashboard as a template for your projects.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

Happy coding! 🚀
