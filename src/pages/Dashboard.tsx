/**
 * Main Dashboard Page
 * Displays all analytics widgets and charts
 */
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MetricCard } from "../components/ui/MetricCard";
import { RevenueChart } from "../components/charts/RevenueChart";
import { UserGrowthChart } from "../components/charts/UserGrowthChart";
import { TrafficChart } from "../components/charts/TrafficChart";
import { ConversionChart } from "../components/charts/ConversionChart";
import { TopProductsTable } from "../components/dashboard/TopProductsTable";
import { RecentActivity } from "../components/dashboard/RecentActivity";
import { CardSkeleton } from "../components/ui/Skeleton";
import { Users, TrendingUp, BarChart3, ShoppingCart } from "lucide-react";
import {
  revenueData,
  userGrowthData,
  trafficSources,
  conversionData,
  topProducts,
  recentActivity,
  keyMetrics,
} from "../data/mockAnalytics";
import { useDashboardStore } from "../store/dashboard";

export const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const setActiveMenuItem = useDashboardStore(
    (state) => state.setActiveMenuItem,
  );

  useEffect(() => {
    setActiveMenuItem("dashboard");

    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [setActiveMenuItem]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className='flex-1 overflow-auto'
      variants={containerVariants}
      initial='hidden'
      animate='visible'
    >
      <div className='p-4 sm:p-6 lg:p-8 space-y-8'>
        {/* Header */}
        <motion.div
          className='space-y-2'
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className='text-4xl font-bold bg-gradient-to-r from-vendorflow-primary to-vendorflow-accent bg-clip-text text-transparent'>
            Dashboard
          </h1>
          <p className='text-[#333333]'>
            Welcome back! Here's your business analytics overview.
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'
          variants={containerVariants}
          initial='hidden'
          animate='visible'
        >
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i}>
                <CardSkeleton />
              </div>
            ))
          ) : (
            <>
              <motion.div variants={itemVariants}>
                <MetricCard
                  title={keyMetrics[0].title}
                  value={keyMetrics[0].value}
                  change={keyMetrics[0].change}
                  isPositive={keyMetrics[0].isPositive}
                  unit={keyMetrics[0].unit}
                  icon={<ShoppingCart size={24} />}
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <MetricCard
                  title={keyMetrics[1].title}
                  value={keyMetrics[1].value}
                  change={keyMetrics[1].change}
                  isPositive={keyMetrics[1].isPositive}
                  unit={keyMetrics[1].unit}
                  icon={<Users size={24} />}
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <MetricCard
                  title={keyMetrics[2].title}
                  value={keyMetrics[2].value}
                  change={keyMetrics[2].change}
                  isPositive={keyMetrics[2].isPositive}
                  unit={keyMetrics[2].unit}
                  icon={<TrendingUp size={24} />}
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <MetricCard
                  title={keyMetrics[3].title}
                  value={keyMetrics[3].value}
                  change={keyMetrics[3].change}
                  isPositive={keyMetrics[3].isPositive}
                  unit={keyMetrics[3].unit}
                  icon={<BarChart3 size={24} />}
                />
              </motion.div>
            </>
          )}
        </motion.div>

        {/* Charts Grid - Top Row */}
        <motion.div
          className='grid grid-cols-1 lg:grid-cols-2 gap-6'
          variants={containerVariants}
          initial='hidden'
          animate='visible'
        >
          <motion.div variants={itemVariants}>
            {isLoading ? <CardSkeleton /> : <RevenueChart data={revenueData} />}
          </motion.div>
          <motion.div variants={itemVariants}>
            {isLoading ? (
              <CardSkeleton />
            ) : (
              <UserGrowthChart data={userGrowthData} />
            )}
          </motion.div>
        </motion.div>

        {/* Charts Grid - Middle Row */}
        <motion.div
          className='grid grid-cols-1 lg:grid-cols-2 gap-6'
          variants={containerVariants}
          initial='hidden'
          animate='visible'
        >
          <motion.div variants={itemVariants}>
            {isLoading ? (
              <CardSkeleton />
            ) : (
              <TrafficChart data={trafficSources} />
            )}
          </motion.div>
          <motion.div variants={itemVariants}>
            {isLoading ? (
              <CardSkeleton />
            ) : (
              <ConversionChart data={conversionData} />
            )}
          </motion.div>
        </motion.div>

        {/* Data Tables - Bottom Row */}
        <motion.div
          className='grid grid-cols-1 lg:grid-cols-3 gap-6'
          variants={containerVariants}
          initial='hidden'
          animate='visible'
        >
          <motion.div className='lg:col-span-2' variants={itemVariants}>
            {isLoading ? (
              <CardSkeleton />
            ) : (
              <TopProductsTable products={topProducts} />
            )}
          </motion.div>
          <motion.div variants={itemVariants}>
            {isLoading ? (
              <CardSkeleton />
            ) : (
              <RecentActivity activities={recentActivity} />
            )}
          </motion.div>
        </motion.div>

        {/* Footer spacer */}
        <div className='h-8' />
      </div>
    </motion.div>
  );
};
