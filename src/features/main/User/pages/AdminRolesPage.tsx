import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TableListings } from '../../../../components/ui/table-listings';
import { SearchAndFilter } from '../../../../components/ui/search-and-filter';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { ChevronLeft, Plus, MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import { toast } from "sonner";
import { ConfirmationModal } from '../modal/ConfirmationModal';
import { RoleSummaryModal } from '../modal/RoleSummaryModal';
import { EditUserRolesDrawer } from '../components/EditUserRolesDrawer';
import { AddAdminRolesDrawer } from '../components/AddAdminRolesDrawer';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../../../../components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';

interface AssignedAdmin {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
}

interface AdminRole {
  id: string;
  name: string;
  description: string;
  userGroup: 'employee'; // Changed to 'employee' to match EditUserRolesDrawer
  assignedUsers: number;
  assignedUsersData: AssignedAdmin[];
  enabledModules: number;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
  status: 'enabled' | 'disabled';
}

// Mock admin data for avatars
const generateMockAdmins = (count: number): AssignedAdmin[] => {
  const names = [
    'John Smith', 'Sarah Lee', 'Michael Chen', 'Emily Wong', 'David Lim',
    'Jessica Tan', 'Robert Kumar', 'Linda Chen', 'Kevin Ng', 'Maria Santos',
    'Ahmed Hassan', 'Rachel Teo', 'Daniel Kim', 'Sophie Liu', 'Mark Johnson',
    'Priya Sharma', 'James Wilson', 'Anna Wang', 'Chris Brown', 'Melissa Zhou',
    'Ryan Lee', 'Grace Ho', 'Peter Lam', 'Catherine Ng', 'Steven Goh',
    'Michelle Tan', 'Andrew Chan', 'Jennifer Low', 'Thomas Yap', 'Stephanie Ong',
    'Nicholas Loh', 'Rebecca Chong', 'Jonathan Tay', 'Vanessa Koh', 'Patrick Sim',
    'Christine Lim', 'Matthew Soh', 'Diana Wee', 'Vincent Toh', 'Karen Seah'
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
      id: `admin-${index + 1}`,
      name,
      initials,
      avatarColor: colors[index % colors.length]
    };
  });
};

// Mock data for admin roles
const mockAdminRoles: AdminRole[] = [
  {
    id: 'AR001',
    name: 'Super Administrator',
    description: 'Complete system access with all administrative privileges',
    userGroup: 'employee',
    assignedUsers: 2,
    assignedUsersData: generateMockAdmins(2),
    enabledModules: 12,
    permissions: ['system-management', 'user-management', 'financial-management', 'property-management', 'security-access'],
    createdAt: '01/01/2024',
    updatedAt: '15/01/2024',
    status: 'enabled'
  },
  {
    id: 'AR002',
    name: 'Property Manager',
    description: 'Property management and resident services administration',
    userGroup: 'employee',
    assignedUsers: 8,
    assignedUsersData: generateMockAdmins(8),
    enabledModules: 10,
    permissions: ['property-management', 'resident-services', 'facility-management', 'maintenance-oversight'],
    createdAt: '02/01/2024',
    updatedAt: '18/01/2024',
    status: 'enabled'
  },
  {
    id: 'AR003',
    name: 'Finance Administrator',
    description: 'Financial operations and billing management',
    userGroup: 'employee',
    assignedUsers: 5,
    assignedUsersData: generateMockAdmins(5),
    enabledModules: 7,
    permissions: ['financial-management', 'billing-oversight', 'payment-processing', 'financial-reports'],
    createdAt: '03/01/2024',
    updatedAt: '20/01/2024',
    status: 'enabled'
  },
  {
    id: 'AR004',
    name: 'Operations Manager',
    description: 'Daily operations and facility management oversight',
    userGroup: 'employee',
    assignedUsers: 12,
    assignedUsersData: generateMockAdmins(12),
    enabledModules: 8,
    permissions: ['operations-management', 'facility-oversight', 'vendor-management', 'maintenance-coordination'],
    createdAt: '04/01/2024',
    updatedAt: '22/01/2024',
    status: 'enabled'
  },
  {
    id: 'AR005',
    name: 'Security Administrator',
    description: 'Security systems and access control management',
    userGroup: 'employee',
    assignedUsers: 6,
    assignedUsersData: generateMockAdmins(6),
    enabledModules: 6,
    permissions: ['security-management', 'access-control', 'visitor-management', 'emergency-response'],
    createdAt: '05/01/2024',
    updatedAt: '25/01/2024',
    status: 'enabled'
  },
  {
    id: 'AR006',
    name: 'IT Support',
    description: 'Technical support and system maintenance',
    userGroup: 'employee',
    assignedUsers: 4,
    assignedUsersData: generateMockAdmins(4),
    enabledModules: 5,
    permissions: ['technical-support', 'system-maintenance', 'user-support', 'backup-management'],
    createdAt: '06/01/2024',
    updatedAt: '28/01/2024',
    status: 'enabled'
  },
  {
    id: 'AR007',
    name: 'Customer Service',
    description: 'Resident support and communication management',
    userGroup: 'employee',
    assignedUsers: 15,
    assignedUsersData: generateMockAdmins(15),
    enabledModules: 4,
    permissions: ['resident-support', 'communication-management', 'complaint-handling', 'service-requests'],
    createdAt: '07/01/2024',
    updatedAt: '30/01/2024',
    status: 'enabled'
  },
  {
    id: 'AR008',
    name: 'Temporary Role',
    description: 'A temporary role for testing purpose',
    userGroup: 'employee',
    assignedUsers: 3,
    assignedUsersData: generateMockAdmins(3),
    enabledModules: 3,
    permissions: ['view-reports', 'monitoring-access', 'basic-dashboard'],
    createdAt: '08/01/2024',
    updatedAt: '02/02/2024',
    status: 'enabled'
  }
];

