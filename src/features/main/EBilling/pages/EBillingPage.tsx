import React from 'react';
import {
  FileText,
  Receipt,
  Calculator,
  Mail,
  Settings,
  Zap,
  Droplets,
  Wind,
  Clock,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  History,
  Users,
  ShoppingCart,
  Search,
  Wrench,
  Package,
  Building,
  Banknote,
  Database,
  RefreshCw,
  HelpCircle,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Bell,
} from 'lucide-react';
import { Button } from '../../../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../../../components/ui/avatar';
import { Separator } from '../../../../components/ui/separator';

interface EBillingPageProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  onBackToCloudCity: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  iconColor: string;
  children?: MenuItem[];
}

const propertyMenuItems: MenuItem[] = [
  {
    id: 'invoice',
    label: 'Invoice',
    icon: Receipt,
    iconColor: 'text-icon-12',
    children: [
      { id: 'batch-invoice', label: 'Batch Invoice', icon: FileText, iconColor: 'text-icon-13' },
      { id: 'sci-batch-invoice', label: 'SCI Batch Invoice', icon: FileText, iconColor: 'text-icon-14' },
      { id: 'account-statements', label: 'Account Statements', icon: FileText, iconColor: 'text-icon-15' }
    ]
  },
  {
    id: 'e-invoice',
    label: 'E-Invoice',
    icon: Mail,
    iconColor: 'text-icon-13',
    children: [
      { id: 'e-invoice-summary', label: 'Summary', icon: BarChart3, iconColor: 'text-icon-16' },
      { id: 'manage-e-invoice', label: 'Manage E-invoice', icon: Settings, iconColor: 'text-icon-17' },
      { id: 'manage-consolidated', label: 'Manage Consolidated', icon: Database, iconColor: 'text-icon-18' },
      { id: 'e-invoice-setup', label: 'Setup', icon: Settings, iconColor: 'text-icon-19' }
    ]
  },
  {
    id: 'meter',
    label: 'Meter',
    icon: Zap,
    iconColor: 'text-icon-14',
    children: [
      { id: 'water-meter', label: 'Water Meter', icon: Droplets, iconColor: 'text-icon-20' },
      { id: 'electricity-meter', label: 'Electricity Meter', icon: Zap, iconColor: 'text-icon-21' },
      { id: 'ac-meter', label: 'Air Conditioner Meter', icon: Wind, iconColor: 'text-icon-1' }
    ]
  },
  {
    id: 'overdue',
    label: 'Overdue',
    icon: Clock,
    iconColor: 'text-icon-15',
    children: [
      { id: 'late-payment-interest', label: 'Late Payment Interest', icon: Calculator, iconColor: 'text-icon-2' },
      { id: 'notice-of-demand', label: 'Notice of Demand', icon: AlertTriangle, iconColor: 'text-icon-3' }
    ]
  },
  {
    id: 'pd-cheque',
    label: 'PD Cheque',
    icon: CheckCircle,
    iconColor: 'text-icon-16'
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    iconColor: 'text-icon-17',
    children: [
      { id: 'reports-main', label: 'Reports', icon: BarChart3, iconColor: 'text-icon-4' },
      { id: 'report-history', label: 'Report History', icon: History, iconColor: 'text-icon-5' }
    ]
  },
  {
    id: 'setup',
    label: 'Setup',
    icon: Settings,
    iconColor: 'text-icon-18',
    children: [
      { id: 'charge-setup', label: 'Charge Setup', icon: Calculator, iconColor: 'text-icon-6' },
      { id: 'unit-setup', label: 'Unit Setup', icon: Building, iconColor: 'text-icon-7' },
      { id: 'customer-groups', label: 'Customer Groups', icon: Users, iconColor: 'text-icon-8' }
    ]
  }
];

