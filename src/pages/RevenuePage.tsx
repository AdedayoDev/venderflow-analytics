/**
 * Revenue Page
 * Revenue tracking and financial analytics
 */
import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Target, Award } from "lucide-react";
import { RevenueChart } from "../components/charts/RevenueChart";
import { ConversionChart } from "../components/charts/ConversionChart";
import { MetricCard } from "../components/ui/MetricCard";
import { revenueData, conversionData } from "../data/mockAnalytics";

export const RevenuePage: React.FC = () => {
  const revenueMetrics = [
    {
      title: "Total Revenue",
      value: "$543.8K",
      change: 28,
      isPositive: true,
      icon: <DollarSign size={24} />,
    },
    {
      title: "Average Order Value",
      value: "$1,240",
      change: 12,
      isPositive: true,
      icon: <TrendingUp size={24} />,
    },
    {
      title: "Revenue Target",
      value: "89%",
      change: 5,
      isPositive: true,
      icon: <Target size={24} />,
    },
    {
      title: "Top Performer Bonus",
      value: "$52.3K",
      change: 18,
      isPositive: true,
      icon: <Award size={24} />,
    },
  ];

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
            Revenue Analytics
          </h1>
          <p className='text-[#333333] mt-2'>
            Track financial performance and revenue trends
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          variants={itemVariants}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'
        >
          {revenueMetrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              isPositive={metric.isPositive}
              icon={metric.icon}
            />
          ))}
        </motion.div>

        {/* Charts Grid */}
        <motion.div
          variants={itemVariants}
          className='grid grid-cols-1 lg:grid-cols-2 gap-6'
        >
          <div className='p-6 rounded-lg border border-vendorflow-border bg-vendorflow-card/50'>
            <h3 className='text-lg font-semibold text-primary mb-4'>
              Monthly Revenue
            </h3>
            <RevenueChart data={revenueData} />
          </div>

          <div className='p-6 rounded-lg border border-vendorflow-border bg-vendorflow-card/50'>
            <h3 className='text-lg font-semibold text-primary mb-4'>
              Conversion Goals
            </h3>
            <ConversionChart data={conversionData} />
          </div>
        </motion.div>

        {/* Revenue Breakdown */}
        <motion.div
          variants={itemVariants}
          className='mt-6 p-6 rounded-lg border border-[#333333] bg-vendorflow-card/50'
        >
          <h3 className='text-lg font-semibold text-primary mb-4'>
            Revenue by Category
          </h3>
          <div className='space-y-3'>
            {[
              { name: "Electronics", revenue: "$145.2K", percentage: 27 },
              { name: "Fashion & Beauty", revenue: "$128.5K", percentage: 24 },
              { name: "Home & Garden", revenue: "$98.3K", percentage: 18 },
              { name: "Food & Beverage", revenue: "$87.1K", percentage: 16 },
              { name: "Others", revenue: "$84.7K", percentage: 15 },
            ].map((item) => (
              <div key={item.name}>
                <div className='flex justify-between mb-1'>
                  <span className='text-sm text-primary font-medium'>
                    {item.name}
                  </span>
                  <span className='text-sm text-[#333333]'>{item.revenue}</span>
                </div>
                <div className='w-full h-2 bg-[#333333]/10 rounded-full overflow-hidden'>
                  <motion.div
                    className='h-full bg-gradient-to-r from-vendorflow-primary to-vendorflow-accent'
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
