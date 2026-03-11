/**
 * Analytics Page
 * Detailed analytics dashboard with advanced metrics
 */
import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, Activity, Zap } from "lucide-react";
import { RevenueChart } from "../components/charts/RevenueChart";
import { UserGrowthChart } from "../components/charts/UserGrowthChart";
import { TrafficChart } from "../components/charts/TrafficChart";
import { MetricCard } from "../components/ui/MetricCard";
import {
  revenueData,
  userGrowthData,
  trafficSources,
} from "../data/mockAnalytics";

export const AnalyticsPage: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className='flex-1 overflow-auto'
      variants={containerVariants}
      initial='hidden'
      animate='visible'
    >
      <div className='p-8'>
        {/* Header */}
        <motion.div variants={itemVariants} className='mb-8'>
          <h1 className='text-4xl font-bold bg-gradient-to-r from-vendorflow-primary to-vendorflow-accent bg-clip-text text-transparent'>
            Analytics Dashboard
          </h1>
          <p className='text-[#333333] mt-2'>
            Deep dive into vendor performance metrics and trends
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          variants={itemVariants}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'
        >
          <MetricCard
            title='Total Vendors'
            value='1,234'
            change={12}
            isPositive={true}
            icon={<Users size={24} />}
          />
          <MetricCard
            title='Active Sessions'
            value='856'
            change={8}
            isPositive={true}
            icon={<Activity size={24} />}
          />
          <MetricCard
            title='Engagement Rate'
            value='73.2%'
            change={5}
            isPositive={true}
            icon={<TrendingUp size={24} />}
          />
          <MetricCard
            title='Performance Score'
            value='8.7/10'
            change={3}
            isPositive={true}
            icon={<Zap size={24} />}
          />
        </motion.div>

        {/* Charts Grid */}
        <motion.div
          variants={itemVariants}
          className='grid grid-cols-1 lg:grid-cols-2 gap-6'
        >
          <div className='p-6 rounded-lg border border-vendorflow-border bg-vendorflow-card/50'>
            <h3 className='text-lg font-semibold text-primary mb-4'>
              Revenue Trends
            </h3>
            <RevenueChart data={revenueData} />
          </div>

          <div className='p-6 rounded-lg border border-vendorflow-border bg-vendorflow-card/50'>
            <h3 className='text-lg font-semibold text-primary mb-4'>
              User Growth
            </h3>
            <UserGrowthChart data={userGrowthData} />
          </div>

          <div className='p-6 rounded-lg border border-[#333333] bg-vendorflow-card/50 lg:col-span-2'>
            <h3 className='text-lg font-semibold text-primary mb-4'>
              Traffic Sources
            </h3>
            <TrafficChart data={trafficSources} />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
