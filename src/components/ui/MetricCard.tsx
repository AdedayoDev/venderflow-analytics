/**
 * Metric Card Component
 * Displays key metrics with value, change, and trend
 */
import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "./Card";
import { formatPercentage } from "../../utils/formatting";

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  isPositive: boolean;
  unit?: string;
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive,
  unit,
  icon,
}) => {
  return (
    <Card className='h-full'>
      <div className='flex items-start justify-between'>
        <div className='flex-1'>
          <p className='text-sm font-medium text-text-tertiary mb-2'>{title}</p>
          <h3 className='text-3xl font-bold text-text-primary mb-2'>{value}</h3>
          {unit && <p className='text-xs text-text-tertiary'>{unit}</p>}
        </div>
        {icon && (
          <div className='text-vendorflow-primary opacity-50'>{icon}</div>
        )}
      </div>

      <motion.div
        className={`flex items-center gap-2 mt-4 ${
          isPositive ? "text-vendorflow-success" : "text-vendorflow-danger"
        }`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        <span className='text-sm font-semibold'>
          {formatPercentage(change)}
        </span>
      </motion.div>
    </Card>
  );
};

