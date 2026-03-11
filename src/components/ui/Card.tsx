/**
 * Card Component
 */
import React from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  interactive = false,
  onClick,
}) => {
  return (
    <motion.div
      className={`card ${interactive ? "card-interactive" : ""} ${className}`}
      onClick={onClick}
      whileHover={interactive ? { y: -4 } : {}}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

