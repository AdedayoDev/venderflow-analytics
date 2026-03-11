/**
 * Navbar Component
 * Top navigation bar with search, theme toggle, and user menu
 */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Bell, Moon, Sun, Menu, ChevronDown } from "lucide-react";
import { useDashboardStore } from "../../store/dashboard";
import { REAL_USERS } from "../../utils/constants";

export const Navbar: React.FC = () => {
  const { sidebarOpen, setSidebarOpen, theme, toggleTheme, notificationCount } =
    useDashboardStore();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Current user is the first in the REAL_USERS array
  const currentUser = REAL_USERS[0];

  return (
    <div className='sticky top-0 z-40 bg-vendorflow-card border-b border-[#333333]'>
      <div className='px-4 lg:px-8 py-4'>
        <div className='flex items-center justify-between gap-4'>
          {/* Left: Menu and Search */}
          <div className='flex items-center gap-4 flex-1'>
            <motion.button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className='lg:hidden text-vendorflow-accent hover:text-white transition-colors'
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Menu size={24} />
            </motion.button>

            {/* Search Bar */}
            <div className='hidden sm:flex items-center gap-3 flex-1 max-w-sm px-4 py-2 rounded-lg bg-vendorflow-dark border border-[#333333] hover:border-vendorflow-primary/30 transition-colors'>
              <Search size={18} className='text-[#333333]' />
              <input
                type='text'
                placeholder='Search analytics...'
                className='flex-1 bg-transparent outline-none text-sm text-white placeholder-[#333333]'
              />
            </div>
          </div>

          {/* Right: Actions */}
          <div className='flex items-center gap-2'>
            {/* Notifications */}
            <div className='relative'>
              <motion.button
                onClick={() => setShowNotifications(!showNotifications)}
                className='relative p-2 text-[#333333] hover:text-white transition-colors rounded-lg hover:bg-[#333333]/10'
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell size={20} />
                {notificationCount > 0 && (
                  <motion.span
                    className='absolute top-1 right-1 w-2 h-2 bg-vendorflow-danger rounded-full'
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <motion.div
                  className='absolute right-0 mt-2 w-80 bg-vendorflow-card border border-[#333333] rounded-lg shadow-lg p-4 space-y-3'
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h3 className='font-semibold text-text-gray-500'>Notifications</h3>
                  <div className='space-y-2 max-h-64 overflow-y-auto'>
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className='p-2 rounded bg-vendorflow-dark border border-[#333333] text-sm text-[#333333] hover:border-vendorflow-primary/30 transition-colors cursor-pointer'
                      >
                        <p className='font-medium text-white'>
                          Notification {i}
                        </p>
                        <p className='text-xs'>Just now</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className='p-2 text-[#333333] hover:text-white transition-colors rounded-lg hover:bg-[#333333]/10'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            {/* User Profile */}
            <div className='relative'>
              <motion.button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className='flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#333333]/10 transition-colors'
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className='w-8 h-8 rounded-full object-cover border border-vendorflow-primary/30'
                />
                <div className='hidden sm:flex items-center gap-1'>
                  <div>
                    <p className='text-sm font-medium text-text-gray-500'>
                      {currentUser.name}
                    </p>
                    <p className='text-xs text-[#333333]'>{currentUser.role}</p>
                  </div>
                  <ChevronDown size={16} className='text-vendorflow-border' />
                </div>
              </motion.button>

              {/* User Menu */}
              {showUserMenu && (
                <motion.div
                  className='absolute right-0 mt-2 w-48 bg-vendorflow-card border border-vendorflow-border rounded-lg shadow-lg overflow-hidden'
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className='p-4 border-b border-vendorflow-border space-y-1'>
                    <p className='font-semibold text-text-gray-500'>
                      {currentUser.name}
                    </p>
                    <p className='text-xs text-vendorflow-border'>
                      {currentUser.email}
                    </p>
                  </div>
                  <nav className='p-2 space-y-1'>
                    {["Profile", "Settings", "Help"].map((item) => (
                      <button
                        key={item}
                        className='w-full text-left px-3 py-2 rounded hover:bg-vendorflow-border/10 text-sm text-vendorflow-border hover:text-white transition-colors'
                      >
                        {item}
                      </button>
                    ))}
                  </nav>
                  <button className='w-full text-left px-3 py-2 border-t border-vendorflow-border text-sm text-vendorflow-danger hover:bg-vendorflow-danger/10 transition-colors'>
                    Logout
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
