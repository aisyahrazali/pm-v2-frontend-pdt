// Navigation utility functions for the main layout
import type { LucideIcon } from 'lucide-react';

export type NavigationItem = {
  id: string;
  path: string;
  label: string;
  parent?: string;
};

export type ModuleItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  color?: string;
  bgColor?: string;
  iconColor?: string;
  path?: string;
  isExternal?: boolean;
  hasNewTag?: boolean;
  hasSubscriptionTag?: boolean;
  subItems?: SubItem[];
};

export type SubItem = {
  id: string;
  label: string;
  path: string;
};

export const getAllNavigationItems = (
  coreModules: ModuleItem[] = [],
  adminModules: ModuleItem[] = [],
  plusModules: ModuleItem[] = [],
  proModules: ModuleItem[] = [],
  standaloneModules: ModuleItem[] = []
): NavigationItem[] => {
  const allItems: NavigationItem[] = [];

  // Add dashboard
  allItems.push({ id: 'dashboard', path: '/dashboard', label: 'Dashboard' });

  // Add core modules
  coreModules.forEach(module => {
    if (module.path) {
      allItems.push({ id: module.id, path: module.path, label: module.label });
    }
    if (module.subItems) {
      module.subItems.forEach(subItem => {
        allItems.push({
          id: subItem.id,
          path: subItem.path,
          label: subItem.label,
          parent: module.id
        });
      });
    }
  });

  // Add plus modules
  plusModules.forEach(module => {
    if (module.path) {
      allItems.push({ id: module.id, path: module.path, label: module.label });
    }
    if (module.subItems) {
      module.subItems.forEach(subItem => {
        allItems.push({
          id: subItem.id,
          path: subItem.path,
          label: subItem.label,
          parent: module.id
        });
      });
    }
  });

  // Add pro modules
  proModules.forEach(module => {
    if (module.path) {
      allItems.push({ id: module.id, path: module.path, label: module.label });
    }
    if (module.subItems) {
      module.subItems.forEach(subItem => {
        allItems.push({
          id: subItem.id,
          path: subItem.path,
          label: subItem.label,
          parent: module.id
        });
      });
    }
  });

  // Add standalone modules
  standaloneModules.forEach(module => {
    if (module.path) {
      allItems.push({ id: module.id, path: module.path, label: module.label });
    }
    if (module.subItems) {
      module.subItems.forEach(subItem => {
        allItems.push({
          id: subItem.id,
          path: subItem.path,
          label: subItem.label,
          parent: module.id
        });
      });
    }
  });

  // Add admin modules
  adminModules.forEach(module => {
    if (module.path) {
      allItems.push({ id: module.id, path: module.path, label: module.label });
    }
    if (module.subItems) {
      module.subItems.forEach(subItem => {
        allItems.push({
          id: subItem.id,
          path: subItem.path,
          label: subItem.label,
          parent: module.id
        });
      });
    }
  });

  return allItems;
};

export const getPathFromId = (
  id: string,
  coreModules: ModuleItem[] = [],
  adminModules: ModuleItem[] = [],
  plusModules: ModuleItem[] = [],
  proModules: ModuleItem[] = [],
  standaloneModules: ModuleItem[] = []
): string => {
  const navigationItems = getAllNavigationItems(coreModules, adminModules, plusModules, proModules, standaloneModules);
  const item = navigationItems.find(item => item.id === id);
  return item?.path || `/${id}`;
};

export const getIdFromPath = (
  path: string,
  coreModules: ModuleItem[] = [],
  adminModules: ModuleItem[] = [],
  plusModules: ModuleItem[] = [],
  proModules: ModuleItem[] = [],
  standaloneModules: ModuleItem[] = []
): string => {
  const navigationItems = getAllNavigationItems(coreModules, adminModules, plusModules, proModules, standaloneModules);
  const item = navigationItems.find(item => item.path === path);
  return item?.id || path.replace(/^\//, '') || 'dashboard';
};

export const navigateToId = (
  id: string,
  navigate?: (path: string) => void,
  coreModules: ModuleItem[] = [],
  adminModules: ModuleItem[] = [],
  plusModules: ModuleItem[] = [],
  proModules: ModuleItem[] = [],
  standaloneModules: ModuleItem[] = []
) => {
  const path = getPathFromId(id, coreModules, adminModules, plusModules, proModules, standaloneModules);
  if (navigate) {
    navigate(path);
  } else {
    window.location.href = path;
  }
};