const accountingMenuItems: MenuItem[] = [
  {
    id: 'sales',
    label: 'Sales',
    icon: ShoppingCart,
    iconColor: 'text-icon-19',
    children: [
      { id: 'sales-transactions', label: 'Transactions', icon: Receipt, iconColor: 'text-icon-9' },
      { id: 'sales-inquiries', label: 'Inquiries', icon: Search, iconColor: 'text-icon-10' },
      { id: 'sales-maintenance', label: 'Maintenance', icon: Wrench, iconColor: 'text-icon-11' }
    ]
  },
  {
    id: 'purchases',
    label: 'Purchases',
    icon: Package,
    iconColor: 'text-icon-20',
    children: [
      { id: 'purchases-transactions', label: 'Transactions', icon: Receipt, iconColor: 'text-icon-12' },
      { id: 'purchases-inquiries', label: 'Inquiries', icon: Search, iconColor: 'text-icon-13' },
      { id: 'purchases-maintenance', label: 'Maintenance', icon: Wrench, iconColor: 'text-icon-14' }
    ]
  },
  {
    id: 'items-inventory',
    label: 'Items & Inventory',
    icon: Package,
    iconColor: 'text-icon-21',
    children: [
      { id: 'inventory-transactions', label: 'Transactions', icon: Receipt, iconColor: 'text-icon-15' },
      { id: 'inventory-inquiries', label: 'Inquiries', icon: Search, iconColor: 'text-icon-16' },
      { id: 'inventory-maintenance', label: 'Maintenance', icon: Wrench, iconColor: 'text-icon-17' }
    ]
  },
  {
    id: 'fixed-assets',
    label: 'Fixed Assets',
    icon: Building,
    iconColor: 'text-icon-1',
    children: [
      { id: 'assets-transactions', label: 'Transactions', icon: Receipt, iconColor: 'text-icon-18' },
      { id: 'assets-inquiries', label: 'Inquiries', icon: Search, iconColor: 'text-icon-19' },
      { id: 'assets-maintenance', label: 'Maintenance', icon: Wrench, iconColor: 'text-icon-20' }
    ]
  },
  {
    id: 'banking-gl',
    label: 'Banking & GL',
    icon: Banknote,
    iconColor: 'text-icon-2',
    children: [
      { id: 'banking-transactions', label: 'Transactions', icon: Receipt, iconColor: 'text-icon-21' },
      { id: 'banking-inquiries', label: 'Inquiries', icon: Search, iconColor: 'text-icon-1' },
      { id: 'banking-maintenance', label: 'Maintenance', icon: Wrench, iconColor: 'text-icon-2' }
    ]
  },
  {
    id: 'system',
    label: 'System',
    icon: Settings,
    iconColor: 'text-icon-3',
    children: [
      { id: 'system-setup', label: 'Setup', icon: Settings, iconColor: 'text-icon-3' },
      { id: 'system-integration', label: 'Integration', icon: RefreshCw, iconColor: 'text-icon-4' },
      { id: 'system-miscellaneous', label: 'Miscellaneous', icon: HelpCircle, iconColor: 'text-icon-5' },
      { id: 'system-maintenance', label: 'Maintenance', icon: Wrench, iconColor: 'text-icon-6' }
    ]
  }
];

