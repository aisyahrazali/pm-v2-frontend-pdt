import React, { useState, useEffect } from 'react';
import { Button } from '../../../../components/ui/button';
import { FloatingInput } from '../../../../components/ui/floating-input';
import { FloatingTextarea } from '../../../../components/ui/floating-textarea';
import { Badge } from '../../../../components/ui/badge';
import { Checkbox } from '../../../../components/ui/checkbox';
import { ModuleCard } from '../../../../components/ui/module-card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../../../components/ui/tooltip';
import {
  X,
  ChevronLeft,
  ChevronRight,
  User,
  Settings,
  Shield,
  Building,
  Home,
  UserCheck,
  PieChart,
  Users,
  Loader2,
  Check,
  Lock,
  Eye,
  ChevronDown,
  Phone,
  IdCard,
  Plus,
  AlertTriangle,
  CreditCard,
  Car,
  Wifi,
  Wrench,
  Code,
  Store,
  BookOpen,
  Briefcase,
  CheckSquare,
  Square,
  Minus,
  Copy,
  RotateCcw,
  Globe,
  FileBarChart,
  Activity,
  Heart,
  Zap,
  HardHat,
  Library,
  UserCog,
  BarChart3,
  MapPin
} from 'lucide-react';
import { toast } from "sonner";

export type DrawerSize = "30%" | "40%" | "50%" | "55%" | "60%" | "70%" | "80%" | "90%";

const getDrawerWidthClass = (size: DrawerSize): string => {
  const sizeMap: Record<DrawerSize, string> = {
    "30%": "w-[30%]",
    "40%": "w-[40%]",
    "50%": "w-[50%]",
    "55%": "w-[55%]",
    "60%": "w-[60%]",
    "70%": "w-[70%]",
    "80%": "w-[80%]",
    "90%": "w-[90%]"
  };
  return sizeMap[size] || "w-[55%]";
};

const getDrawerWidthStyle = (size: DrawerSize): React.CSSProperties => {
  return {
    width: size,
    maxWidth: size
  };
};

// Core modules configuration
const coreModules = [
  {
    key: 'building',
    name: 'Building',
    description: 'Building operations and management',
    icon: Building,
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
    colorClass: 'text-blue-600',
    subModules: [
      {
        name: 'Site Management',
        tooltip: 'Manage multiple property sites, locations, and facility configurations'
      },
      {
        name: 'Property Management',
        tooltip: 'Oversee property details, configurations, and administrative settings'
      },
      {
        name: 'Level Management',
        tooltip: 'Manage building levels, floor configurations, and level-specific settings'
      },
      {
        name: 'Unit Management',
        tooltip: 'Manage individual units, apartments, and residential/commercial spaces'
      }
    ]
  },
  {
    key: 'user',
    name: 'User',
    description: 'User accounts and profiles',
    icon: User,
    bgClass: 'bg-green-50',
    borderClass: 'border-green-200',
    colorClass: 'text-green-600',
    subModules: [
      {
        name: 'Employee Management',
        tooltip: 'Manage employee accounts, roles, and organizational hierarchy'
      },
      {
        name: 'Resident Management',
        tooltip: 'Manage resident profiles, property ownership, and homeowner information'
      },
      {
        name: 'Tenant Management',
        tooltip: 'Handle tenant profiles, lease information, and rental management'
      },
      {
        name: 'Occupant Management',
        tooltip: 'Manage building occupants, residents, and temporary inhabitants'
      }
    ]
  },
  {
    key: 'management',
    name: 'Management',
    description: 'Administrative management tools',
    icon: Shield,
    bgClass: 'bg-purple-50',
    borderClass: 'border-purple-200',
    colorClass: 'text-purple-600',
    subModules: [
      {
        name: 'Notice',
        tooltip: 'Create and distribute official notices, announcements, and communications'
      },
      {
        name: 'E-Document',
        tooltip: 'Manage digital documents, contracts, and electronic file systems'
      },
      {
        name: 'E-Form',
        tooltip: 'Design and deploy electronic forms for data collection and processes'
      },
      {
        name: 'Facility',
        tooltip: 'Oversee facility bookings, resource allocation, and amenity management'
      }
    ]
  }
];

// Pro modules configuration
const proModules = [
  {
    key: 'community',
    name: 'Community',
    description: 'Community engagement and events',
    icon: Users,
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
    colorClass: 'text-orange-600',
    subModules: [
      {
        name: 'Event',
        tooltip: 'Plan, organize, and manage community events and social activities'
      },
      {
        name: 'Feedback/Inquiry',
        tooltip: 'Handle resident feedback, inquiries, and customer service requests'
      },
      {
        name: 'Discussion',
        tooltip: 'Facilitate community discussions, forums, and resident communication'
      }
    ]
  },
  {
    key: 'reports',
    name: 'Reports',
    description: 'Data analysis and reporting',
    icon: PieChart,
    bgClass: 'bg-indigo-50',
    borderClass: 'border-indigo-200',
    colorClass: 'text-indigo-600',
    subModules: [
      {
        name: 'Generate Report',
        tooltip: 'Create custom reports, analytics, and data visualizations'
      },
      {
        name: 'Report History',
        tooltip: 'Access historical reports, archived data, and previous analytics'
      },
      {
        name: 'Audit Trail',
        tooltip: 'Track system changes, user activities, and compliance logs'
      }
    ]
  }
];

