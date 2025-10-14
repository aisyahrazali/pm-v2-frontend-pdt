import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TableListings } from '../../../../components/ui/table-listings';
import { SearchAndFilter } from '../../../../components/ui/search-and-filter';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { toast } from "sonner";
import { ConfirmationModal } from '../modal/ConfirmationModal';
import { RoleSummaryModal } from '../modal/RoleSummaryModal';
import { EditUserRolesDrawer } from '../components/EditUserRolesDrawer';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../../../../components/ui/tooltip';

interface AssignedUser {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
}

interface SystemRole {
  id: string;
  name: string;
  description: string;
  userGroup: 'employee' | 'resident' | 'tenant';
  assignedUsers: number;
  assignedUsersData: AssignedUser[];
  enabledModules: number;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
  status: 'enabled' | 'disabled';
}

// Mock user data for avatars
const generateMockUsers = (count: number): AssignedUser[] => {
  const names = [
    'Ahmad Rahman', 'Siti Nurhaliza', 'Tan Wei Ming', 'Raj Patel', 'Lim Mei Ling',
    'Hassan Ali', 'Lee Soon Keat', 'Priya Sharma', 'Wong Kar Wai', 'Fatimah Zahra',
    'David Chen', 'Nurul Ain', 'Kumar Raj', 'Alice Tan', 'Muhammad Faiz',
    'Sarah Lee', 'Arjun Singh', 'Mei Chen', 'Ravi Kumar', 'Lisa Wong',
    'Azlan Ibrahim', 'Jenny Lim', 'Deepak Mehta', 'Grace Teo', 'Farid Naser',
    'Maya Devi', 'Jason Ng', 'Kavitha Raj', 'Eric Lau', 'Zainab Omar',
    'Tony Cheung', 'Rashida Ali', 'Vincent Goh', 'Anita Devi', 'Daniel Koh',
    'Rashid Hassan', 'Stella Chong', 'Suresh Kumar', 'Helen Ng', 'Amir Hakim',
    'Linda Tan', 'Prakash Raj', 'Emily Wong', 'Hafiz Rahman', 'Joanna Lim',
    'Sameer Khan', 'Rebecca Teo', 'Vikram Singh', 'Jasmine Lee', 'Nazir Ahmad'
  ];

  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500',
    'bg-cyan-500', 'bg-red-500', 'bg-indigo-500', 'bg-yellow-500', 'bg-teal-500'
  ];

  return Array.from({ length: count }, (_, index) => {
    const name = names[index % names.length];
    const nameParts = name.split(' ');
    const initials = nameParts.map(part => part.charAt(0)).join('');

    return {
      id: `user-${index + 1}`,
      name,
      initials,
      avatarColor: colors[index % colors.length]
    };
  });
};

// Mock data for system roles - only user roles (resident and tenant)
const mockSystemRoles: SystemRole[] = [
  {
    id: 'SR004',
    name: 'Unit Owner',
    description: 'Property owner with complete unit access and management rights',
    userGroup: 'resident',
    assignedUsers: 145,
    assignedUsersData: generateMockUsers(145),
    enabledModules: 8,
    permissions: ['facility-booking', 'community-forum', 'billing-management', 'property-documents'],
    createdAt: '05/01/2024',
    updatedAt: '15/01/2024',
    status: 'enabled'
  },
  {
    id: 'SR005',
    name: 'Unit Member',
    description: 'Family member or household resident with standard access',
    userGroup: 'resident',
    assignedUsers: 78,
    assignedUsersData: generateMockUsers(78),
    enabledModules: 5,
    permissions: ['facility-booking', 'community-forum', 'visitor-registration'],
    createdAt: '05/01/2024',
    updatedAt: '12/01/2024',
    status: 'enabled'
  },
  {
    id: 'SR006',
    name: 'Master Tenant',
    description: 'Primary tenant with full rental management access',
    userGroup: 'tenant',
    assignedUsers: 32,
    assignedUsersData: generateMockUsers(32),
    enabledModules: 6,
    permissions: ['facility-booking', 'service-requests', 'lease-management', 'subletting'],
    createdAt: '03/01/2024',
    updatedAt: '14/01/2024',
    status: 'enabled'
  },
  {
    id: 'SR007',
    name: 'Tenant Member',
    description: 'Secondary tenant with basic tenancy access',
    userGroup: 'tenant',
    assignedUsers: 95,
    assignedUsersData: generateMockUsers(95),
    enabledModules: 4,
    permissions: ['facility-booking', 'service-requests', 'visitor-registration'],
    createdAt: '02/01/2024',
    updatedAt: '10/01/2024',
    status: 'enabled'
  },
  {
    id: 'SR009',
    name: 'Record Only',
    description: 'View-only access for record keeping purposes',
    userGroup: 'resident',
    assignedUsers: 12,
    assignedUsersData: generateMockUsers(12),
    enabledModules: 2,
    permissions: ['document-view', 'basic-profile'],
    createdAt: '25/12/2023',
    updatedAt: '05/01/2024',
    status: 'enabled'
  }
];

