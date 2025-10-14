import {
  AlertTriangle,
  Bell,
  BookOpen,
  Building2,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Crown,
  ExternalLink,
  FileBarChart,
  HardHat,
  LayoutDashboard,
  Mail,
  Menu,
  MessageSquare,
  Receipt,
  Settings,
  Shield,
  Store,
  TrendingUp,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
  Wrench,
  X
} from 'lucide-react';
import logoExpand from '../../assets/logo_expand.png';
import logoMin from '../../assets/logo_min.png';
import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { Separator } from '../../components/ui/separator';
import { type SiteData } from '../../features/main/Building/assets/Site.constants';
import { canSelectSites } from '../../features/shared/Auth/utils/adminRoleUtils';
import { BreadcrumbNav } from '../ui/BreadcrumbNav';
import { SiteSelector } from '../ui/SiteSelector';
import {
  getIdFromPath,
  getPathFromId,
  navigateToId,
  type ModuleItem,
  type SubItem
} from './MainLayout.utils';

// Core Plan Modules
const coreModules: ModuleItem[] = [
  {
    id: 'building',
    label: 'Building',
    icon: Building2,
    color: 'text-module-building',
    bgColor: 'bg-module-building',
    iconColor: 'text-icon-2',
    subItems: [
      { id: 'building-site', label: 'Site', path: '/building/site' },
      { id: 'building-property', label: 'Property', path: '/building/property' },
      { id: 'building-level', label: 'Level', path: '/building/level' },
      { id: 'building-unit', label: 'Unit', path: '/building/unit' },
    ]
  },
  {
    id: 'user',
    label: 'User',
    icon: UserCog,
    color: 'text-module-role',
    bgColor: 'bg-module-role',
    iconColor: 'text-icon-3',
    subItems: [
      { id: 'role-admin', label: 'Admin', path: '/role/admin' },
      { id: 'role-user', label: 'User', path: '/role/user' },
      { id: 'role-hierarchy', label: 'Hierarchy', path: '/role/hierarchy' }
    ]
  },
  {
    id: 'management',
    label: 'Management',
    icon: ClipboardList,
    color: 'text-module-management',
    bgColor: 'bg-module-management',
    iconColor: 'text-icon-4',
    subItems: [
      { id: 'management-info', label: 'E-Info', path: '/management/e-info' },
      { id: 'management-document', label: 'E-Document', path: '/management/e-document' },
      { id: 'management-contact', label: 'E-Contact', path: '/management/e-contact' },
      { id: 'management-form', label: 'E-Form', path: '/management/e-form' },
      { id: 'management-polling', label: 'E-Polling', path: '/management/e-polling' }
    ]
  },
  {
    id: 'community',
    label: 'Community',
    icon: MessageSquare,
    color: 'text-module-community',
    bgColor: 'bg-module-community',
    iconColor: 'text-icon-5',
    subItems: [
      { id: 'community-feedback', label: 'Feedback/Inquiry', path: '/community/feedback-inquiry' },
      { id: 'community-discussion', label: 'Discussion', path: '/community/discussion' }
    ]
  },
  {
    id: 'emergency',
    label: 'Emergency',
    icon: AlertTriangle,
    color: 'text-module-emergency',
    bgColor: 'bg-module-emergency',
    iconColor: 'text-icon-6',
    subItems: [
      { id: 'emergency-rollcall', label: 'Roll Call', path: '/emergency/roll-call' },
      { id: 'emergency-history', label: 'Emergency Event History', path: '/emergency/emergency-event-history' },
      { id: 'emergency-panic', label: 'Panic Button', path: '/emergency/panic-button' }
    ]
  },
];

// Plus Plan Modules
const plusModules: ModuleItem[] = [
  {
    id: 'e-billing',
    label: 'E-Billing',
    icon: Receipt,
    color: 'text-emerald-600',
    iconColor: 'text-icon-7',
    path: '/e-billing',
    isExternal: true
  },
  {
    id: 'tenants',
    label: 'Tenants',
    icon: UserCheck,
    color: 'text-blue-600',
    iconColor: 'text-icon-8',
    path: '/tenants',
    isExternal: true
  },
  {
    id: 'visitor',
    label: 'Visitor',
    icon: Users,
    color: 'text-purple-600',
    iconColor: 'text-icon-9',
    path: '/visitor',
    isExternal: true
  },
  {
    id: 'iot',
    label: 'IoT',
    icon: Shield,
    color: 'text-red-600',
    iconColor: 'text-icon-10',
    path: '/iot',
    isExternal: true
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    icon: Wrench,
    color: 'text-orange-600',
    iconColor: 'text-icon-11',
    path: '/maintenance',
    isExternal: true
  },
  {
    id: 'developer',
    label: 'Developer',
    icon: HardHat,
    color: 'text-module-developer',
    bgColor: 'bg-module-developer',
    iconColor: 'text-icon-12',
    subItems: [
      { id: 'developer-keys', label: 'Key Collection', path: '/developer/key-collection' },
      { id: 'developer-defects', label: 'Defect Management', path: '/developer/defect-management' },
      { id: 'developer-appointments', label: 'Developer Appointment', path: '/developer/developer-appointment' }
    ]
  },
];

