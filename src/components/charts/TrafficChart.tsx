/**
 * Traffic Sources Pie Chart
 */
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrafficSource } from "../../data/mockAnalytics";
import { Card } from "../ui/Card";

interface TrafficChartProps {
  data: TrafficSource[];
}

const COLORS = ["#4F46E5", "#06B6D4", "#10B981", "#F59E0B", "#EF4444"];

export const TrafficChart: React.FC<TrafficChartProps> = ({ data }) => {
  return (
    <Card>
      <h3 className='text-lg font-semibold text-primary mb-4'>
        Traffic Sources
      </h3>
      <ResponsiveContainer width='100%' height={300}>
        <PieChart>
          <Pie
            data={data}
            cx='50%'
            cy='50%'
            labelLine={false}
            label={({ name, percentage }) => `${name} ${percentage}%`}
            outerRadius={80}
            fill='#8884d8'
            dataKey='value'
            animationBegin={0}
            animationDuration={600}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #333333",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "#1F2937" }}
            formatter={(value, name) => [value, name]}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};
