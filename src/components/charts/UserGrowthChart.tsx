/**
 * User Growth Chart
 * Area chart showing new users and active users
 */
import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { UserGrowthData } from "../../data/mockAnalytics";
import { Card } from "../ui/Card";

interface UserGrowthChartProps {
  data: UserGrowthData[];
}

export const UserGrowthChart: React.FC<UserGrowthChartProps> = ({ data }) => {
  return (
    <Card className='h-full'>
      <h3 className='text-lg font-semibold text-primary mb-4'>
        User Growth Trends
      </h3>
      <ResponsiveContainer width='100%' height={300}>
        <AreaChart
          data={data}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id='colorNewUsers' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='5%' stopColor='#10B981' stopOpacity={0.8} />
              <stop offset='95%' stopColor='#10B981' stopOpacity={0} />
            </linearGradient>
            <linearGradient id='colorActiveUsers' x1='0' y1='0' x2='0' y2='1'>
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
          <Area
            type='monotone'
            dataKey='newUsers'
            stroke='#10B981'
            fillOpacity={1}
            fill='url(#colorNewUsers)'
            isAnimationActive={true}
          />
          <Area
            type='monotone'
            dataKey='activeUsers'
            stroke='#06B6D4'
            fillOpacity={1}
            fill='url(#colorActiveUsers)'
            isAnimationActive={true}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};