export default function EBillingPage({ children, currentPage, onPageChange, onBackToCloudCity }: EBillingPageProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [expandedModule, setExpandedModule] = React.useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  const toggleModule = (moduleId: string) => {
    setExpandedModule(prev => prev === moduleId ? null : moduleId);
  };

  const findModuleWithSubItem = (pageId: string, modules: MenuItem[]) => {
    return modules.find(module =>
      module.children?.some(item => item.id === pageId)
    );
  };

  // Auto-expand module if current page is a sub-item
  React.useEffect(() => {
    if (!sidebarCollapsed) {
      const allModules = [...propertyMenuItems, ...accountingMenuItems];
      const currentModule = findModuleWithSubItem(currentPage, allModules);

      // Only update if we found a parent module and it's not already expanded
      if (currentModule) {
        setExpandedModule(currentModule.id);
      } else if (currentPage === 'dashboard') {
        // Close all modules when on dashboard
        setExpandedModule(null);
      }
    }
  }, [currentPage, sidebarCollapsed]);

  // Close expanded modules when sidebar is collapsed
  React.useEffect(() => {
    if (sidebarCollapsed) {
      setExpandedModule(null);
    }
  }, [sidebarCollapsed]);

  const renderCollapsedIcon = (module: MenuItem, isActive: boolean, hasSubItemSelected: boolean) => (
    <Button
      key={module.id}
      variant="ghost"
      className={`w-full h-11 p-0 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 ${isActive || hasSubItemSelected ? 'bg-primary' : ''
        }`}
      onClick={() => {
        if (module.children) {
          onPageChange(module.id);
        } else {
          onPageChange(module.id);
        }
        setSidebarOpen(false);
      }}
      title={module.label}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive || hasSubItemSelected
        ? 'text-white'
        : `${module.iconColor} hover:text-primary`
        }`}>
        <module.icon className="h-4 w-4" />
      </div>
    </Button>
  );

  const renderMenuSection = (title: string, items: MenuItem[]) => {
    const renderMenuItem = (module: MenuItem) => {
      const isExpanded = expandedModule === module.id;
      const hasSubItemSelected = module.children?.some((item: MenuItem) => currentPage === item.id) ?? false;
      const isMainModuleSelected = currentPage === module.id && !hasSubItemSelected;

      if (sidebarCollapsed) {
        return renderCollapsedIcon(module, isMainModuleSelected, hasSubItemSelected);
      }

      return (
        <div key={module.id} className="space-y-1">
          <Button
            variant="ghost"
            className={`w-full justify-start relative text-base h-11 rounded-lg transition-all duration-200 ${isMainModuleSelected
              ? `bg-primary text-white hover:bg-primary/90`
              : hasSubItemSelected
                ? `text-gray-900 bg-gradient-to-r from-gray-50 to-gray-100/50 border border-gray-200`
                : `text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800`
              }`}
            onClick={() => {
              if (module.children) {
                toggleModule(module.id);
              } else {
                onPageChange(module.id);
                setSidebarOpen(false);
              }
            }}
          >
            <div className={`mr-3 p-2 rounded-lg transition-colors ${isMainModuleSelected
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
            <span className="flex-1 text-left font-medium">{module.label}</span>
            {module.children && (
              <div className="ml-2 shrink-0">
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </div>
            )}
          </Button>

          {module.children && isExpanded && (
            <div className="space-y-1 border-l-2 border-gradient-to-b from-gray-100 to-transparent ml-6 pl-4">
              {module.children.map((subItem: MenuItem) => (
                <Button
                  key={subItem.id}
                  variant="ghost"
                  className={`w-full justify-start text-sm h-9 rounded-lg transition-all duration-200 ${currentPage === subItem.id
                    ? `bg-primary text-white hover:bg-primary/90`
                    : `text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800`
                    }`}
                  onClick={() => {
                    onPageChange(subItem.id);
                    setSidebarOpen(false);
                  }}
                >
                  <div className={`w-2 h-2 rounded-full mr-3 shrink-0 transition-colors ${currentPage === subItem.id ? 'bg-white' : 'bg-gray-300'
                    }`}></div>
                  <span className="font-medium">{subItem.label}</span>
                </Button>
              ))}
            </div>
          )}
        </div>
      );
    };

    if (sidebarCollapsed) {
      return (
        <div className="pt-3">
          <Separator className="mb-3" />
          <div className="space-y-2">
            {items.map((item) => renderMenuItem(item))}
          </div>
        </div>
      );
    }

    return (
      <div className="pt-3">
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground px-2 py-1 font-semibold mb-2">
          {title}
        </h3>
        <div className="space-y-1">
          {items.map((item) => renderMenuItem(item))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Mobile header */}
      <div className="lg:hidden bg-white/80 backdrop-blur-md border-b border-gray-200/50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-primary">Lumino City</h1>
            <p className="text-xs text-muted-foreground">E-Billing Management</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="rounded-lg relative">
            <Bell className="h-4 w-4" />
          </Button>
          <Avatar className="h-7 w-7 ring-2 ring-rose-100">
            <AvatarImage src="" />
            <AvatarFallback className="text-xs bg-gradient-to-br from-rose-500 to-pink-500 text-white">JW</AvatarFallback>
          </Avatar>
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
          <div className={`border-b border-gray-200/50 shrink-0 transition-all duration-300 ${sidebarCollapsed ? 'p-4' : 'p-6'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-10 h-10 bg-gradient-to-br from-rose-500 via-pink-600 to-purple-700 rounded-[10px] flex items-center justify-center shadow-lg ${sidebarCollapsed ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''
                    }`}
                  onClick={sidebarCollapsed ? () => setSidebarCollapsed(false) : undefined}
                  title={sidebarCollapsed ? "Expand sidebar" : undefined}
                >
                  <Receipt className="w-5 h-5 text-white" />
                </div>
                {!sidebarCollapsed && (
                  <div>
                    <h1 className="text-lg font-semibold text-primary">Lumino City</h1>
                    <p className="text-xs text-muted-foreground font-medium">E-Billing Management</p>
                  </div>
                )}
              </div>
              {!sidebarCollapsed && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarCollapsed(true)}
                  className="rounded-lg hover:bg-gray-100 hidden lg:flex"
                  title="Collapse sidebar"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2 sidebar-scroll">
            <nav className="space-y-2">
              {/* Dashboard */}
              {sidebarCollapsed ? (
                <Button
                  variant="ghost"
                  className={`w-full h-11 p-0 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 ${currentPage === 'dashboard' ? 'bg-primary' : ''
                    }`}
                  onClick={() => {
                    onPageChange('dashboard');
                    setSidebarOpen(false);
                  }}
                  title="Dashboard"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${currentPage === 'dashboard'
                    ? 'text-white'
                    : 'text-icon-1 hover:text-primary'
                    }`}>
                    <BarChart3 className="h-4 w-4" />
                  </div>
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  className={`w-full justify-start relative text-base h-11 rounded-lg transition-all duration-200 ${currentPage === 'dashboard'
                    ? `bg-primary text-white hover:bg-primary/90`
                    : `text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800`
                    }`}
                  onClick={() => {
                    onPageChange('dashboard');
                    setSidebarOpen(false);
                  }}
                >
                  <div className={`mr-3 p-2 rounded-lg transition-colors ${currentPage === 'dashboard' ? 'bg-white/20' : 'bg-gray-100 hover:bg-gray-200'
                    }`}>
                    <BarChart3 className={`h-4 w-4 ${currentPage === 'dashboard' ? 'text-white' : 'text-icon-1'
                      }`} />
                  </div>
                  <span className="font-medium">Dashboard</span>
                </Button>
              )}

              {/* Property Section */}
              {renderMenuSection('PROPERTY', propertyMenuItems)}

              {/* Accounting Section */}
              {renderMenuSection('ACCOUNTING', accountingMenuItems)}
            </nav>
          </div>

          {/* Back to Main Menu button at bottom */}
          <div className="p-4 border-t border-gray-200/50 shrink-0">
            {sidebarCollapsed ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBackToCloudCity}
                className="w-full h-11 p-0 rounded-lg text-gray-600 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                title="Back to Main Menu"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 text-gray-600 hover:text-primary">
                  <ArrowLeft className="w-4 h-4" />
                </div>
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBackToCloudCity}
                className="w-full rounded-lg text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Main Menu
              </Button>
            )}
          </div>
        </div>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <div className="flex-1 lg:ml-0 flex flex-col">
          {/* Top navigation - Desktop only */}
          <div className="hidden lg:block bg-white/80 backdrop-blur-md border-b border-gray-200/50 px-6 py-4 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm">
                  <Receipt className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">&gt;</span>
                  <span className="font-medium text-foreground capitalize">
                    {currentPage === 'dashboard' ? 'Dashboard' : currentPage.replace('-', ' ')}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" className="relative rounded-lg hover:bg-blue-50">
                  <Bell className="h-4 w-4" />
                </Button>

                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8 ring-2 ring-rose-100">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-gradient-to-br from-rose-500 to-pink-500 text-white">JW</AvatarFallback>
                  </Avatar>
                  <div className="hidden md:block">
                    <p className="text-sm font-medium">Master Admin</p>
                    <p className="text-xs text-muted-foreground">James Walker</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Page content */}
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}