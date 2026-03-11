/**
 * Settings Page
 * Application settings and configuration
 */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Bell, Lock, User, Palette } from "lucide-react";

export const SettingsPage: React.FC = () => {
  const [accountSettings, setAccountSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    darkMode: true,
  });

  const handleToggle = (key: keyof typeof accountSettings) => {
    setAccountSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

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

  const settingGroups = [
    {
      title: "Account Settings",
      icon: User,
      items: [
        {
          label: "Edit Profile",
          description: "Update your profile information",
        },
        {
          label: "Change Password",
          description: "Secure your account with a new password",
        },
        {
          label: "Two-Factor Authentication",
          description: "Enable additional security for your account",
        },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      toggles: [
        {
          label: "Email Notifications",
          description: "Receive updates via email",
          key: "emailNotifications",
        },
        {
          label: "Push Notifications",
          description: "Receive browser push notifications",
          key: "pushNotifications",
        },
        {
          label: "Weekly Reports",
          description: "Get weekly performance summaries",
          key: "weeklyReports",
        },
      ],
    },
    {
      title: "Privacy & Security",
      icon: Lock,
      items: [
        {
          label: "Privacy Policy",
          description: "Review our privacy practices",
        },
        {
          label: "Data Export",
          description: "Download your data in JSON format",
        },
        {
          label: "Delete Account",
          description: "Permanently delete your account",
        },
      ],
    },
    {
      title: "Appearance",
      icon: Palette,
      items: [
        { label: "Theme", description: "Choose your preferred theme" },
        {
          label: "Language",
          description: "Select your preferred language",
        },
      ],
    },
  ];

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
            Settings
          </h1>
          <p className='text-[#333333] mt-2'>
            Manage your account and application preferences
          </p>
        </motion.div>

        {/* Settings Groups */}
        <div className='space-y-6 max-w-3xl'>
          {settingGroups.map((group) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                variants={itemVariants}
                className='rounded-lg border border-[#333333] bg-vendorflow-card/50 overflow-hidden'
              >
                {/* Group Header */}
                <div className='p-6 border-b border-[#333333] flex items-center gap-3'>
                  <Icon size={24} className='text-vendorflow-primary' />
                  <h2 className='text-lg font-semibold text-primary'>
                    {group.title}
                  </h2>
                </div>

                {/* Items */}
                <div className='divide-y divide-[#333333]/50'>
                  {group.toggles
                    ? // Toggle items
                      group.toggles.map((item) => (
                        <div
                          key={item.key}
                          className='p-4 hover:bg-[#333333]/5 transition-colors'
                        >
                          <div className='flex items-center justify-between'>
                            <div>
                              <p className='text-sm font-medium text-primary'>
                                {item.label}
                              </p>
                              <p className='text-xs text-[#333333] mt-1'>
                                {item.description}
                              </p>
                            </div>
                            <motion.button
                              onClick={() =>
                                handleToggle(
                                  item.key as keyof typeof accountSettings,
                                )
                              }
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                accountSettings[
                                  item.key as keyof typeof accountSettings
                                ]
                                  ? "bg-vendorflow-primary"
                                  : "bg-[#333333]/30"
                              }`}
                              whileTap={{ scale: 0.95 }}
                            >
                              <motion.span
                                className='inline-block h-4 w-4 transform rounded-full bg-white'
                                initial={false}
                                animate={{
                                  x: accountSettings[
                                    item.key as keyof typeof accountSettings
                                  ]
                                    ? 22
                                    : 2,
                                }}
                                transition={{
                                  type: "spring",
                                  stiffness: 500,
                                  damping: 40,
                                }}
                              />
                            </motion.button>
                          </div>
                        </div>
                      ))
                    : // Regular items
                      group.items?.map((item: any) => (
                        <motion.button
                          key={item.label}
                          className='w-full p-4 hover:bg-[#333333]/5 transition-colors flex items-center justify-between group'
                          whileHover={{ paddingRight: 12 }}
                        >
                          <div className='text-left'>
                            <p className='text-sm font-medium text-primary'>
                              {item.label}
                            </p>
                            <p className='text-xs text-[#333333] mt-1'>
                              {item.description}
                            </p>
                          </div>
                          <ChevronRight
                            size={20}
                            className='text-[#333333] group-hover:text-vendorflow-primary transition-colors'
                          />
                        </motion.button>
                      ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
