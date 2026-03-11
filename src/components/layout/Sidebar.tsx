/**
 * Sidebar Component
 * Main navigation sidebar with menu items
 */
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Users,
  DollarSign,
  Settings,
  X,
} from "lucide-react";
import { useDashboardStore } from "../../store/dashboard";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "users", label: "Users", icon: Users },
  { id: "revenue", label: "Revenue", icon: DollarSign },
  { id: "settings", label: "Settings", icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { sidebarOpen, setSidebarOpen, activeMenuItem, setActiveMenuItem } =
    useDashboardStore();

  const handleMenuClick = (id: string) => {
    setActiveMenuItem(id);
  };

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className='fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden z-40'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        className='fixed lg:static left-0 top-0 h-full bg-vendorflow-card border-r border-[#333333] w-64 flex flex-col z-50 lg:z-auto'
        initial={{ x: -256 }}
        animate={{ x: sidebarOpen ? 0 : -256 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Header */}
        <div className='p-6 border-b border-[#333333] flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-vendorflow-primary to-vendorflow-accent flex items-center justify-center text-white font-bold text-sm'>
              NX
            </div>
            <div>
              <h1 className='text-lg font-bold text-text-gray-500'>vendorflow</h1>
              <p className='text-xs text-[#333333]'>Analytics</p>
            </div>
          </div>
          <motion.button
            onClick={() => setSidebarOpen(false)}
            className='lg:hidden text-[#333333] hover:text-white transition-colors'
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Menu Items */}
        <nav className='flex-1 p-4 space-y-2 overflow-y-auto'>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenuItem === item.id;

            return (
              <motion.button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-vendorflow-primary to-vendorflow-accent text-white"
                    : "text-[#333333] hover:text-white hover:bg-[#333333]/10"
                }`}
                whileHover={{ paddingLeft: 18 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={20} />
                <span className='font-medium flex-1 text-left'>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    className='w-2 h-2 rounded-full bg-white'
                    layoutId='indicator'
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className='p-4 border-t border-[#333333] space-y-3'>
          <div className='px-4 py-3 rounded-lg bg-gradient-to-r from-vendorflow-primary/10 to-vendorflow-accent/10 border border-vendorflow-primary/20'>
            <p className='text-xs font-semibold text-vendorflow-primary mb-1'>
              Version
            </p>
            <p className='text-sm font-bold text-gray-500'>1.0.0</p>
          </div>
          <p className='text-xs text-text-gray-500 text-center'>
            © 2024 vendorflow. All rights reserved.
          </p>
        </div>
      </motion.div>
    </>
  );
};