// Pro Plan Modules
const proModules: ModuleItem[] = [
  {
    id: 'parking',
    label: 'Parking',
    icon: Car,
    color: 'text-slate-600',
    iconColor: 'text-icon-13',
    path: '/parking',
    isExternal: true
  },
  {
    id: 'commercial',
    label: 'Commercial',
    icon: Store,
    color: 'text-indigo-600',
    iconColor: 'text-icon-14',
    path: '/commercial',
    isExternal: true
  },
  {
    id: 'library-new',
    label: 'Library',
    icon: BookOpen,
    color: 'text-indigo-600',
    iconColor: 'text-icon-15',
    path: '/library-new',
    isExternal: true
  },
  {
    id: 'hr-services',
    label: 'HR Services',
    icon: UserPlus,
    color: 'text-blue-600',
    iconColor: 'text-icon-16',
    path: '/hr-services',
    hasNewTag: true
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: TrendingUp,
    hasSubscriptionTag: true,
    color: 'text-pink-600',
    path: '/analytics',
    iconColor: 'text-icon-17'
  },
];

// Standalone Modules (Reports & Settings)
const standaloneModules: ModuleItem[] = [
  {
    id: 'reports',
    label: 'Reports',
    icon: FileBarChart,
    color: 'text-module-reports',
    bgColor: 'bg-module-reports',
    iconColor: 'text-icon-18',
    subItems: [
      { id: 'reports-general', label: 'Reports', path: '/reports/general-reports' },
      { id: 'reports-audit', label: 'Audit Trails', path: '/reports/audit-trails' },
      { id: 'reports-security', label: 'Security Call Logs', path: '/reports/security-call-logs' }
    ]
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    color: 'text-module-settings',
    bgColor: 'bg-module-settings',
    iconColor: 'text-icon-19',
    subItems: [
      { id: 'settings-greeting', label: 'Greeting Message', path: '/settings/greeting-message' },
      { id: 'settings-modules', label: 'Module Settings', path: '/settings/module-settings' },
      { id: 'settings-holidays', label: 'Work & Public Holidays', path: '/settings/work-public-holidays' },
    ]
  },
];

const adminModules: ModuleItem[] = [
  {
    id: 'admin-company',
    label: 'Company',
    icon: Users,
    color: 'text-module-building',
    bgColor: 'bg-module-building',
    iconColor: 'text-icon-2',
    path: '/_admin_/company',
  },
  {
    id: 'admin-security',
    label: 'Security',
    icon: Users,
    color: 'text-module-building',
    bgColor: 'bg-module-building',
    iconColor: 'text-icon-2',
    path: '/_admin_/security',
  },
  {
    id: 'admin-email',
    label: 'Email',
    icon: Mail,
    color: 'text-module-email',
    bgColor: 'bg-module-email',
    iconColor: 'text-icon-4',
    subItems: [
      {
        id: 'admin-email-template',
        label: 'Template',
        path: '/_admin_/email/template'
      },
      {
        id: 'admin-email-emailLog',
        label: 'Log Email',
        path: '/_admin_/email/log-email'
      },
      {
        id: 'admin-email-bounceEmail',
        label: 'BounceEmail',
        path: '/_admin_/email/bounce-email'
      }
    ]
  },
  {
    id: 'admin-auditLog',
    label: 'Audit Log',
    icon: Users,
    color: 'text-module-building',
    bgColor: 'bg-module-building',
    iconColor: 'text-icon-2',
    path: '/_admin_/audit-log',
  },
];

type LayoutProps = {
  breadcrumbItems?: { label: string; href?: string }[];
};