// Badge colors for admin roles
const getRoleBadgeColor = (roleName: string) => {
  switch (roleName) {
    case 'Super Administrator':
      return 'bg-red-100 text-red-700 hover:bg-red-200';
    case 'Property Manager':
      return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
    case 'Finance Administrator':
      return 'bg-green-100 text-green-700 hover:bg-green-200';
    case 'Operations Manager':
      return 'bg-purple-100 text-purple-700 hover:bg-purple-200';
    case 'Security Administrator':
      return 'bg-orange-100 text-orange-700 hover:bg-orange-200';
    case 'IT Support':
      return 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200';
    case 'Customer Service':
      return 'bg-pink-100 text-pink-700 hover:bg-pink-200';
    case 'Temporary Role':
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    default:
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
  }
};

interface AdminRolesPageProps {
  onBack?: () => void;
}

export default function AdminRolesPage({ onBack }: AdminRolesPageProps) {
  // Navigation hook
  const navigate = useNavigate();

  // Back button handler
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/role/admin');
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
  const totalPages = Math.ceil(mockAdminRoles.length / itemsPerPageNum);
  const startIndex = (currentPage - 1) * itemsPerPageNum;
  const endIndex = startIndex + itemsPerPageNum;
  const paginatedData = mockAdminRoles.slice(startIndex, endIndex);

  // Role summary modal state
  const [isRoleSummaryOpen, setIsRoleSummaryOpen] = React.useState(false);
  const [selectedRoleForSummary, setSelectedRoleForSummary] = React.useState<AdminRole | null>(null);

  // Edit admin drawer state
  const [isEditDrawerOpen, setIsEditDrawerOpen] = React.useState(false);
  const [selectedRoleForEdit, setSelectedRoleForEdit] = React.useState<AdminRole | null>(null);

  // Add admin drawer state
  const [isAddDrawerOpen, setIsAddDrawerOpen] = React.useState(false);


  // Delete confirmation modal state
  const [deleteConfirmationState, setDeleteConfirmationState] = React.useState<{
    isOpen: boolean;
    role?: AdminRole;
  }>({
    isOpen: false
  });

  // Status toggle confirmation modal state
  const [statusConfirmationState, setStatusConfirmationState] = React.useState<{
    isOpen: boolean;
    role?: AdminRole;
    newStatus?: 'enabled' | 'disabled';
  }>({
    isOpen: false
  });

  // Role status state management
  const [roleStatuses, setRoleStatuses] = React.useState<Record<string, 'enabled' | 'disabled'>>(() => {
    const initialStatuses: Record<string, 'enabled' | 'disabled'> = {};
    mockAdminRoles.forEach(role => {
      initialStatuses[role.id] = role.status;
    });
    return initialStatuses;
  });

  const handleEdit = (role: AdminRole) => {
    // Prevent editing Super Administrator role
    if (role.name === 'Super Administrator') {
      toast.error("Super Administrator role cannot be edited", {
        description: "This role is protected to ensure system security and access."
      });
      return;
    }
    setSelectedRoleForEdit(role);
    setIsEditDrawerOpen(true);
  };

  // Export functionality
  const handleExport = (selectedRoles: AdminRole[]) => {
    toast.success(`Exporting ${selectedRoles.length} admin roles...`);
  };

  const handlePrint = (selectedRoles: AdminRole[]) => {
    toast.success(`Printing ${selectedRoles.length} admin roles...`);
  };

  // Updated handleView to use role summary modal
  const handleView = (role: AdminRole) => {
    setSelectedRoleForSummary(role);
    setIsRoleSummaryOpen(true);
  };

  // Handle role update submission
  const handleRoleSubmit = (roleData: any) => {
    toast.success("Role updated!", {
      description: `"${roleData.roleName || roleData.name || 'Unknown'}" has been updated successfully. All administrators with this role will see the updated permissions.`
    });
    setIsEditDrawerOpen(false);
    setSelectedRoleForEdit(null);
  };

  // Handle add role
  const handleAddRole = () => {
    setIsAddDrawerOpen(true);
  };

  // Handle add role submission
  const handleAddRoleSubmit = (roleData: any) => {
    toast.success("Role created!", {
      description: `"${roleData.roleName || 'New Role'}" has been created successfully. You can now assign administrators to this role.`
    });
    setIsAddDrawerOpen(false);
  };

  // Handle delete role
  const handleDeleteRole = (role: AdminRole) => {
    // Prevent deleting Super Administrator role
    if (role.name === 'Super Administrator') {
      toast.error("Super Administrator role cannot be deleted", {
        description: "This role is protected to ensure system security and access."
      });
      return;
    }
    setDeleteConfirmationState({
      isOpen: true,
      role
    });
  };

  // Confirm delete role
  const handleConfirmDelete = () => {
    if (deleteConfirmationState.role) {
      const { role } = deleteConfirmationState;
      // Remove the duplicate toast - ConfirmationModal will handle it
      setDeleteConfirmationState({ isOpen: false });
      // In a real app, you would remove the role from your data here
    }
  };

  // Close delete confirmation
  const handleCloseDeleteConfirmation = () => {
    setDeleteConfirmationState({ isOpen: false });
  };

  // Status toggle handler
  const handleStatusToggle = (role: AdminRole) => {
    // Prevent status changes for Super Administrator role
    if (role.name === 'Super Administrator') {
      toast.error("Super Administrator role status cannot be changed", {
        description: "This role must remain enabled to ensure system security and access."
      });
      return;
    }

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
              ? 'Administrators with this role will no longer be able to log in.'
              : 'Administrators with this role can now log in normally.'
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

  const totalCount = mockAdminRoles.length;
  const filteredCount = hasActiveFilters ? Math.floor(totalCount * 0.8) : totalCount;

  // Get enabled modules list for tooltip
  const getEnabledModulesList = (role: AdminRole) => {
    const allModules = [
      'Dashboard Access',
      'User Management',
      'Property Management',
      'Financial Management',
      'Security Management',
      'Operations Management',
      'Maintenance Management',
      'Visitor Management',
      'Communication Center',
      'Reporting & Analytics',
      'System Configuration',
      'Emergency Management'
    ];
    return allModules.slice(0, role.enabledModules);
  };

  // Table columns
  const columns = [
    {
      key: 'name' as keyof AdminRole,
      title: 'Role',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: 'Super Administrator', label: 'Super Administrator' },
        { value: 'Property Manager', label: 'Property Manager' },
        { value: 'Finance Administrator', label: 'Finance Administrator' },
        { value: 'Operations Manager', label: 'Operations Manager' },
        { value: 'Security Administrator', label: 'Security Administrator' },
        { value: 'IT Support', label: 'IT Support' },
        { value: 'Customer Service', label: 'Customer Service' },
        { value: 'Temporary Role', label: 'Temporary Role' }
      ],
      filterPlaceholder: 'Role',
      render: (_: any, role: AdminRole) => {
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
      key: 'description' as keyof AdminRole,
      title: 'Description',
      sortable: true,
      filterType: 'text' as const,
      filterPlaceholder: 'Search descriptions...',
      render: (_: any, role: AdminRole) => {
        return (
          <p className="text-sm text-gray-600 max-w-xs leading-relaxed" title={role.description}>
            {role.description}
          </p>
        );
      }
    },
    {
      key: 'assignedUsers' as keyof AdminRole,
      title: 'Assigned Admin',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: '1-5', label: '1-5 Admin' },
        { value: '6-10', label: '6-10 Admin' },
        { value: '11-15', label: '11-15 Admin' },
        { value: '16+', label: '16+ Admin' }
      ],
      filterPlaceholder: 'Admin Range',
      render: (_: any, role: AdminRole) => {
        return (
          <div className="text-sm text-gray-900 font-medium">
            {role.assignedUsers} admin
          </div>
        );
      }
    },
    {
      key: 'enabledModules' as keyof AdminRole,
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
      render: (_: any, role: AdminRole) => {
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
      key: 'status' as keyof AdminRole,
      title: 'Status',
      sortable: true,
      filterType: 'select' as const,
      filterOptions: [
        { value: 'enabled', label: 'Enabled' },
        { value: 'disabled', label: 'Disabled' }
      ],
      filterPlaceholder: 'Status',
      render: (_: any, role: AdminRole) => {
        const currentStatus = roleStatuses[role.id] || role.status;
        const isEnabled = currentStatus === 'enabled';
        const isSuperAdmin = role.name === 'Super Administrator';

        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                {isSuperAdmin ? (
                  <div
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-not-allowed ${
                      isEnabled
                        ? 'bg-green-100 border border-green-200 text-green-700'
                        : 'bg-gray-100 border border-gray-200 text-gray-600'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${isEnabled ? 'bg-green-500' : 'bg-gray-400'}`} />
                    {isEnabled ? 'Enabled' : 'Disabled'}
                  </div>
                ) : (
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
                )}
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {isSuperAdmin
                    ? 'Super Administrator status cannot be changed'
                    : `Click to ${isEnabled ? 'disable' : 'enable'} this role`
                  }
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
    {
      key: 'updatedAt' as keyof AdminRole,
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
      render: (_: any, role: AdminRole) => {
        return (
          <div className="text-sm text-gray-900">
            <div className="font-medium">{role.updatedAt}</div>
          </div>
        );
      }
    },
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
            <h1>Administrator Roles</h1>
            <p className="text-muted-foreground">Configure administrator roles and permissions for staff and management users in your properties.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={handleAddRole}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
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
        itemName="admin roles"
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
                { value: "all", label: "All Admin" },
                { value: "1-5", label: "1-5 Admin" },
                { value: "6-10", label: "6-10 Admin" },
                { value: "11-15", label: "11-15 Admin" },
                { value: "16+", label: "16+ Admin" },
              ],
              placeholder: "Assigned Admin",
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
          edit: handleEdit,
          delete: handleDeleteRole,
        }}
        selectionActions={{
          onExport: handleExport,
          onPrint: handlePrint
        }}
        pagination={{
          currentPage: currentPage,
          totalPages: totalPages,
          totalItems: mockAdminRoles.length,
          itemsPerPage: itemsPerPageNum,
          onPageChange: handlePageChange,
          onItemsPerPageChange: handleItemsPerPageChange
        }}
      />

      {/* Role Summary Modal */}
      <RoleSummaryModal
        isOpen={isRoleSummaryOpen}
        onClose={() => setIsRoleSummaryOpen(false)}
        role={selectedRoleForSummary as any}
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
                  This will prevent administrators with this role from logging in. There are{' '}
                  <span className="font-semibold">{statusConfirmationState.role.assignedUsers} admin</span>{' '}
                  currently assigned to this role.
                </>
              ) : (
                <>
                  This will allow administrators with this role to log in normally. There are{' '}
                  <span className="font-semibold">{statusConfirmationState.role.assignedUsers} admin</span>{' '}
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


      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={deleteConfirmationState.isOpen}
        onClose={handleCloseDeleteConfirmation}
        onConfirm={handleConfirmDelete}
        title="Delete Admin Role"
        description={
          deleteConfirmationState.role ? (
            <>
              Are you sure you want to delete the role{' '}
              <span className="font-semibold">"{deleteConfirmationState.role.name}"</span>?
              <br /><br />
              This action cannot be undone. There are{' '}
              <span className="font-semibold">{deleteConfirmationState.role.assignedUsers} admin</span>{' '}
              currently assigned to this role. They will lose access to the system until reassigned to another role.
            </>
          ) : (
            'Are you sure you want to delete this admin role?'
          )
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="destructive"
        successMessage={`Role "${deleteConfirmationState.role?.name}" has been deleted successfully!`}
      />

      {/* Edit Admin Roles Drawer */}
      <EditUserRolesDrawer
        isOpen={isEditDrawerOpen}
        onClose={() => {
          setIsEditDrawerOpen(false);
          setSelectedRoleForEdit(null);
        }}
        onSubmit={handleRoleSubmit}
        role={selectedRoleForEdit}
        title="Edit Admin Role"
        description="Configure administrator role permissions and access control for staff and management users."
        isAdminRole={true}
      />

      {/* Add Admin Roles Drawer */}
      <AddAdminRolesDrawer
        isOpen={isAddDrawerOpen}
        onClose={() => setIsAddDrawerOpen(false)}
        onSubmit={handleAddRoleSubmit}
        title="Add Admin Role"
        description="Create a new administrator role with specific permissions and access control for staff and management users."
      />
    </div>
  );
}