// Plus modules configuration
const plusModules = [
  {
    key: 'settings',
    name: 'Settings',
    description: 'System configuration and preferences',
    icon: Settings,
    bgClass: 'bg-gray-50',
    borderClass: 'border-gray-200',
    colorClass: 'text-gray-600',
    subModules: [
      {
        name: 'System Roles',
        tooltip: 'Configure user roles, permissions, and access control settings'
      },
      {
        name: 'Customization',
        tooltip: 'Personalize system appearance, themes, and user interface settings'
      }
    ]
  }
];

interface SystemRole {
  id: string;
  name: string;
  description: string;
  userGroup: 'employee' | 'resident' | 'tenant';
  assignedUsers: number;
  enabledModules: number;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}

interface EditUserRoleSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (roleData: UpdatedRoleData) => void;
  role: SystemRole | null;
  onUpdate?: (roleData: UpdatedRoleData) => void;
  size?: DrawerSize;
  onSizeChange?: (size: DrawerSize) => void;
  title?: string;
  description?: string;
  showOverlay?: boolean;
}

interface RoleFormData {
  roleName: string;
  roleDescription: string;
}

interface UpdatedRoleData extends RoleFormData {
  userGroup?: string;
  enabledModules: number;
  enabledModulesList: string[];
  moduleStates: Record<string, boolean>;
  permissions: Record<string, boolean>;
  generalConfig: GeneralConfig;
}

interface GeneralConfig {
  phoneNoVisible: boolean;
  icPassportVisible: boolean;
  expanded: boolean;
  phoneNoPermissions: {
    view: boolean;
    edit: boolean;
    add: boolean;
    delete: boolean;
  };
  icPassportPermissions: {
    view: boolean;
    edit: boolean;
    add: boolean;
    delete: boolean;
  };
}

const getDefaultFormData = (role?: SystemRole | null): RoleFormData => ({
  roleName: role?.name || '',
  roleDescription: role?.description || ''
});

const getDefaultGeneralConfig = (): GeneralConfig => ({
  phoneNoVisible: true,
  icPassportVisible: true,
  expanded: true,
  phoneNoPermissions: {
    view: true,
    edit: false,
    add: false,
    delete: false
  },
  icPassportPermissions: {
    view: true,
    edit: false,
    add: false,
    delete: false
  }
});