export function MainLayout({ breadcrumbItems: providedBreadcrumbItems }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate(); // Add the navigate hook

  // Generate dynamic breadcrumbs for E-Document page
  const breadcrumbItems = React.useMemo(() => {
    if (location.pathname === '/management/e-document') {
      const searchParams = new URLSearchParams(location.search);
      const currentPath = searchParams.get('path') || '/';
      const currentTab = searchParams.get('tab') || 'general';

      const items = [{ label: 'E-Document', href: '/management/e-document' }];

      // Add tab if not general
      const tabLabels: Record<string, string> = {
        general: 'General',
        unit: 'Unit',
        tenant: 'Tenant'
      };

      if (currentTab !== 'general') {
        items.push({ label: tabLabels[currentTab] });
      }

      // Add path segments
      if (currentPath !== '/') {
        const pathParts = currentPath.split('/').filter(Boolean);
        pathParts.forEach((part, index) => {
          const pathUpToHere = '/' + pathParts.slice(0, index + 1).join('/');
          const params = new URLSearchParams();
          if (currentTab !== 'general') params.set('tab', currentTab);
          params.set('path', pathUpToHere);
          items.push({
            label: part,
            href: `/management/e-document?${params.toString()}`
          });
        });
      }

      return items;
    }

    return providedBreadcrumbItems;
  }, [location.pathname, location.search, providedBreadcrumbItems]);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [expandedModules, setExpandedModules] = React.useState<Set<string>>(new Set());
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    const collapsed = saved === 'true';
    console.log('MainLayout: Initializing sidebar collapsed state:', collapsed, 'from localStorage:', saved);
    return collapsed;
  });
  const [flyoverModule, setFlyoverModule] = React.useState<string | null>(null);
  const [flyoverPosition, setFlyoverPosition] = React.useState<{ top: number; left: number } | null>(null);
  const [mobileProfileOpen, setMobileProfileOpen] = React.useState(false);
  const [desktopProfileOpen, setDesktopProfileOpen] = React.useState(false);

  const pendingAlertsCount = 2;

  // Note: We don't need a click-outside handler anymore as DropdownMenu component handles this internally

  const handleLogout = () => {
    // Clear session storage
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('refresh_token');
    sessionStorage.removeItem('token_type');
    sessionStorage.removeItem('token_expires_in');
    sessionStorage.removeItem('token_timestamp');
    sessionStorage.removeItem('isAuthenticated');
    sessionStorage.removeItem('isAdminAuthenticated');

    // Clear local storage for backward compatibility
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('isAdminAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');

    navigate('/login'); // Main portal login page
  };

  // Helper function to get current page from pathname using the new ID mapping
  const getCurrentPage = () => {
    const currentPath = location.pathname;
    return getIdFromPath(currentPath, coreModules, adminModules, plusModules, proModules, standaloneModules);
  };

  const currentPage = getCurrentPage();

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => {
      const newSet = new Set<string>();
      // If the clicked module is already expanded, close it (empty set)
      // If it's not expanded, open only this module (set with just this moduleId)
      if (!prev.has(moduleId)) {
        newSet.add(moduleId);
      }
      return newSet;
    });
  };

  const findModuleWithSubItem = (pageId: string) => {
    const allModules = [...coreModules, ...plusModules, ...proModules, ...standaloneModules, ...adminModules];
    return allModules.find(module =>
      module.subItems?.some(item => item.id === pageId)
    );
  };

  // Auto-expand module if current page is a sub-item
  React.useEffect(() => {
    if (!sidebarCollapsed) {
      const currentModule = findModuleWithSubItem(currentPage);
      if (currentModule) {
        // Use accordion behavior: only expand the current module, close others
        setExpandedModules(prev => {
          // Only update if the current module is not already the only expanded one
          if (prev.size !== 1 || !prev.has(currentModule.id)) {
            return new Set([currentModule.id]);
          }
          return prev;
        });
      }
    }
  }, [currentPage, sidebarCollapsed]);

  // Close expanded modules when sidebar is collapsed
  React.useEffect(() => {
    if (sidebarCollapsed) {
      setExpandedModules(new Set());
    } else {
      setFlyoverModule(null);
      setFlyoverPosition(null);
    }
  }, [sidebarCollapsed]);

  // Persist sidebar state
  React.useEffect(() => {
    console.log('MainLayout: Sidebar state changed to:', sidebarCollapsed, 'saving to localStorage');
    localStorage.setItem('sidebarCollapsed', sidebarCollapsed.toString());
  }, [sidebarCollapsed]);

  // Close flyover when clicking outside or scrolling
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (flyoverModule && !(event.target as Element).closest('.flyover-menu') && !(event.target as Element).closest('.flyover-trigger')) {
        setFlyoverModule(null);
        setFlyoverPosition(null);
      }
    };

    const handleScroll = (event: Event) => {
      if (flyoverModule) {
        const target = event.target as Element;
        // Check if the scroll is happening outside the flyover menu
        if (!target.closest('.flyover-menu')) {
          setFlyoverModule(null);
          setFlyoverPosition(null);
        }
      }
    };

    if (flyoverModule) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('scroll', handleScroll, true); // Use capture phase to catch all scroll events
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [flyoverModule]);

  const handleNavigation = (id: string) => {
    navigateToId(id, undefined, coreModules, adminModules, plusModules, proModules, standaloneModules);
    setSidebarOpen(false);
    setFlyoverModule(null);
    setFlyoverPosition(null);
  };

  const handleFlyoverClick = (event: React.MouseEvent, moduleId: string) => {
    if (sidebarCollapsed) {
      event.preventDefault();
      event.stopPropagation();

      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const flyoverHeight = 300; // Estimated height of flyover menu
      const viewportHeight = window.innerHeight;

      // Simple positioning: try to center flyover with icon
      let top = rect.top + (rect.height / 2) - (flyoverHeight / 2);

      // Ensure flyover stays within viewport bounds
      top = Math.max(10, Math.min(top, viewportHeight - flyoverHeight - 0));

      const newPosition = {
        top: top,
        left: rect.right + 8 // Reduced gap from 8px to 2px for closer positioning
      };

      if (flyoverModule === moduleId) {
        setFlyoverModule(null);
        setFlyoverPosition(null);
      } else {
        setFlyoverModule(moduleId);
        setFlyoverPosition(newPosition);
      }
    }
  };

  const renderCollapsedIcon = (module: ModuleItem, isActive: boolean, hasSubItemSelected: boolean) => (
    <div key={module.id} className="relative">
      {module.subItems ? (
        <button
          className={`flyover-trigger w-full h-11 p-0 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 ${isActive || hasSubItemSelected ? 'bg-primary' : ''
            } flex items-center justify-center relative`}
          onClick={(e) => handleFlyoverClick(e, module.id)}
          title={module.label}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive || hasSubItemSelected
            ? 'text-white'
            : `${module.iconColor} hover:text-primary`
            }`}>
            <module.icon className="w-4 h-4" />
          </div>
          {/* Small chevron indicator for modules with subitems */}
          <ChevronRight className={`absolute bottom-1 right-1 w-2.5 h-2.5 transition-all duration-200 ${isActive || hasSubItemSelected
            ? 'text-white'
            : 'text-gray-400 group-hover:text-primary'
            }`} />
        </button>
      ) : (
        <Link
          to={getPathFromId(module.id, coreModules, adminModules, plusModules, proModules, standaloneModules)}
          className={`w-full h-11 p-0 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 ${isActive || hasSubItemSelected ? 'bg-primary' : ''
            } flex items-center justify-center`}
          onClick={() => setSidebarOpen(false)}
          title={module.label}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive || hasSubItemSelected
            ? 'text-white'
            : `${module.iconColor} hover:text-primary`
            }`}>
            <module.icon className="w-4 h-4" />
          </div>
        </Link>
      )}
      {/* Red dot indicator next to icon for emergency alerts */}
      {module.id === 'emergency' && pendingAlertsCount > 0 && (
        <div className="absolute w-3 h-3 bg-red-500 border border-white rounded-full top-2 right-1"></div>
      )}
      {/* PRO dot for subscription tag - Gold/Amber */}
      {module.hasSubscriptionTag && (
        <div className="absolute w-3 h-3 border border-white rounded-full top-2 right-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
      )}
      {/* PRO dot for new tag - Gold/Amber */}
      {module.hasNewTag && (
        <div className="absolute w-3 h-3 border border-white rounded-full top-2 right-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
      )}
    </div>
  );

  const renderCoreModule = (module: ModuleItem) => {
    const isExpanded = expandedModules.has(module.id);
    const hasSubItemSelected = module.subItems?.some((item: SubItem) => currentPage === item.id) ?? false;
    const isMainModuleSelected = currentPage === module.id && !hasSubItemSelected;

    if (sidebarCollapsed) {
      return renderCollapsedIcon(module, isMainModuleSelected, hasSubItemSelected);
    }

    return (
      <div key={module.id} className="space-y-1">
        <Button
          variant="ghost"
          className={`w-full justify-start relative text-base h-11 rounded-lg transition-all duration-200 px-3 ${isMainModuleSelected
            ? `bg-primary text-white hover:bg-primary/90`
            : hasSubItemSelected
              ? `text-gray-900 bg-gradient-to-r from-gray-50 to-gray-100/50 border border-gray-200`
              : `text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800`
            }`}
          onClick={() => {
            if (module.subItems) {
              toggleModule(module.id);
            } else if (module.path) {
              // Only navigate if module has a path
              handleNavigation(module.id);
            }
          }}
        >
          <div className={`p-2 mr-1 rounded-lg transition-colors ${isMainModuleSelected
            ? 'bg-white/20'
            : hasSubItemSelected
              ? 'bg-primary'
              : 'bg-gray-100 hover:bg-gray-200'
            }`}>
            <module.icon className={`h-4 w-4 ${isMainModuleSelected
              ? 'text-white'
              : hasSubItemSelected
                ? 'text-white'
                : module.iconColor
              }`} />
          </div>
          {/* Core Module label */}
          <span className="flex-1 font-medium text-left">{module.label}</span>
          {module.id === 'emergency' && pendingAlertsCount > 0 && (
            <Badge variant="destructive" className="flex items-center justify-center w-5 h-5 p-0 ml-2 text-xs rounded-full shrink-0">
              {pendingAlertsCount}
            </Badge>
          )}
          {module.subItems && (
            <div className="ml-2 shrink-0">
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </div>
          )}
        </Button>

        {module.subItems && isExpanded && (
          <div className="pl-4 ml-6 space-y-1 border-l-2 border-gradient-to-b from-gray-100 to-transparent">
            {module.subItems.map((subItem: SubItem) => (
              <Link
                key={subItem.id}
                to={subItem.path}
                className={`w-full justify-start text-sm h-9 rounded-lg transition-all duration-200 flex items-center ${currentPage === subItem.id
                  ? `bg-primary text-white hover:bg-primary/90`
                  : `text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800`
                  }`}
                onClick={() => setSidebarOpen(false)}
              >
                <div className={`w-2 h-2 rounded-full ml-6 mr-2 shrink-0 transition-colors ${currentPage === subItem.id ? 'bg-white' : 'bg-gray-300'
                  }`}></div>
                <span className="font-medium">{subItem.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderModule = (module: ModuleItem) => {
    const isExpanded = expandedModules.has(module.id);
    const hasSubItemSelected = module.subItems?.some((item: SubItem) => currentPage === item.id) ?? false;
    const isMainModuleSelected = currentPage === module.id && !hasSubItemSelected;

    if (sidebarCollapsed) {
      return renderCollapsedIcon(module, isMainModuleSelected, hasSubItemSelected);
    }

    return (
      <div key={module.id} className="space-y-1">
        <Button
          variant="ghost"
          className={`w-full justify-start relative text-base h-11 rounded-lg transition-all duration-200 px-3 ${isMainModuleSelected
            ? `bg-primary text-white hover:bg-primary/90`
            : hasSubItemSelected
              ? `text-gray-900 bg-gradient-to-r from-gray-50 to-gray-100/50 border border-gray-200`
              : `text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800`
            }`}
          onClick={() => {
            if (module.subItems) {
              toggleModule(module.id);
            } else if (module.path) {
              // Only navigate if module has a path
              handleNavigation(module.id);
            }
          }}
        >
          <div className={`p-2 mr-1 rounded-lg transition-colors ${isMainModuleSelected
            ? 'bg-white/20'
            : hasSubItemSelected
              ? 'bg-primary'
              : 'bg-gray-100 hover:bg-gray-200'
            }`}>
            <module.icon className={`h-4 w-4 ${isMainModuleSelected
              ? 'text-white'
              : hasSubItemSelected
                ? 'text-white'
                : module.iconColor
              }`} />
          </div>
          {/* Core Module label */}
          <span className="flex-1 font-medium text-left">{module.label}</span>
          {module.id === 'emergency' && pendingAlertsCount > 0 && (
            <Badge variant="destructive" className="flex items-center justify-center w-5 h-5 p-0 ml-2 text-xs rounded-full shrink-0">
              {pendingAlertsCount}
            </Badge>
          )}
          {module.subItems && (
            <div className="ml-2 shrink-0">
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </div>
          )}
        </Button>

        {module.subItems && isExpanded && (
          <div className="pl-4 ml-6 space-y-1 border-l-2 border-gradient-to-b from-gray-100 to-transparent">
            {module.subItems.map((subItem: SubItem) => (
              <Link
                key={subItem.id}
                to={subItem.path}
                className={`w-full justify-start text-sm h-9 rounded-lg transition-all duration-200 flex items-center ${currentPage === subItem.id
                  ? `bg-primary text-white hover:bg-primary/90`
                  : `text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800`
                  }`}
                onClick={() => setSidebarOpen(false)}
              >
                <div className={`w-2 h-2 rounded-full ml-6 mr-2 shrink-0 transition-colors ${currentPage === subItem.id ? 'bg-white' : 'bg-gray-300'
                  }`}></div>
                <span className="font-medium">{subItem.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderOtherModule = (module: ModuleItem) => {
    if (sidebarCollapsed) {
      return renderCollapsedIcon(module, currentPage === module.id, false);
    }

    return (
      <Link
        key={module.id}
        to={module.path || `/${module.id}`}
        className={`w-full justify-start relative text-base h-11 rounded-lg transition-all duration-200 flex items-center px-3 ${currentPage === module.id
          ? `bg-primary text-white hover:bg-primary/90`
          : `text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800`
          }`}
        onClick={() => setSidebarOpen(false)}
      >
        <div className={`mr-3 p-2 rounded-lg transition-colors ${currentPage === module.id ? 'bg-white/20' : 'bg-gray-100 hover:bg-gray-200'
          }`}>
          <module.icon className={`h-4 w-4 ${currentPage === module.id ? 'text-white' : module.iconColor
            }`} />
        </div>
        {/* Other Module label */}
        <span className="flex-1 font-medium text-left">{module.label}</span>
        {module.hasSubscriptionTag && (
          <Badge className="flex items-center px-2 py-1 ml-2 space-x-1 text-xs transition-all duration-200 shrink-0 bg-premium-gradient">
            <Crown className="w-3 h-3" />
            <span>PRO</span>
          </Badge>
        )}
        {module.hasNewTag && (
          <Badge className="flex items-center px-2 py-1 ml-2 space-x-1 text-xs transition-all duration-200 shrink-0 bg-premium-gradient">
            <Crown className="w-3 h-3" />
            <span>PRO</span>
          </Badge>
        )}
        {module.isExternal && (
          <ExternalLink className={`ml-2 h-5 w-4 shrink-0 ${currentPage === module.id ? 'text-white' : 'text-muted-foreground'
            }`} />
        )}
      </Link>
    );
  };

  const isAdminPath = window.location.href.split('/')[3] === '_admin_';

  const [selectedSiteId, setSelectedSiteId] = useState<string>('S001');

  const handleSiteChange = (site: SiteData) => {
    setSelectedSiteId(site.siteId);
    console.log(`Site changed to: ${site.siteName} (${site.siteId})`);
    // You could add additional logic here like updating global state or making API calls
  };

  return (
    <div className="w-screen h-screen min-h-screen p-0 m-0 overflow-x-hidden max-w-none bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Mobile header */}
      <div className="flex items-center justify-between w-full px-4 py-3 border-b lg:hidden bg-white/80 backdrop-blur-md border-gray-200/50">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-primary">Cloud City</h1>
            <p className="text-xs text-muted-foreground">Admin Portal</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {!isAdminPath && canSelectSites() && (
            <SiteSelector
              selectedSiteId={selectedSiteId}
              onSiteChange={handleSiteChange}
              isMobile={true}
            />
          )}
          <div className="relative">
            <Button variant="ghost" size="sm" className="rounded-lg">
              <Bell className="w-4 h-4" />
            </Button>
            {pendingAlertsCount > 0 && (
              <div className="absolute w-3 h-3 bg-red-500 border border-white rounded-full top-1 right-1"></div>
            )}
          </div>

          <div className="relative">
            <DropdownMenu open={mobileProfileOpen} onOpenChange={setMobileProfileOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`p-0 rounded-lg ${mobileProfileOpen ? 'bg-blue-50' : 'hover:bg-blue-50/80'}`}
                >
                  <Avatar className="h-7 w-7 ring-2 ring-blue-100">
                    <AvatarImage src="" />
                    <AvatarFallback className="text-xs text-white bg-gradient-to-br from-blue-500 to-purple-500">JW</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" sideOffset={8} className="w-56">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800">James Walker</p>
                  <p className="text-xs text-gray-500">james.walker@example.com</p>
                </div>

                <DropdownMenuItem className="px-4 py-2 hover:bg-blue-50/60 hover:text-blue-600">
                  Profile
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    to="/set-profile?source=switch"
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 transition-colors duration-150 hover:bg-blue-50/60 hover:text-blue-600"
                  >
                    Switch Profile
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem className="px-4 py-2 hover:bg-blue-50/60 hover:text-blue-600">
                  Settings
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm text-red-600 hover:bg-red-50/60 hover:text-red-700"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <div className="flex h-screen">
        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 bg-white/95 backdrop-blur-xl border-r border-gray-200/50 transform transition-all duration-300 ease-in-out flex flex-col shadow-xl lg:shadow-none
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${sidebarCollapsed ? 'w-20' : 'w-80'}
        `}>
          {/* Sidebar header */}
          <div className={`border-b border-gray-200/50 shrink-0 transition-all duration-300 p-4 h-[70px] flex items-center`}>
            <div className={`flex items-center w-full ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
              {sidebarCollapsed ? (
                <div
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => {
                    console.log('MainLayout: Expanding sidebar');
                    setSidebarCollapsed(false);
                  }}
                  title="Expand sidebar"
                >
                  <img
                    src={logoMin}
                    alt="Logo"
                    className="h-6 w-auto object-contain"
                  />
                </div>
              ) : (
                <>
                  <div className="flex items-center">
                    <img
                      src={logoExpand}
                      alt="Logo"
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      console.log('MainLayout: Collapsing sidebar');
                      setSidebarCollapsed(true);
                    }}
                    className="hidden rounded-lg hover:bg-gray-100 lg:flex"
                    title="Collapse sidebar"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-hide">
            <nav className="space-y-2">
              {/* Dashboard */}
              {sidebarCollapsed ? (
                <Link
                  to={isAdminPath ? '/_admin_/dashboard' : '/dashboard'}
                  className={`w-full h-11 p-0 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 ${currentPage === 'dashboard' ? 'bg-primary' : ''
                    } flex items-center justify-center`}
                  onClick={() => setSidebarOpen(false)}
                  title="Dashboard"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${currentPage === 'dashboard'
                    ? 'text-white'
                    : 'text-icon-1 hover:text-primary'
                    }`}>
                    <LayoutDashboard className="w-4 h-4" />
                  </div>
                </Link>
              ) : (
                <Link
                  to={isAdminPath ? '/_admin_/dashboard' : '/dashboard'}
                  className={`w-full justify-start relative text-base h-11 rounded-lg transition-all duration-200 flex items-center px-3 ${currentPage === 'dashboard'
                    ? `bg-primary text-white hover:bg-primary/90`
                    : `text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800`
                    }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <div className={`mr-3 p-2 rounded-lg transition-colors ${currentPage === 'dashboard' ? 'bg-white/20' : 'bg-gray-100 hover:bg-gray-200'
                    }`}>
                    <LayoutDashboard className={`h-4 w-4 ${currentPage === 'dashboard' ? 'text-white' : 'text-icon-1'
                      }`} />
                  </div>
                  <span className="font-medium">Dashboard</span>
                </Link>
              )}

              {
                !isAdminPath && (
                  <div>
                    {sidebarCollapsed ? (
                      <div className="pt-3">
                        <Separator className="mb-3" />
                        <div className="space-y-2">
                          {coreModules.map((module) => renderCoreModule(module))}
                        </div>
                      </div>
                    ) : (
                      <div className="pt-3">
                        <h3 className="px-2 py-1 mb-2 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                          Core
                        </h3>
                        <div className="space-y-1">
                          {coreModules.map((module) => renderCoreModule(module))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              }

              {
                !isAdminPath && (
                  <div>
                    {sidebarCollapsed ? (
                      <div className="pt-3">
                        <Separator className="mb-3" />
                        <div className="space-y-2">
                          {plusModules.map((module) => renderOtherModule(module))}
                        </div>
                      </div>
                    ) : (
                      <div className="pt-3">
                        <h3 className="px-2 py-1 mb-2 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                          Plus
                        </h3>
                        <div className="space-y-1">
                          {plusModules.map((module) => renderOtherModule(module))}
                        </div>
                      </div>
                    )}

                    {sidebarCollapsed ? (
                      <div className="pt-3">
                        <Separator className="mb-3" />
                        <div className="space-y-2">
                          {proModules.map((module) => renderOtherModule(module))}
                        </div>
                      </div>
                    ) : (
                      <div className="pt-3">
                        <h3 className="px-2 py-1 mb-2 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                          Pro
                        </h3>
                        <div className="space-y-1">
                          {proModules.map((module) => renderOtherModule(module))}
                        </div>
                      </div>
                    )}

                    {/* Separator after Pro section */}
                    <div className="pt-3">
                      <Separator className="mb-3" />
                    </div>

                    {/* Standalone modules (Reports & Settings) without section labels */}
                    {sidebarCollapsed ? (
                      <div className="space-y-2">
                        {standaloneModules.map((module) => renderCoreModule(module))}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {standaloneModules.map((module) => renderCoreModule(module))}
                      </div>
                    )}
                  </div>
                )
              }

              {
                isAdminPath && (
                  <div>
                    {sidebarCollapsed ? (
                      <div className="pt-3">
                        <Separator className="mb-3" />
                        <div className="space-y-2">
                          {adminModules.map((module) => renderModule(module))}
                        </div>
                      </div>
                    ) : (
                      <div className="pt-3">
                        <h3 className="px-2 py-1 mb-2 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                          Admin Modules
                        </h3>
                        <div className="space-y-1">
                          {adminModules.map((module) => renderModule(module))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              }


            </nav>
          </div>
        </div>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Flyover submenu for collapsed sidebar */}
        {flyoverModule && flyoverPosition && sidebarCollapsed && (
          <div
            className="flyover-menu fixed z-50 bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-xl shadow-2xl min-w-[240px] max-w-[280px] py-2 animate-in fade-in slide-in-from-left-2 duration-200"
            style={{
              top: flyoverPosition.top,
              left: flyoverPosition.left,
              maxHeight: `${Math.min(400, window.innerHeight - flyoverPosition.top - 20)}px`,
              overflowY: 'auto'
            }}
          >
            {(() => {
              // Check all module types for the flyover
              const allModules = [...coreModules, ...plusModules, ...proModules, ...standaloneModules, ...adminModules];
              const module = allModules.find(m => m.id === flyoverModule);
              // Only proceed if module exists and has subItems
              if (!module?.subItems) return null;

              return (
                <>
                  <div className="px-4 py-2 border-b border-gray-200/50">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg bg-primary`}>
                        <module.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        { /* flyover submenu */}
                        <h3 className="font-semibold text-gray-900">{module.label}</h3>
                        <p className="text-xs text-gray-500">{module.subItems.length} items</p>
                      </div>
                    </div>
                  </div>
                  <div className="py-1">
                    {module.subItems.map((subItem: SubItem) => (
                      <Link
                        key={subItem.id}
                        to={subItem.path}
                        className={`flex items-center w-full px-4 py-2.5 text-sm transition-all duration-200 hover:bg-gray-100 ${currentPage === subItem.id
                          ? 'bg-primary/10 text-primary border-r-2 border-primary'
                          : 'text-gray-700 hover:text-gray-900'
                          }`}
                        onClick={() => {
                          setSidebarOpen(false);
                          setFlyoverModule(null);
                          setFlyoverPosition(null);
                        }}
                      >
                        <div className={`w-2 h-2 rounded-full mr-3 shrink-0 transition-colors ${currentPage === subItem.id ? 'bg-primary' : 'bg-gray-300'
                          }`}></div>
                        <span className="font-medium">{subItem.label}</span>
                      </Link>
                    ))}
                  </div>
                  {module.path && (
                    <>
                      <div className="my-1 border-t border-gray-200/50"></div>
                      <Link
                        to={module.path}
                        className="flex items-center w-full px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                        onClick={() => {
                          setSidebarOpen(false);
                          setFlyoverModule(null);
                          setFlyoverPosition(null);
                        }}
                      >
                        <LayoutDashboard className="w-4 h-4 mr-3" />
                        {/* flyover submenu */}
                        <span className="font-medium">View All {module.label}</span>
                      </Link>
                    </>
                  )}
                </>
              );
            })()}
          </div>
        )}

        {/* Main content */}
        <div className="flex flex-col flex-1 lg:ml-0">
          {/* Top navigation - Desktop only */}
          <div className="hidden p-4 border-b lg:flex bg-white/80 backdrop-blur-md border-gray-200/50 shrink-0 h-[70px] items-center">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center space-x-4">
                <BreadcrumbNav items={breadcrumbItems} />
              </div>


              <div className="flex items-center space-x-4 shrink-0">
                <div className="flex items-center space-x-3">
                  {!isAdminPath && canSelectSites() && (
                    <SiteSelector
                      selectedSiteId={selectedSiteId}
                      onSiteChange={handleSiteChange}
                      className="mr-1"
                    />
                  )}
                </div>

                <div className="relative">
                  <Button variant="ghost" size="sm" className="rounded-lg hover:bg-blue-50">
                    <Bell className="w-4 h-4" />
                  </Button>
                  {pendingAlertsCount > 0 && (
                    <div className="absolute w-3 h-3 bg-red-500 border border-white rounded-full top-1 right-1"></div>
                  )}
                </div>

                <div className="relative">
                  <DropdownMenu open={desktopProfileOpen} onOpenChange={setDesktopProfileOpen}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className={`flex items-center p-2 space-x-3 transition-colors duration-200 rounded-lg ${desktopProfileOpen ? 'bg-blue-50' : 'hover:bg-blue-50/80'
                          }`}
                      >
                        <Avatar className="w-8 h-8 transition-transform duration-200 ring-2 ring-blue-100">
                          <AvatarImage src="" />
                          <AvatarFallback className="text-white bg-gradient-to-br from-blue-500 to-purple-500">
                            JW
                          </AvatarFallback>
                        </Avatar>
                        <div className="hidden md:block">
                          <p className="text-sm font-semibold text-gray-800 ltr:text-left rtl:text-right">
                            Master Admin
                          </p>
                          <p className="text-xs text-gray-500 ltr:text-left rtl:text-right">
                            James Walker
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${desktopProfileOpen ? 'rotate-180' : ''
                            } ltr:ml-1 rtl:mr-1`}
                        />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" sideOffset={8} className="w-56">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-800">James Walker</p>
                        <p className="text-xs text-gray-500">james.walker@example.com</p>
                      </div>

                      <DropdownMenuItem className="px-4 py-2 hover:bg-blue-50/60 hover:text-blue-600">
                        Profile
                      </DropdownMenuItem>

                      <DropdownMenuItem asChild>
                        <Link
                          to="/set-profile?source=switch"
                          className="w-full px-4 py-2 text-sm text-gray-700 transition-colors duration-150 hover:bg-blue-50/60 hover:text-blue-600"
                        >
                          Switch Profile
                        </Link>
                      </DropdownMenuItem>

                      <DropdownMenuItem className="px-4 py-2 hover:bg-blue-50/60 hover:text-blue-600">
                        Settings
                      </DropdownMenuItem>

                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="px-4 py-2 text-sm text-red-600 hover:bg-red-50/60 hover:text-red-700"
                      >
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          </div>

          {/* Page content */}
          <div className="flex-1 p-8 overflow-y-auto sm:p-10 lg:p-12 xl:p-16">
            <Outlet />
          </div>
        </div>
      </div>
      <Toaster
        position="top-right"
        closeButton
        expand
        visibleToasts={3}
      />
    </div>
  );
}