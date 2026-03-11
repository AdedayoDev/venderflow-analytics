/**
 * Zustand Store for Dashboard State Management
 * Handles loading states, theme, and sidebar state
 */

import { create } from 'zustand';

export type Theme = 'dark' | 'light';

interface DashboardStore {
  // Theme
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;

  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Loading states
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Active menu item
  activeMenuItem: string;
  setActiveMenuItem: (item: string) => void;

  // Search state
  searchOpen: boolean;
  toggleSearch: () => void;

  // Notifications
  notificationCount: number;
  setNotificationCount: (count: number) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  // Theme
  theme: 'dark',
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'dark' ? 'light' : 'dark',
    })),
  setTheme: (theme) => set({ theme }),

  // Sidebar
  sidebarOpen: true,
  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  // Loading
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),

  // Active menu
  activeMenuItem: 'dashboard',
  setActiveMenuItem: (item) => set({ activeMenuItem: item }),

  // Search
  searchOpen: false,
  toggleSearch: () =>
    set((state) => ({
      searchOpen: !state.searchOpen,
    })),

  // Notifications
  notificationCount: 3,
  setNotificationCount: (count) => set({ notificationCount: count }),
}));

