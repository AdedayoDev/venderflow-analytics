/**
 * Loading Skeleton Component
 */
import React from "react";

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  circle?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = "100%",
  height = "1rem",
  className = "",
  circle = false,
}) => {
  return (
    <div
      className={`animate-shimmer ${circle ? "rounded-full" : "rounded"} ${className}`}
      style={{
        width,
        height,
        backgroundColor: "rgba(255, 255, 255, 0.05)",
      }}
    />
  );
};

// Skeleton for cards
export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className='card space-y-4'>
          <Skeleton height='1.5rem' width='60%' />
          <Skeleton height='1rem' width='100%' />
          <Skeleton height='1rem' width='80%' />
        </div>
      ))}
    </>
  );
};

