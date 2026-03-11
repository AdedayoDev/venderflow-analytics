/**
 * Revenue Analytics Chart
 * Line chart showing revenue growth with target
 */
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { RevenueData } from "../../data/mockAnalytics";
import { Card } from "../ui/Card";

interface RevenueChartProps {
  data: RevenueData[];
}

export const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
  return (
    <Card className='h-full'>
      <h3 className='text-lg font-semibold text-primary mb-4'>
        Revenue Analytics
      </h3>
      <ResponsiveContainer width='100%' height={300}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id='colorRevenue' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='5%' stopColor='#4F46E5' stopOpacity={0.8} />
              <stop offset='95%' stopColor='#4F46E5' stopOpacity={0} />
            </linearGradient>
            <linearGradient id='colorTarget' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='5%' stopColor='#06B6D4' stopOpacity={0.8} />
              <stop offset='95%' stopColor='#06B6D4' stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray='3 3' stroke='rgba(0, 0, 0, 0.1)' />
          <XAxis stroke='rgb(107, 114, 128)' />
          <YAxis stroke='rgb(107, 114, 128)' />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #333333",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "#1F2937" }}
          />
          <Legend />
          <Line
            type='monotone'
            dataKey='revenue'
            stroke='#4F46E5'
            strokeWidth={2}
            dot={{ fill: "#4F46E5", r: 4 }}
            activeDot={{ r: 6 }}
            fillOpacity={1}
            fill='url(#colorRevenue)'
          />
          <Line
            type='monotone'
            dataKey='target'
            stroke='#06B6D4'
            strokeWidth={2}
            dot={{ fill: "#06B6D4", r: 4 }}
            activeDot={{ r: 6 }}
            strokeDasharray='5 5'
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};
