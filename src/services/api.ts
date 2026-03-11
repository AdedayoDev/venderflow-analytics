/**
 * API Service Layer
 * Simulates backend API calls with mock data
 * Ready for real backend integration when available
 */

import {
  revenueData,
  userGrowthData,
  trafficSources,
  conversionData,
  topProducts,
  recentActivity,
  keyMetrics,
  revenueByRegion,
  conversionFunnel,
} from '../data/mockAnalytics';

// Simulate network delay
const delay = (ms: number = 800) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Get dashboard metrics (KPIs)
 */
export async function getDashboardMetrics() {
  await delay(600);
  return {
    success: true,
    data: keyMetrics,
  };
}

/**
 * Get revenue analytics data
 */
export async function getRevenueAnalytics() {
  await delay(700);
  return {
    success: true,
    data: revenueData,
    totalRevenue: revenueData.reduce((sum, item) => sum + item.revenue, 0),
  };
}

/**
 * Get user growth data
 */
export async function getUserGrowthData() {
  await delay(650);
  return {
    success: true,
    data: userGrowthData,
    totalUsers: userGrowthData[userGrowthData.length - 1].activeUsers,
  };
}

/**
 * Get traffic sources breakdown
 */
export async function getTrafficSources() {
  await delay(500);
  return {
    success: true,
    data: trafficSources,
  };
}

/**
 * Get conversion funnel data
 */
export async function getConversionMetrics() {
  await delay(650);
  return {
    success: true,
    data: conversionData,
    conversionRate: '4.8%',
  };
}

/**
 * Get top products/services
 */
export async function getTopProducts() {
  await delay(800);
  return {
    success: true,
    data: topProducts,
  };
}

/**
 * Get recent activity feed
 */
export async function getRecentActivity(limit?: number) {
  await delay(500);
  const activities = limit ? recentActivity.slice(0, limit) : recentActivity;
  return {
    success: true,
    data: activities,
  };
}

/**
 * Get revenue by region
 */
export async function getRevenueByRegion() {
  await delay(700);
  return {
    success: true,
    data: revenueByRegion,
  };
}

/**
 * Get conversion funnel with percentages
 */
export async function getConversionFunnel() {
  await delay(650);
  return {
    success: true,
    data: conversionFunnel,
  };
}

/**
 * Batch API call to load all dashboard data at once
 * Useful for initial dashboard load
 */
export async function loadDashboardData() {
  try {
    const [
      metrics,
      revenue,
      userGrowth,
      traffic,
      conversion,
      products,
      activity,
    ] = await Promise.all([
      getDashboardMetrics(),
      getRevenueAnalytics(),
      getUserGrowthData(),
      getTrafficSources(),
      getConversionMetrics(),
      getTopProducts(),
      getRecentActivity(5),
    ]);

    return {
      success: true,
      data: {
        metrics: metrics.data,
        revenue: revenue.data,
        userGrowth: userGrowth.data,
        traffic: traffic.data,
        conversion: conversion.data,
        products: products.data,
        activity: activity.data,
        totalRevenue: revenue.totalRevenue,
        totalUsers: userGrowth.totalUsers,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: 'Failed to load dashboard data',
    };
  }
}

/**
 * Higher-order function to handle API errors
 */
export function createApiCall<T>(
  apiFunc: () => Promise<{ success: boolean; data: T }>
): () => Promise<{ success: boolean; data?: T; error?: string }> {
  return async () => {
    try {
      const result = await apiFunc();
      if (!result.success) {
        throw new Error('API request failed');
      }
      return result;
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  };
}

