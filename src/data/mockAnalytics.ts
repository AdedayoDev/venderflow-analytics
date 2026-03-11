/**
 * Mock Analytics Data for vendorflow Dashboard
 * Simulates real-world analytics data for demonstration
 */

export interface MetricCard {
  title: string;
  value: string;
  change: number;
  isPositive: boolean;
  unit?: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  target: number;
}

export interface UserGrowthData {
  month: string;
  newUsers: number;
  activeUsers: number;
}

export interface TrafficSource {
  name: string;
  value: number;
  percentage: number;
}

export interface TopProduct {
  id: string;
  name: string;
  revenue: number;
  orders: number;
  growth: number;
  chart?: 'up' | 'down';
}

export interface ActivityItem {
  id: string;
  type: 'user_signup' | 'purchase' | 'alert' | 'milestone' | 'subscription';
  description: string;
  timestamp: string;
  user: {
    name: string;
    avatar?: string;
  };
}

// Revenue Analytics Data
export const revenueData: RevenueData[] = [
  { month: 'Jan', revenue: 12500, target: 15000 },
  { month: 'Feb', revenue: 18900, target: 15000 },
  { month: 'Mar', revenue: 15200, target: 15000 },
  { month: 'Apr', revenue: 22100, target: 20000 },
  { month: 'May', revenue: 28900, target: 25000 },
  { month: 'Jun', revenue: 35200, target: 30000 },
  { month: 'Jul', revenue: 38900, target: 35000 },
  { month: 'Aug', revenue: 42300, target: 40000 },
  { month: 'Sep', revenue: 45600, target: 40000 },
  { month: 'Oct', revenue: 52100, target: 50000 },
  { month: 'Nov', revenue: 58900, target: 55000 },
  { month: 'Dec', revenue: 68500, target: 65000 },
];

// User Growth Data
export const userGrowthData: UserGrowthData[] = [
  { month: 'Jan', newUsers: 420, activeUsers: 2400 },
  { month: 'Feb', newUsers: 520, activeUsers: 2920 },
  { month: 'Mar', newUsers: 380, activeUsers: 3300 },
  { month: 'Apr', newUsers: 680, activeUsers: 3980 },
  { month: 'May', newUsers: 920, activeUsers: 4900 },
  { month: 'Jun', newUsers: 1180, activeUsers: 5800 },
  { month: 'Jul', newUsers: 1420, activeUsers: 6720 },
  { month: 'Aug', newUsers: 1680, activeUsers: 7800 },
  { month: 'Sep', newUsers: 1920, activeUsers: 8900 },
  { month: 'Oct', newUsers: 2150, activeUsers: 10200 },
  { month: 'Nov', newUsers: 2380, activeUsers: 11600 },
  { month: 'Dec', newUsers: 2620, activeUsers: 13500 },
];

// Traffic Sources
export const trafficSources: TrafficSource[] = [
  { name: 'Direct', value: 45, percentage: 38 },
  { name: 'Social Media', value: 32, percentage: 27 },
  { name: 'Organic Search', value: 28, percentage: 24 },
  { name: 'Referral', value: 12, percentage: 10 },
  { name: 'Paid Ads', value: 5, percentage: 4 },
];

// Conversion Metrics
export const conversionData = [
  { stage: 'Visitors', count: 125000 },
  { stage: 'Leads', count: 8500 },
  { stage: 'Customers', count: 1200 },
  { stage: 'Retained', count: 950 },
];

// Top Products
export const topProducts: TopProduct[] = [
  {
    id: '1',
    name: 'Analytics Pro',
    revenue: 48500,
    orders: 325,
    growth: 12.5,
    chart: 'up',
  },
  {
    id: '2',
    name: 'Real-time Dashboard',
    revenue: 35200,
    orders: 218,
    growth: 8.3,
    chart: 'up',
  },
  {
    id: '3',
    name: 'Data Export Suite',
    revenue: 28900,
    orders: 156,
    growth: 5.2,
    chart: 'up',
  },
  {
    id: '4',
    name: 'Integration Hub',
    revenue: 22100,
    orders: 98,
    growth: -2.1,
    chart: 'down',
  },
  {
    id: '5',
    name: 'Custom Reports',
    revenue: 18500,
    orders: 76,
    growth: 3.8,
    chart: 'up',
  },
];

// Recent Activity
export const recentActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'user_signup',
    description: 'New user signed up from the pricing page',
    timestamp: '2 minutes ago',
    user: { name: 'Sarah Chen' },
  },
  {
    id: '2',
    type: 'purchase',
    description: 'Enterprise plan purchased',
    timestamp: '15 minutes ago',
    user: { name: 'Acme Corp' },
  },
  {
    id: '3',
    type: 'milestone',
    description: 'Reached 10,000 active users milestone',
    timestamp: '1 hour ago',
    user: { name: 'System' },
  },
  {
    id: '4',
    type: 'alert',
    description: 'API rate limit warning for user account',
    timestamp: '2 hours ago',
    user: { name: 'TechStart Inc' },
  },
  {
    id: '5',
    type: 'subscription',
    description: 'Annual subscription renewed',
    timestamp: '3 hours ago',
    user: { name: 'DataFlow Labs' },
  },
  {
    id: '6',
    type: 'user_signup',
    description: 'Sign up from LinkedIn organic search',
    timestamp: '4 hours ago',
    user: { name: 'Michael Rodriguez' },
  },
];

// Key Metrics
export const keyMetrics: MetricCard[] = [
  {
    title: 'Total Revenue',
    value: '$68,500',
    change: 15.8,
    isPositive: true,
    unit: 'Monthly',
  },
  {
    title: 'Active Users',
    value: '13,500',
    change: 22.4,
    isPositive: true,
    unit: 'Current',
  },
  {
    title: 'Conversion Rate',
    value: '4.8%',
    change: 2.1,
    isPositive: true,
    unit: 'vs last month',
  },
  {
    title: 'Customer Satisfaction',
    value: '94%',
    change: -1.2,
    isPositive: false,
    unit: 'NPS Score',
  },
];

// Revenue by Region (bonus data for extended dashboard)
export const revenueByRegion = [
  { region: 'North America', revenue: 28500, growth: 18 },
  { region: 'Europe', revenue: 22100, growth: 14 },
  { region: 'Asia Pacific', revenue: 12900, growth: 25 },
  { region: 'Others', revenue: 5000, growth: 8 },
];

// Conversion Funnel
export const conversionFunnel = [
  { name: 'Visitors', value: 100, actual: 125000 },
  { name: 'Viewed Pricing', value: 68, actual: 85000 },
  { name: 'Requested Demo', value: 22, actual: 27500 },
  { name: 'Became Customer', value: 3, actual: 3750 },
  { name: 'Paid Subscription', value: 2.4, actual: 3000 },
];