// Badge colors matching user management listing
const getRoleBadgeColor = (roleName: string) => {
  switch (roleName) {
    case 'Unit Owner':
      return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
    case 'Master Tenant':
      return 'bg-green-100 text-green-700 hover:bg-green-200';
    case 'Unit Member':
      return 'bg-pink-100 text-pink-700 hover:bg-pink-200';
    case 'Tenant Member':
      return 'bg-teal-100 text-teal-700 hover:bg-teal-200';
    case 'Record Only':
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    default:
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
  }
};

interface UserRolesPageProps {
  onBack?: () => void;
}

export default function UserRolesPage({ onBack }: UserRolesPageProps) {
  // Navigation hook
  const navigate = useNavigate();

  // Back button handler
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/role/user');
    }
  };

  // Search and filter state
  const [searchTerm, setSearchTerm] = React.useState('');
  const [itemsPerPage, setItemsPerPage] = React.useState('10');
  const [activeFilters, setActiveFilters] = React.useState<Record<string, string>>({
    dateRange: 'all',
    assignedUsers: 'all',
    modules: 'all'
  });

  // Pagination state
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPageNum = parseInt(itemsPerPage);
  const totalPages = Math.ceil(mockSystemRoles.length / itemsPerPageNum);
  const startIndex = (currentPage - 1) * itemsPerPageNum;
  const endIndex = startIndex + itemsPerPageNum;
  const paginatedData = mockSystemRoles.slice(startIndex, endIndex);

  // Role summary modal state
  const [isRoleSummaryOpen, setIsRoleSummaryOpen] = React.useState(false);
  const [selectedRoleForSummary, setSelectedRoleForSummary] = React.useState<SystemRole | null>(null);

  // Edit user drawer state
  const [isEditDrawerOpen, setIsEditDrawerOpen] = React.useState(false);
  const [selectedRoleForEdit, setSelectedRoleForEdit] = React.useState<SystemRole | null>(null);


  // Status toggle confirmation modal state
  const [statusConfirmationState, setStatusConfirmationState] = React.useState<{
    isOpen: boolean;
    role?: SystemRole;
    newStatus?: 'enabled' | 'disabled';
  }>({
    isOpen: false
  });

  // Role status state management
  const [roleStatuses, setRoleStatuses] = React.useState<Record<string, 'enabled' | 'disabled'>>(() => {
    const initialStatuses: Record<string, 'enabled' | 'disabled'> = {};
    mockSystemRoles.forEach(role => {
      initialStatuses[role.id] = role.status;
    });
    return initialStatuses;
  });


  const handleEdit = (role: SystemRole) => {
    setSelectedRoleForEdit(role);
    setIsEditDrawerOpen(true);
  };


  // Export functionality
  const handleExport = (selectedRoles: SystemRole[]) => {
    toast.success(`Exporting ${selectedRoles.length} user roles...`);
  };

  const handlePrint = (selectedRoles: SystemRole[]) => {
    toast.success(`Printing ${selectedRoles.length} user roles...`);
  };



  // Updated handleView to use role summary modal
  const handleView = (role: SystemRole) => {
    setSelectedRoleForSummary(role);
    setIsRoleSummaryOpen(true);
  };


  // Handle role update submission
  const handleRoleSubmit = (roleData: any) => {
    toast.success("Role updated!", {
      description: `"${roleData.roleName || roleData.name || 'Unknown'}" has been updated successfully. All users with this role will see the updated permissions.`
    });
    setIsEditDrawerOpen(false);
    setSelectedRoleForEdit(null);
  };

  // Status toggle handler
  const handleStatusToggle = (role: SystemRole) => {
    const currentStatus = roleStatuses[role.id] || role.status;
    const newStatus = currentStatus === 'enabled' ? 'disabled' : 'enabled';

    setStatusConfirmationState({
      isOpen: true,
      role,
      newStatus
    });
  };

  // Status confirmation handlers
  const handleConfirmStatusChange = () => {
    if (statusConfirmationState.role && statusConfirmationState.newStatus) {
      const { role, newStatus } = statusConfirmationState;

      setRoleStatuses(prev => ({
        ...prev,
        [role.id]: newStatus
      }));

      toast.success(
        `Role ${newStatus === 'enabled' ? 'enabled' : 'disabled'}!`,
        {
          description: `"${role.name}" has been ${newStatus}. ${
            newStatus === 'disabled'
              ? 'Users with this role will no longer be able to log in.'
              : 'Users with this role can now log in normally.'
          }`
        }
      );

      setStatusConfirmationState({ isOpen: false });
    }
  };

  const handleCloseStatusConfirmation = () => {
    setStatusConfirmationState({ isOpen: false });
  };

  // Search and filter handlers
  const updateSearch = (value: string) => {
    setSearchTerm(value);
  };

  const updateFilter = (key: string, value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setItemsPerPage('10');
    setActiveFilters({
      dateRange: 'all',
      assignedUsers: 'all',
      modules: 'all'
    });
    setCurrentPage(1);
  };

  // Pagination handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items.toString());
    setCurrentPage(1); // Reset to first page when items per page changes
  };

  const hasActiveFilters = searchTerm !== '' ||
    Object.values(activeFilters).some(value => value !== 'all');

  const totalCount = mockSystemRoles.length;
  const filteredCount = hasActiveFilters ? Math.floor(totalCount * 0.8) : totalCount;

  // Get enabled modules list for tooltip
  const getEnabledModulesList = (role: SystemRole) => {
    const allModules = [
      'Dashboard Access',
      'Property Management',
      'User Management',
      'Facility Booking',
      'Community Forum',
      'Billing & Payments',
      'Maintenance Requests',
      'Document Management',
      'Emergency Alerts',
      'Visitor Management',
      'Service Requests',
      'Lease Management'
    ];
    return allModules.slice(0, role.enabledModules);
  };

  // Table columns
  const columns = [
    {
      key: 'name' as keyof SystemRole,
      title: 'Role',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: 'Unit Owner', label: 'Unit Owner' },
        { value: 'Unit Member', label: 'Unit Member' },
        { value: 'Master Tenant', label: 'Master Tenant' },
        { value: 'Tenant Member', label: 'Tenant Member' },
        { value: 'Record Only', label: 'Record Only' }
      ],
      filterPlaceholder: 'Role',
      render: (_: any, role: SystemRole) => {
        return (
          <Badge
            className={`${getRoleBadgeColor(role.name)} border-0 font-medium px-2 py-1`}
          >
            {role.name}
          </Badge>
        );
      }
    },
    {
      key: 'description' as keyof SystemRole,
      title: 'Description',
      sortable: true,
      filterType: 'text' as const,
      filterPlaceholder: 'Search descriptions...',
      render: (_: any, role: SystemRole) => {
        return (
          <p className="text-sm text-gray-600 max-w-xs leading-relaxed" title={role.description}>
            {role.description}
          </p>
        );
      }
    },
    {
      key: 'assignedUsers' as keyof SystemRole,
      title: 'Assigned Users',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: '1-10', label: '1-10 Users' },
        { value: '11-25', label: '11-25 Users' },
        { value: '26-50', label: '26-50 Users' },
        { value: '51+', label: '51+ Users' }
      ],
      filterPlaceholder: 'Users Range',
      render: (_: any, role: SystemRole) => {
        return (
          <div className="text-sm text-gray-900 font-medium">
            {role.assignedUsers} users
          </div>
        );
      }
    },
    {
      key: 'enabledModules' as keyof SystemRole,
      title: 'Modules',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: '1-3', label: '1-3 Modules' },
        { value: '4-6', label: '4-6 Modules' },
        { value: '7-9', label: '7-9 Modules' },
        { value: '10+', label: '10+ Modules' }
      ],
      filterPlaceholder: 'Modules',
      render: (_: any, role: SystemRole) => {
        const modulesList = getEnabledModulesList(role);

        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="cursor-help">
                  <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700 text-xs font-medium shadow-sm hover:bg-blue-100">
                    {role.enabledModules} enabled
                  </Badge>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-white border border-gray-200 shadow-lg max-w-xs">
                <div className="p-2">
                  <div className="font-medium text-gray-900 mb-2">Enabled Modules:</div>
                  <div className="space-y-1 text-sm text-gray-600">
                    {modulesList.map((module, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></div>
                        <span>{module}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
    {
      key: 'status' as keyof SystemRole,
      title: 'Status',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: 'enabled', label: 'Enabled' },
        { value: 'disabled', label: 'Disabled' }
      ],
      filterPlaceholder: 'Status',
      render: (_: any, role: SystemRole) => {
        const currentStatus = roleStatuses[role.id] || role.status;
        const isEnabled = currentStatus === 'enabled';

        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleStatusToggle(role)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer hover:shadow-sm ${
                    isEnabled
                      ? 'bg-green-100 border border-green-200 text-green-700 hover:bg-green-150 hover:border-green-300 hover:shadow-green-200/50'
                      : 'bg-gray-100 border border-gray-200 text-gray-600 hover:bg-gray-150 hover:border-gray-300 hover:shadow-gray-200/50'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${isEnabled ? 'bg-green-500' : 'bg-gray-400'}`} />
                  {isEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Click to {isEnabled ? 'disable' : 'enable'} this role</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
    {
      key: 'updatedAt' as keyof SystemRole,
      title: 'Last Updated',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: 'today', label: 'Today' },
        { value: 'last-7-days', label: 'Last 7 days' },
        { value: 'last-30-days', label: 'Last 30 days' },
        { value: 'last-90-days', label: 'Last 90 days' }
      ],
      filterPlaceholder: 'Date Range',
      render: (_: any, role: SystemRole) => {
        return (
          <div className="text-sm text-gray-900">
            <div className="font-medium">{role.updatedAt}</div>
          </div>
        );
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleBack}
            className="flex items-center border-gray-300"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1>User Roles</h1>
            <p className="text-muted-foreground">Configure user roles and permissions for residents and tenants in your properties.</p>
          </div>
        </div>
      </div>

      {/* SearchAndFilter */}
      <SearchAndFilter
        searchTerm={searchTerm}
        onSearchChange={updateSearch}
        searchPlaceholder="Search by role name, description, or permissions"
        quickFilters={[
          {
            value: activeFilters.dateRange || "all",
            options: [
              { value: "all", label: "All Dates" },
              { value: "today", label: "Today" },
              { value: "last-7-days", label: "Last 7 days" },
              { value: "last-30-days", label: "Last 30 days" },
              { value: "last-90-days", label: "Last 90 days" },
            ],
            onChange: (value) => updateFilter("dateRange", value),
            placeholder: "Date Range",
          },
        ]}
        filteredCount={filteredCount}
        totalCount={totalCount}
        itemName="user roles"
        advancedFilters={{
          itemsPerPage: {
            value: itemsPerPage,
            onChange: (value) => setItemsPerPage(value),
          },
          propertyFilter: {
            value: "all",
            onChange: () => {},
            options: [{ value: "all", label: "All Properties" }],
          },
          customFilters: [
            {
              value: activeFilters.assignedUsers || "all",
              onChange: (value) => updateFilter("assignedUsers", value),
              options: [
                { value: "all", label: "All Users" },
                { value: "1-10", label: "1-10 Users" },
                { value: "11-25", label: "11-25 Users" },
                { value: "26-50", label: "26-50 Users" },
                { value: "51+", label: "51+ Users" },
              ],
              placeholder: "Assigned Users",
            },
            {
              value: activeFilters.modules || "all",
              onChange: (value) => updateFilter("modules", value),
              options: [
                { value: "all", label: "All Modules" },
                { value: "1-3", label: "1-3 Modules" },
                { value: "4-6", label: "4-6 Modules" },
                { value: "7-9", label: "7-9 Modules" },
                { value: "10+", label: "10+ Modules" },
              ],
              placeholder: "Modules",
            },
          ],
        }}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        className="mb-4"
      />

      {/* Table */}
      <TableListings
        data={paginatedData}
        columns={columns}
        actions={{
          view: handleView,
          edit: handleEdit
        }}
        selectionActions={{
          onExport: handleExport,
          onPrint: handlePrint
        }}
        pagination={{
          currentPage: currentPage,
          totalPages: totalPages,
          totalItems: mockSystemRoles.length,
          itemsPerPage: itemsPerPageNum,
          onPageChange: handlePageChange,
          onItemsPerPageChange: handleItemsPerPageChange
        }}
      />


      {/* Role Summary Modal */}
      <RoleSummaryModal
        isOpen={isRoleSummaryOpen}
        onClose={() => setIsRoleSummaryOpen(false)}
        role={selectedRoleForSummary}
      />

      {/* Status Toggle Confirmation Modal */}
      <ConfirmationModal
        isOpen={statusConfirmationState.isOpen}
        onClose={handleCloseStatusConfirmation}
        onConfirm={handleConfirmStatusChange}
        title={
          statusConfirmationState.newStatus === 'enabled'
            ? 'Enable Role'
            : 'Disable Role'
        }
        description={
          statusConfirmationState.role && statusConfirmationState.newStatus ? (
            <>
              Are you sure you want to{' '}
              <span className="font-semibold">
                {statusConfirmationState.newStatus === 'enabled' ? 'enable' : 'disable'}
              </span>{' '}
              the role{' '}
              <span className="font-semibold">"{statusConfirmationState.role.name}"</span>?
              <br /><br />
              {statusConfirmationState.newStatus === 'disabled' ? (
                <>
                  This will prevent users with this role from logging in. There are{' '}
                  <span className="font-semibold">{statusConfirmationState.role.assignedUsers} users</span>{' '}
                  currently assigned to this role.
                </>
              ) : (
                <>
                  This will allow users with this role to log in normally. There are{' '}
                  <span className="font-semibold">{statusConfirmationState.role.assignedUsers} users</span>{' '}
                  currently assigned to this role.
                </>
              )}
            </>
          ) : (
            'Are you sure you want to change the role status?'
          )
        }
        confirmText={
          statusConfirmationState.newStatus === 'enabled' ? 'Enable' : 'Disable'
        }
        cancelText="Cancel"
        confirmVariant={
          statusConfirmationState.newStatus === 'disabled' ? 'destructive' : 'default'
        }
        showSuccessToast={false}
      />

      {/* Edit User Roles Drawer */}
      <EditUserRolesDrawer
        isOpen={isEditDrawerOpen}
        onClose={() => {
          setIsEditDrawerOpen(false);
          setSelectedRoleForEdit(null);
        }}
        onSubmit={handleRoleSubmit}
        role={selectedRoleForEdit}
        isAdminRole={false}
      />
    </div>
  );
}