export function EditUserRoleSidePanel({
  isOpen,
  onClose,
  onSubmit,
  role,
  onUpdate,
  size = "55%",
  onSizeChange,
  title = "Edit User Role",
  description = "Configure role permissions and access control for this user role.",
  showOverlay = true
}: EditUserRoleSidePanelProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [formData, setFormData] = useState<RoleFormData>(getDefaultFormData(role));

  // Button states and countdown
  const [buttonState, setButtonState] = useState<'idle' | 'updating' | 'updated'>('idle');
  const [countdown, setCountdown] = useState(3);
  const [countdownInterval, setCountdownInterval] = useState<NodeJS.Timeout | null>(null);

  // Module and permission states
  const [activeTab, setActiveTab] = useState('general');
  const [activePreviewTab, setActivePreviewTab] = useState('general'); // Add this state at the top level
  const [generalConfig, setGeneralConfig] = useState<GeneralConfig>(getDefaultGeneralConfig());
  const [moduleStates, setModuleStates] = useState<Record<string, boolean>>({});
  const [permissions, setPermissions] = useState<Record<string, boolean>>({});
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());

  // Reset form when drawer opens or role changes
  useEffect(() => {
    if (isOpen && role) {
      // Clear any existing countdown interval
      if (countdownInterval) {
        clearInterval(countdownInterval);
        setCountdownInterval(null);
      }

      setFormData(getDefaultFormData(role));
      setButtonState('idle');
      setCountdown(3);
      setCurrentStep(1);
      setActiveTab('general');

      // Initialize module states based on role permissions
      const initialModuleStates: Record<string, boolean> = {};
      [...coreModules, ...proModules, ...plusModules].forEach(module => {
        initialModuleStates[module.key] = role?.permissions?.includes(module.key) || false;
      });
      setModuleStates(initialModuleStates);
    }
  }, [isOpen, role, countdownInterval]);

  // Cleanup interval on unmount and when drawer closes
  useEffect(() => {
    return () => {
      if (countdownInterval) {
        clearInterval(countdownInterval);
        setCountdownInterval(null);
      }
    };
  }, [countdownInterval]);

  // Cleanup when drawer closes
  useEffect(() => {
    if (!isOpen && countdownInterval) {
      clearInterval(countdownInterval);
      setCountdownInterval(null);
    }
  }, [isOpen, countdownInterval]);

  const sidebarSections = [
    {
      id: "role-information",
      label: "Role Information",
      icon: User,
      step: 1,
    },
    {
      id: "module-permissions",
      label: "Module Permissions",
      icon: Settings,
      step: 2,
    },
    {
      id: "preview",
      label: "Preview",
      icon: Eye,
      step: 3,
    },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Module handlers
  const handleModuleToggle = (moduleKey: string, enabled: boolean) => {
    setModuleStates(prev => ({
      ...prev,
      [moduleKey]: enabled
    }));
  };

  const toggleModuleExpansion = (moduleKey: string) => {
    setExpandedModules(prev => {
      const newSet = new Set(prev);
      if (newSet.has(moduleKey)) {
        newSet.delete(moduleKey);
      } else {
        newSet.add(moduleKey);
      }
      return newSet;
    });
  };

  const handlePermissionChange = (moduleKey: string, subModule: string, action: string, enabled: boolean) => {
    const permissionKey = `${moduleKey}-${subModule}-${action}`;
    setPermissions(prev => ({
      ...prev,
      [permissionKey]: enabled
    }));
  };

  const handleModulePermissionToggle = (moduleKey: string, action: string, enabled: boolean) => {
    // Toggle all submodule permissions for this action
    const module = [...coreModules, ...proModules, ...plusModules].find(m => m.key === moduleKey);
    if (module) {
      const updates: Record<string, boolean> = {};
      module.subModules.forEach(subModule => {
        const permissionKey = `${moduleKey}-${subModule.name}-${action}`;
        updates[permissionKey] = enabled;
      });
      setPermissions(prev => ({
        ...prev,
        ...updates
      }));
    }
  };

  const toggleAllCoreModules = (enabled: boolean) => {
    const updates: Record<string, boolean> = {};
    coreModules.forEach(module => {
      updates[module.key] = enabled;
    });
    setModuleStates(prev => ({ ...prev, ...updates }));
  };

  const toggleAllProModules = (enabled: boolean) => {
    const updates: Record<string, boolean> = {};
    proModules.forEach(module => {
      updates[module.key] = enabled;
    });
    setModuleStates(prev => ({ ...prev, ...updates }));
  };

  const toggleAllPlusModules = (enabled: boolean) => {
    const updates: Record<string, boolean> = {};
    plusModules.forEach(module => {
      updates[module.key] = enabled;
    });
    setModuleStates(prev => ({ ...prev, ...updates }));
  };

  // Step validation
  const canAccessStep = (step: number): boolean => {
    if (step === 1) return true;
    if (step === 2) return formData.roleName.trim() !== '' && formData.roleDescription.trim() !== '';
    if (step === 3) {
      // Preview is always accessible
      return true;
    }
    return false;
  };

  const canProceed = (): boolean => {
    if (currentStep === 1) {
      return formData.roleName.trim() !== '' && formData.roleDescription.trim() !== '';
    }
    if (currentStep === 2) {
      return Object.values(moduleStates).some(enabled => enabled);
    }
    if (currentStep === 3) {
      const hasEnabledModules = Object.values(moduleStates).some(enabled => enabled);
      return formData.roleName.trim() !== '' && formData.roleDescription.trim() !== '' && hasEnabledModules;
    }
    return false;
  };

  const handleNext = () => {
    if (currentStep < 3 && canProceed()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!canProceed()) {
      toast.error('Please fill in all required fields', {
        dismissible: true,
      });
      return;
    }

    // Clear any existing countdown interval
    if (countdownInterval) {
      clearInterval(countdownInterval);
      setCountdownInterval(null);
    }

    // Start updating state
    setButtonState('updating');

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const enabledModules = Object.entries(moduleStates)
        .filter(([_, enabled]) => enabled)
        .map(([key, _]) => key);

      const roleData = {
        ...formData,
        userGroup: role?.userGroup,
        enabledModules: enabledModules.length,
        enabledModulesList: enabledModules,
        moduleStates,
        permissions: permissions,
        generalConfig
      };

      // Call the onSubmit function
      onSubmit(roleData);
      if (role?.id) {
        onUpdate?.(roleData);
      }

      // Show updated state with countdown
      setButtonState('updated');
      setCountdown(3);

      // Start countdown
      const newCountdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(newCountdownInterval);
            setCountdownInterval(null);
            handleCancel();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      setCountdownInterval(newCountdownInterval);

    } catch (error) {
      // Handle error case - reset to idle state
      setButtonState('idle');

      // Show error message to user
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred while updating the role';
      toast.error('Update Failed', {
        description: errorMessage,
        dismissible: true,
      });

      console.error('Role update failed:', error);
    }
  };

  const handleCancel = () => {
    // Clear any existing countdown interval
    if (countdownInterval) {
      clearInterval(countdownInterval);
      setCountdownInterval(null);
    }

    setFormData(getDefaultFormData(role));
    setButtonState('idle');
    setCountdown(3);
    setCurrentStep(1);
    setActiveTab('general');
    setActivePreviewTab('general');
    setGeneralConfig(getDefaultGeneralConfig());
    setModuleStates({});
    setPermissions({});
    setExpandedModules(new Set());
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            {/* Role Information Section */}
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-start text-base">
                    <span className="bg-white pr-4 text-gray-900 font-medium">Role Information</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Configure basic role details and settings for this user role</p>
              </div>

              <div className="space-y-4">
                {/* Role Name */}
                <div>
                  <FloatingInput
                    label={
                      <>
                        Role Name <span className="text-red-500">*</span>
                      </>
                    }
                    value={formData.roleName}
                    onChange={(e) => handleInputChange("roleName", e.target.value)}
                    placeholder="Enter role name"
                    disabled={role?.userGroup !== 'employee'}
                    helperText={role?.userGroup !== 'employee' ? "User role names are fixed and cannot be modified" : undefined}
                  />
                </div>

                {/* Role Description */}
                <div>
                  <FloatingTextarea
                    label={
                      <>
                        Role Description <span className="text-red-500">*</span>
                      </>
                    }
                    value={formData.roleDescription}
                    onChange={(value) => handleInputChange("roleDescription", value)}
                    placeholder="Describe the role and its responsibilities"
                    className="min-h-[100px]"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8">
            {/* Module Permissions Section */}
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-start text-base">
                    <span className="bg-white pr-4 text-gray-900 font-medium">Module Permissions</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Select modules and configure access permissions for this role</p>
              </div>

              <div>
                <div className="flex items-center justify-between border-b border-gray-200">
                  <nav className="flex space-x-6 overflow-x-auto">
                    {[
                      { id: 'general', label: 'General' },
                      { id: 'core', label: 'Core Modules' },
                      { id: 'plus', label: 'Plus Modules' },
                      { id: 'pro', label: 'Pro Modules' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                          activeTab === tab.id
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="mt-6">
                  {activeTab === 'general' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-medium text-gray-900">General Configuration</h3>
                        <p className="text-sm text-gray-600">
                          Configure general visibility settings and permissions for this role.
                        </p>
                      </div>

                      {/* General Configuration Module Card */}
                      <ModuleCard
                        module={{
                          key: 'general-configuration',
                          name: 'Privacy & Personal Info',
                          description: 'User data access and privacy settings',
                          icon: Settings,
                          bgClass: 'bg-purple-50',
                          borderClass: 'border-purple-200',
                          colorClass: 'text-purple-600',
                          subModules: [
                            {
                              name: 'Phone Number',
                              tooltip: 'Configure access permissions for user phone numbers'
                            },
                            {
                              name: 'IC/Passport Number',
                              tooltip: 'Configure access permissions for user identification numbers'
                            }
                          ]
                        }}
                        isEnabled={true}
                        isExpanded={true}
                        permissions={{
                          'general-configuration-Phone Number-view': generalConfig.phoneNoPermissions?.view || false,
                          'general-configuration-Phone Number-edit': generalConfig.phoneNoPermissions?.edit || false,
                          'general-configuration-Phone Number-add': generalConfig.phoneNoPermissions?.add || false,
                          'general-configuration-Phone Number-delete': generalConfig.phoneNoPermissions?.delete || false,
                          'general-configuration-IC/Passport Number-view': generalConfig.icPassportPermissions?.view || false,
                          'general-configuration-IC/Passport Number-edit': generalConfig.icPassportPermissions?.edit || false,
                          'general-configuration-IC/Passport Number-add': generalConfig.icPassportPermissions?.add || false,
                          'general-configuration-IC/Passport Number-delete': generalConfig.icPassportPermissions?.delete || false,
                        }}
                        onModuleToggle={(moduleKey, enabled) => {
                          setGeneralConfig(prev => ({
                            ...prev,
                            phoneNoVisible: enabled,
                            icPassportVisible: enabled
                          }));
                        }}
                        onExpansionToggle={(moduleKey) => {
                          setGeneralConfig(prev => ({
                            ...prev,
                            expanded: !prev.expanded
                          }));
                        }}
                        onPermissionChange={(moduleKey, subModule, action, enabled) => {
                          const subModuleName = typeof subModule === 'object' ? subModule.name : subModule;
                          if (subModuleName === 'Phone Number') {
                            setGeneralConfig(prev => ({
                              ...prev,
                              phoneNoPermissions: {
                                ...prev.phoneNoPermissions,
                                [action]: enabled
                              }
                            }));
                          } else if (subModuleName === 'IC/Passport Number') {
                            setGeneralConfig(prev => ({
                              ...prev,
                              icPassportPermissions: {
                                ...prev.icPassportPermissions,
                                [action]: enabled
                              }
                            }));
                          }
                        }}
                        onModulePermissionToggle={(moduleKey, action, enabled) => {
                          setGeneralConfig(prev => ({
                            ...prev,
                            phoneNoPermissions: {
                              ...prev.phoneNoPermissions,
                              [action]: enabled
                            },
                            icPassportPermissions: {
                              ...prev.icPassportPermissions,
                              [action]: enabled
                            }
                          }));
                        }}
                      />
                    </div>
                  )}

                  {activeTab === 'core' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">Core Modules</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Essential system modules for basic functionality.
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAllCoreModules(true)}
                            className="text-xs px-3 py-1.5 border-gray-300"
                          >
                            Enable All
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAllCoreModules(false)}
                            className="text-xs px-3 py-1.5 border-gray-300"
                          >
                            Disable All
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {coreModules.map((module) => (
                          <ModuleCard
                            key={module.key}
                            module={module}
                            isEnabled={moduleStates[module.key] || false}
                            isExpanded={expandedModules.has(module.key)}
                            permissions={permissions}
                            onModuleToggle={handleModuleToggle}
                            onExpansionToggle={toggleModuleExpansion}
                            onPermissionChange={handlePermissionChange}
                            onModulePermissionToggle={handleModulePermissionToggle}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'plus' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">Plus Modules</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Premium modules for specialized features and extended capabilities.
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAllPlusModules(true)}
                            className="text-xs px-3 py-1.5 border-gray-300"
                          >
                            Enable All
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAllPlusModules(false)}
                            className="text-xs px-3 py-1.5 border-gray-300"
                          >
                            Disable All
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {plusModules.map((module) => (
                          <ModuleCard
                            key={module.key}
                            module={module}
                            isEnabled={moduleStates[module.key] || false}
                            isExpanded={expandedModules.has(module.key)}
                            permissions={permissions}
                            onModuleToggle={handleModuleToggle}
                            onExpansionToggle={toggleModuleExpansion}
                            onPermissionChange={handlePermissionChange}
                            onModulePermissionToggle={handleModulePermissionToggle}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'pro' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">Pro Modules</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Professional modules for advanced functionality and business operations.
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAllProModules(true)}
                            className="text-xs px-3 py-1.5 border-gray-300"
                          >
                            Enable All
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAllProModules(false)}
                            className="text-xs px-3 py-1.5 border-gray-300"
                          >
                            Disable All
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {proModules.map((module) => (
                          <ModuleCard
                            key={module.key}
                            module={module}
                            isEnabled={moduleStates[module.key] || false}
                            isExpanded={expandedModules.has(module.key)}
                            permissions={permissions}
                            onModuleToggle={handleModuleToggle}
                            onExpansionToggle={toggleModuleExpansion}
                            onPermissionChange={handlePermissionChange}
                            onModulePermissionToggle={handleModulePermissionToggle}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        const enabledCoreModules = coreModules.filter(module => moduleStates[module.key]).length;
        const enabledProModules = proModules.filter(module => moduleStates[module.key]).length;
        const enabledPlusModules = plusModules.filter(module => moduleStates[module.key]).length;
        const totalEnabledModules = enabledCoreModules + enabledProModules + enabledPlusModules;

        // Calculate preview data at the component level
        const enabledCoreModulesList = coreModules.filter(module => moduleStates[module.key]);
        const enabledProModulesList = proModules.filter(module => moduleStates[module.key]);
        const enabledPlusModulesList = plusModules.filter(module => moduleStates[module.key]);
        const hasGeneralConfig = true; // Always show general tab

        const tabs = [
          { id: 'general', label: 'General', count: hasGeneralConfig ? 1 : 0 },
          { id: 'core', label: 'Core Modules', count: enabledCoreModulesList.length },
          { id: 'pro', label: 'Pro Modules', count: enabledProModulesList.length },
          { id: 'plus', label: 'Plus Modules', count: enabledPlusModulesList.length }
        ].filter(tab => tab.count > 0);

        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-black text-[16px]">Role Summary</h3>
              <p className="text-sm text-gray-600 mt-1">
                Review the role configuration before updating.
              </p>
            </div>

            {/* Role Information Summary */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">{formData.roleName || 'Role Name'}</h3>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-white text-blue-700 border-blue-200">
                        {role?.userGroup ? role.userGroup.charAt(0).toUpperCase() + role.userGroup.slice(1) : 'User'} Role
                      </Badge>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {formData.roleDescription || 'No description provided'}
                  </p>
                </div>
              </div>
            </div>

            {/* Module Summary */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-lg border border-blue-200 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{enabledCoreModules}</div>
                  <div className="text-sm text-gray-600 mt-1">Core Modules</div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-purple-200 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{enabledProModules}</div>
                  <div className="text-sm text-gray-600 mt-1">Pro Modules</div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-orange-200 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{enabledPlusModules}</div>
                  <div className="text-sm text-gray-600 mt-1">Plus Modules</div>
                </div>
              </div>
            </div>

            {/* Enabled Modules List */}
            {totalEnabledModules > 0 && (
              <div className="bg-white rounded-lg">
                <div className="py-4">
                  <div className="space-y-1">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-slate-200" />
                      </div>
                      <div className="relative flex justify-start text-base">
                        <span className="bg-white pr-4 text-slate-600 font-medium">Enabled Modules</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500">{totalEnabledModules} modules selected</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-b border-gray-200">
                  <nav className="flex space-x-6 overflow-x-auto">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActivePreviewTab(tab.id)}
                        className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 whitespace-nowrap ${
                          activePreviewTab === tab.id
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {tab.label} ({tab.count})
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="py-4">
                  {activePreviewTab === 'general' && hasGeneralConfig && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium text-gray-900">General Configuration</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Privacy and personal information access settings.
                        </p>
                      </div>

                      <div className="bg-purple-50 border-purple-200 rounded-lg border-2">
                        <div className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="p-2 rounded-md bg-white/50">
                                <Settings className="w-5 h-5 text-purple-600" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">Privacy & Personal Info</div>
                                <div className="text-sm text-gray-600 mt-1">User data access and privacy settings</div>
                                <div className="text-xs text-gray-500 mt-1">2 information types</div>
                              </div>
                            </div>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                              Enabled
                            </Badge>
                          </div>
                        </div>

                        <div className="border-t border-gray-200 bg-white rounded-b-lg">
                          <div className="px-4 py-3 bg-white border-b border-gray-200">
                            <h4 className="font-medium text-gray-900 text-sm">Permission Overview</h4>
                            <p className="text-xs text-gray-600 mt-1">
                              Current permissions for Privacy & Personal Info information types
                            </p>
                          </div>

                          <div className="p-4">
                            <div className="overflow-hidden border border-gray-200 rounded-md">
                              <table className="w-full text-sm">
                                <thead>
                                  <tr className="border-b border-gray-200 bg-gray-50">
                                    <th className="text-left py-2 px-3 font-medium text-gray-600">Information Type</th>
                                    <th className="text-center py-2 px-2 font-medium text-gray-600">View</th>
                                    <th className="text-center py-2 px-2 font-medium text-gray-600">Edit</th>
                                    <th className="text-center py-2 px-2 font-medium text-gray-600">Add</th>
                                    <th className="text-center py-2 px-2 font-medium text-gray-600">Delete</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr className="border-b border-gray-100 bg-white">
                                    <td className="py-2 px-3">Phone Number</td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.phoneNoPermissions.view ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.phoneNoPermissions.view && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.phoneNoPermissions.edit ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.phoneNoPermissions.edit && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.phoneNoPermissions.add ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.phoneNoPermissions.add && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.phoneNoPermissions.delete ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.phoneNoPermissions.delete && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                  </tr>
                                  <tr className="bg-white">
                                    <td className="py-2 px-3">IC/Passport Number</td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.icPassportPermissions.view ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.icPassportPermissions.view && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.icPassportPermissions.edit ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.icPassportPermissions.edit && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.icPassportPermissions.add ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.icPassportPermissions.add && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                    <td className="py-2 px-2 text-center">
                                      <div className={`w-4 h-4 rounded border mx-auto ${generalConfig.icPassportPermissions.delete ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                        {generalConfig.icPassportPermissions.delete && <Check className="w-3 h-3 text-white m-0.5" />}
                                      </div>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'core' && enabledCoreModulesList.length > 0 && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium text-gray-900">Core Modules</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Essential system modules for basic functionality.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {enabledCoreModulesList.map((module) => (
                          <div key={module.key} className={`${module.bgClass} ${module.borderClass} rounded-lg border-2`}>
                            <div
                              className="p-4 cursor-pointer"
                              onClick={() => toggleModuleExpansion(module.key)}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="p-2 rounded-md bg-white/50">
                                    <module.icon className={`w-5 h-5 ${module.colorClass}`} />
                                  </div>
                                  <div>
                                    <div className="font-medium text-gray-900">{module.name}</div>
                                    <div className="text-sm text-gray-600 mt-1">{module.description}</div>
                                    <div className="text-xs text-gray-500 mt-1">{module.subModules.length} submodules</div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                                    Enabled
                                  </Badge>
                                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                                    expandedModules.has(module.key) ? 'rotate-180' : ''
                                  }`} />
                                </div>
                              </div>
                            </div>

                            {expandedModules.has(module.key) && (
                              <div className="border-t border-gray-200 bg-white rounded-b-lg">
                                <div className="px-4 py-3 bg-white border-b border-gray-200">
                                  <h4 className="font-medium text-gray-900 text-sm">Permission Overview</h4>
                                  <p className="text-xs text-gray-600 mt-1">
                                    Current permissions for {module.name} submodules
                                  </p>
                                </div>

                                <div className="p-4">
                                  <div className="overflow-hidden border border-gray-200 rounded-md">
                                    <table className="w-full text-sm">
                                      <thead>
                                        <tr className="border-b border-gray-200 bg-gray-50">
                                          <th className="text-left py-2 px-3 font-medium text-gray-600">Submodule</th>
                                          <th className="text-center py-2 px-2 font-medium text-gray-600">View</th>
                                          <th className="text-center py-2 px-2 font-medium text-gray-600">Edit</th>
                                          <th className="text-center py-2 px-2 font-medium text-gray-600">Add</th>
                                          <th className="text-center py-2 px-2 font-medium text-gray-600">Delete</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {module.subModules.map((subModule, index) => {
                                          const actions = ['view', 'edit', 'add', 'delete'];
                                          return (
                                            <tr key={index} className={`${index !== module.subModules.length - 1 ? 'border-b border-gray-100' : ''} bg-white`}>
                                              <td className="py-2 px-3">{subModule.name}</td>
                                              {actions.map((action) => {
                                                const permissionKey = `${module.key}-${subModule.name}-${action}`;
                                                const hasPermission = permissions[permissionKey] || false;
                                                return (
                                                  <td key={action} className="py-2 px-2 text-center">
                                                    <div className={`w-4 h-4 rounded border mx-auto ${hasPermission ? 'bg-blue-500 border-blue-500' : 'bg-gray-200 border-gray-300'}`}>
                                                      {hasPermission && <Check className="w-3 h-3 text-white m-0.5" />}
                                                    </div>
                                                  </td>
                                                );
                                              })}
                                            </tr>
                                          );
                                        })}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'pro' && enabledProModulesList.length > 0 && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium text-gray-900">Pro Modules</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Professional modules for advanced functionality and business operations.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {enabledProModulesList.map((module) => (
                          <ModuleCard
                            key={module.key}
                            module={module}
                            isEnabled={true}
                            isExpanded={expandedModules.has(module.key)}
                            permissions={permissions}
                            onModuleToggle={() => {}} // Read-only in summary view
                            onExpansionToggle={toggleModuleExpansion}
                            onPermissionChange={() => {}} // Read-only in summary view
                            onModulePermissionToggle={() => {}} // Read-only in summary view
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'plus' && enabledPlusModulesList.length > 0 && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium text-gray-900">Plus Modules</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Premium modules for specialized features and extended capabilities.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {enabledPlusModulesList.map((module) => (
                          <ModuleCard
                            key={module.key}
                            module={module}
                            isEnabled={true}
                            isExpanded={expandedModules.has(module.key)}
                            permissions={permissions}
                            onModuleToggle={() => {}} // Read-only in summary view
                            onExpansionToggle={toggleModuleExpansion}
                            onPermissionChange={() => {}} // Read-only in summary view
                            onModulePermissionToggle={() => {}} // Read-only in summary view
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {totalEnabledModules === 0 && (
                    <div className="text-center py-8">
                      <div className="text-gray-400 mb-2">
                        <Shield className="w-8 h-8 mx-auto opacity-50" />
                      </div>
                      <p className="text-sm text-gray-500">No modules selected</p>
                      <p className="text-xs text-gray-400">Choose modules to enable access</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen || !role) return null;

  return (
    <>
      {/* Backdrop/Overlay - Following existing AddUserDrawer style */}
      {showOverlay && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full z-[9998] transition-all duration-300 ease-out bg-black/55"
          onClick={handleCancel}
        />
      )}

      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col max-w-[90%] ${getDrawerWidthClass(size)} rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${
          isOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
        style={{
          ...getDrawerWidthStyle(size),
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Drawer Header - Full Width */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200 ml-4"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Content Area - Sidebar and Content Side by Side */}
        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} transition-all duration-300 border-r border-gray-200/50 bg-gray-50/80 backdrop-blur-md flex flex-col`}>
            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto sidebar-scroll">
              <div className="p-3 transition-all duration-300">
                {/* Navigation */}
                <nav className="space-y-1 px-0">
                  {sidebarSections.map((section) => {
                    const isActive = currentStep === section.step;
                    const isCompleted = currentStep > section.step;
                    const canAccess = canAccessStep(section.step);
                    const isLocked = !canAccess;

                    const buttonContent = (
                      <Button
                        key={section.id}
                        variant="ghost"
                        onClick={() => {
                          if (canAccess) {
                            setCurrentStep(section.step);
                          }
                        }}
                        disabled={isLocked}
                        className={sidebarCollapsed
                          ? `w-full h-11 p-1 mx-0 rounded-lg transition-all duration-200 ${
                              isLocked
                                ? "cursor-not-allowed opacity-50"
                                : isActive
                                ? "bg-blue-50 hover:bg-blue-100"
                                : "hover:bg-gray-100 dark:hover:bg-gray-800"
                            }`
                          : `w-full justify-start h-11 rounded-lg transition-all duration-200 ${
                              isLocked
                                ? "cursor-not-allowed opacity-50 text-gray-400"
                                : isActive
                                ? "bg-primary/10 text-primary"
                                : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                            }`
                        }
                      >
                        {sidebarCollapsed ? (
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
                              isLocked
                                ? "bg-gray-300"
                                : isActive
                                ? "bg-primary text-primary-foreground"
                                : "bg-gray-200 hover:bg-primary hover:text-primary-foreground"
                            }`}
                          >
                            <section.icon className="w-3 h-3" />
                          </div>
                        ) : (
                          <>
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 transition-all duration-200 ${
                                isLocked
                                  ? "bg-gray-300"
                                  : isActive
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-gray-200"
                              }`}
                            >
                              <section.icon className="w-3 h-3" />
                            </div>
                            <span className={`truncate font-medium ${isLocked ? 'text-gray-400' : ''}`}>
                              {section.label}
                            </span>
                          </>
                        )}
                      </Button>
                    );

                    if (sidebarCollapsed) {
                      return (
                        <TooltipProvider key={section.id}>
                          <Tooltip delayDuration={300}>
                            <TooltipTrigger asChild>
                              {buttonContent}
                            </TooltipTrigger>
                            <TooltipContent
                              side="right"
                              align="center"
                              className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium shadow-lg border border-gray-700 z-[60]"
                              sideOffset={8}
                            >
                              <div className="flex items-center space-x-2">
                                {isLocked && <Lock className="w-3 h-3" />}
                                <span>{section.label}</span>
                              </div>
                              {isLocked && (
                                <div className="text-xs text-gray-300 mt-1">
                                  Complete previous steps to unlock
                                </div>
                              )}
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      );
                    }

                    return buttonContent;
                  })}
                </nav>
              </div>
            </div>

            {/* Sidebar Bottom - Toggle Button */}
            <div className="p-4 border-t border-gray-200/50 shrink-0 transition-all duration-300">
              {sidebarCollapsed ? (
                <button
                  onClick={toggleSidebar}
                  aria-label="Expand sidebar"
                  className="w-full h-8 flex items-center justify-center rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                  title="Expand sidebar"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <Button
                  variant="ghost"
                  onClick={toggleSidebar}
                  aria-label="Collapse sidebar"
                  className="w-full justify-start h-8 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <ChevronLeft className="w-4 h-4 mr-3" />
                  <span>Collapse</span>
                </Button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 sidebar-scroll bg-white">
              {renderStepContent()}
            </div>
          </div>
        </div>

        {/* Footer with Action Buttons - Full Width Under Both Sidebar and Content */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl shrink-0">
          <div className="flex justify-between items-center">
            {/* Left side - Navigation */}
            <div className="flex space-x-3">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="px-6 py-2 border-gray-300 text-slate-600 hover:bg-slate-50 bg-white transition-all duration-200 rounded-lg flex items-center"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              )}
            </div>

            {/* Right side - Actions */}
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="px-6 py-2 border-gray-300 text-slate-600 hover:bg-slate-50 bg-white transition-all duration-200 rounded-lg"
              >
                Cancel
              </Button>
              {currentStep < 3 ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="px-6 py-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90 transition-all duration-200 rounded-lg"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={buttonState !== 'idle' || !canProceed()}
                  className={`px-6 py-2 text-white transition-all duration-200 rounded-lg ${
                    buttonState === 'idle'
                      ? 'bg-[#2B7FFF] hover:bg-[#2B7FFF]/90'
                      : buttonState === 'updating'
                      ? 'bg-[#2B7FFF]/80 cursor-not-allowed'
                      : 'bg-[#2B7FFF] hover:bg-[#2B7FFF]'
                  }`}
                >
                  {buttonState === 'idle' && (
                    <>
                      Update Role
                    </>
                  )}
                  {buttonState === 'updating' && (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Updating...
                    </>
                  )}
                  {buttonState === 'updated' && (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Updated! ({countdown})
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}