/**
 * Conversion Rate Chart
 * Bar chart showing conversion stages
 */
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card } from "../ui/Card";

interface ConversionDataType {
  stage: string;
  count: number;
}

interface ConversionChartProps {
  data: ConversionDataType[];
}

const GRADIENT_COLORS = ["#4F46E5", "#06B6D4", "#10B981", "#F59E0B"];

export const ConversionChart: React.FC<ConversionChartProps> = ({ data }) => {
  return (
    <Card>
      <h3 className='text-lg font-semibold text-primary mb-4'>
        Conversion Funnel
      </h3>
      <ResponsiveContainer width='100%' height={300}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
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
            formatter={(value) => value.toLocaleString()}
          />
          <Bar
            dataKey='count'
            fill='#4F46E5'
            animationDuration={600}
            radius={[8, 8, 0, 0]}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={GRADIENT_COLORS[index % GRADIENT_COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};
