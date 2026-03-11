/**
 * Recent Activity Feed Component
 */
import React from "react";
import { motion } from "framer-motion";
import {
  UserPlus,
  ShoppingCart,
  AlertCircle,
  Zap,
  Repeat2,
} from "lucide-react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { ActivityItem } from "../../data/mockAnalytics";

interface RecentActivityProps {
  activities: ActivityItem[];
}

const activityIcons = {
  user_signup: UserPlus,
  purchase: ShoppingCart,
  alert: AlertCircle,
  milestone: Zap,
  subscription: Repeat2,
};

const activityBadgeVariant = {
  user_signup: "success" as const,
  purchase: "primary" as const,
  alert: "warning" as const,
  milestone: "primary" as const,
  subscription: "info" as const,
};

export const RecentActivity: React.FC<RecentActivityProps> = ({
  activities,
}) => {
  return (
    <Card>
      <div className='flex items-center justify-between mb-4'>
        <h3 className='text-lg font-semibold text-white'>Recent Activity</h3>
        <button className='text-sm text-vendorflow-accent hover:text-white transition-colors'>
          View All →
        </button>
      </div>

      <div className='space-y-3'>
        {activities.map((activity, index) => {
          const Icon = activityIcons[activity.type];
          const variant = activityBadgeVariant[activity.type];

          return (
            <motion.div
              key={activity.id}
              className='flex items-start gap-3 p-3 rounded-lg hover:bg-vendorflow-border/10 transition-colors cursor-pointer'
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className='flex-shrink-0 w-10 h-10 rounded-lg bg-vendorflow-border/20 flex items-center justify-center text-vendorflow-accent'>
                <Icon size={18} />
              </div>

              <div className='flex-1 min-w-0'>
                <p className='text-sm font-medium text-white mb-1'>
                  {activity.user.name}
                </p>
                <p className='text-xs text-vendorflow-border line-clamp-2'>
                  {activity.description}
                </p>
                <p className='text-xs text-vendorflow-border mt-1'>
                  {activity.timestamp}
                </p>
              </div>

              <Badge variant={variant as any} className='text-xs flex-shrink-0'>
                {activity.type.replace("_", " ")}
              </Badge>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
};

