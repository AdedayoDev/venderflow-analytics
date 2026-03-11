/**
 * Reports Page
 * Comprehensive reports and data exports
 */
import React from "react";
import { motion } from "framer-motion";
import { Download, Filter, Calendar } from "lucide-react";

export const ReportsPage: React.FC = () => {
  const reports = [
    {
      id: "monthly",
      title: "Monthly Report",
      description: "Comprehensive monthly performance summary",
      date: "March 2024",
      fileSize: "2.4 MB",
    },
    {
      id: "quarterly",
      title: "Quarterly Report",
      description: "Q1 2024 performance analysis",
      date: "Q1 2024",
      fileSize: "5.1 MB",
    },
    {
      id: "annual",
      title: "Annual Report",
      description: "Full year 2023 comprehensive review",
      date: "2023",
      fileSize: "8.7 MB",
    },
    {
      id: "vendor",
      title: "Vendor Performance Report",
      description: "Top performing vendors analysis",
      date: "March 2024",
      fileSize: "3.2 MB",
    },
    {
      id: "sales",
      title: "Sales Analysis Report",
      description: "Detailed sales metrics and trends",
      date: "March 2024",
      fileSize: "4.1 MB",
    },
    {
      id: "forecast",
      title: "Sales Forecast Report",
      description: "Projected sales for Q2 2024",
      date: "Q2 2024",
      fileSize: "1.8 MB",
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
            Reports
          </h1>
          <p className='text-[#333333] mt-2'>
            Access and download performance reports
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          variants={itemVariants}
          className='flex gap-4 mb-6 flex-wrap'
        >
          <button className='flex items-center gap-2 px-4 py-2 rounded-lg border border-[#333333] bg-vendorflow-card hover:bg-[#333333]/10 transition-colors'>
            <Filter size={18} />
            <span className='text-sm text-primary'>Filter</span>
          </button>
          <button className='flex items-center gap-2 px-4 py-2 rounded-lg border border-[#333333] bg-vendorflow-card hover:bg-[#333333]/10 transition-colors'>
            <Calendar size={18} />
            <span className='text-sm text-primary'>Date Range</span>
          </button>
        </motion.div>

        {/* Reports Grid */}
        <motion.div
          variants={itemVariants}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
        >
          {reports.map((report) => (
            <motion.div
              key={report.id}
              className='p-4 rounded-lg border border-[#333333] bg-vendorflow-card hover:bg-[#333333]/10 transition-colors cursor-pointer'
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <h3 className='font-semibold text-primary mb-1'>
                {report.title}
              </h3>
              <p className='text-sm text-[#333333] mb-3'>
                {report.description}
              </p>
              <div className='flex items-center justify-between text-xs'>
                <span className='text-[#333333]'>
                  {report.date} • {report.fileSize}
                </span>
                <button className='p-1 hover:bg-vendorflow-primary/20 rounded transition-colors text-vendorflow-primary'>
                  <Download size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
