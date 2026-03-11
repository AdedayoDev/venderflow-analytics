/**
 * Users Page
 * User management and analytics
 */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, MoreVertical, UserPlus, Filter } from "lucide-react";
import { REAL_USERS } from "../utils/constants";

export const UsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const users = [
    ...REAL_USERS.map((user) => ({
      ...user,
      status: "Active",
      joinDate: "Mar 2024",
    })),
    {
      id: 5,
      name: "Chioma Okoro",
      email: "chioma@vendorflow.com",
      role: "Support Specialist",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      status: "Active",
      joinDate: "Jan 2024",
    },
    {
      id: 6,
      name: "Kwame Mensah",
      email: "kwame@vendorflow.com",
      role: "Developer",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      status: "Active",
      joinDate: "Feb 2024",
    },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className='flex-1 overflow-auto'
      variants={containerVariants}
      initial='hidden'
      animate='visible'
    >
      <div className='p-8'>
        {/* Header */}
        <motion.div variants={itemVariants} className='mb-8'>
          <h1 className='text-4xl font-bold bg-gradient-to-r from-vendorflow-primary to-vendorflow-accent bg-clip-text text-transparent'>
            Users & Team
          </h1>
          <p className='text-[#333333] mt-2'>
            Manage platform users and team members
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          variants={itemVariants}
          className='flex gap-4 mb-6 flex-wrap'
        >
          <div className='flex-1 min-w-64 flex items-center gap-3 px-4 py-2 rounded-lg border border-[#333333] bg-vendorflow-card'>
            <Search size={18} className='text-[#333333]' />
            <input
              type='text'
              placeholder='Search users...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='flex-1 bg-transparent outline-none text-primary placeholder-[#333333]'
            />
          </div>
          <button className='flex items-center gap-2 px-4 py-2 rounded-lg border border-[#333333] bg-vendorflow-card hover:bg-[#333333]/10 transition-colors'>
            <Filter size={18} />
            <span className='text-sm text-primary'>Filter</span>
          </button>
          <button className='flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-vendorflow-primary to-vendorflow-accent text-white hover:opacity-90 transition-opacity'>
            <UserPlus size={18} />
            <span className='text-sm'>Add User</span>
          </button>
        </motion.div>

        {/* Users Table */}
        <motion.div
          variants={itemVariants}
          className='rounded-lg border border-[#333333] bg-vendorflow-card/50 overflow-hidden'
        >
          <table className='w-full'>
            <thead>
              <tr className='border-b border-[#333333]'>
                <th className='text-left py-4 px-6 text-sm font-semibold text-[#333333]'>
                  Name
                </th>
                <th className='text-left py-4 px-6 text-sm font-semibold text-[#333333]'>
                  Email
                </th>
                <th className='text-left py-4 px-6 text-sm font-semibold text-[#333333]'>
                  Role
                </th>
                <th className='text-left py-4 px-6 text-sm font-semibold text-[#333333]'>
                  Status
                </th>
                <th className='text-left py-4 px-6 text-sm font-semibold text-[#333333]'>
                  Joined
                </th>
                <th className='text-right py-4 px-6 text-sm font-semibold text-[#333333]'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className='border-b border-[#333333]/50 hover:bg-[#333333]/10 transition-colors'
                >
                  <td className='py-4 px-6'>
                    <div className='flex items-center gap-3'>
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className='w-8 h-8 rounded-full object-cover'
                      />
                      <span className='text-sm text-primary font-medium'>
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className='py-4 px-6 text-sm text-vendorflow-border'>
                    {user.email}
                  </td>
                  <td className='py-4 px-6 text-sm text-primary'>
                    {user.role}
                  </td>
                  <td className='py-4 px-6'>
                    <span className='text-xs px-2 py-1 rounded-full bg-vendorflow-success/20 text-vendorflow-success'>
                      {user.status}
                    </span>
                  </td>
                  <td className='py-4 px-6 text-sm text-vendorflow-border'>
                    {user.joinDate}
                  </td>
                  <td className='py-4 px-6 text-right'>
                    <button className='p-1 hover:bg-[#333333]/10 rounded transition-colors'>
                      <MoreVertical size={16} className='text-[#333333]' />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* No results */}
        {filteredUsers.length === 0 && (
          <motion.div
            variants={itemVariants}
            className='text-center py-8 text-[#333333]'
          >
            <p>No users found matching your search</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
