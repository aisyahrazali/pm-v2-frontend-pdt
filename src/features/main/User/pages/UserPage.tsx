import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../../components/ui/button';
import { SearchAndFilter } from '../../../../components/ui/search-and-filter';
import { TableListings, type TableListingsColumn, StatusBadge } from '../../../../components/ui/table-listings';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { AddUserDrawer } from '../components/AddUserDrawer';
import { ImportDrawer } from '../components/ImportDrawer';
import { ConfirmationModal } from '../modal/ConfirmationModal';
import { UserDetailsPage } from './UserDetailsPage';
import {
  Plus,
  Settings,
  User,
  Building,
  Phone,
  Mail,
  Eye,
  EyeOff
} from 'lucide-react';
import { toast } from "sonner";

// User data type
interface UserData {
  id: string;
  name: string;
  userNumber: string;
  icNumber: string;
  phone: string;
  email: string;
  role: string;
  unit: string;
  status: string;
  registrationDate: string;
  lastLogin: string;
  relationship: string;
  tags?: string[];
  statusDate: string;
  // Multiple units support
  units?: Array<{
    unitNumber: string;
    blockTower: string;
    property: string;
    relationship: string;
    moveInDate: string;
    status: string;
    isPrimary?: boolean;
  }>;
}

export default function UserPage() {
  // Navigation hook
  const navigate = useNavigate();

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [itemsPerPage, setItemsPerPage] = useState('10');

  // Drawer state management
  const [isAddUserDrawerOpen, setIsAddUserDrawerOpen] = useState(false);
  const [isImportDrawerOpen, setIsImportDrawerOpen] = useState(false);

  // User details page state
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [selectedUserType, setSelectedUserType] = useState<'user' | 'tenant' | 'occupant'>('user');
  const [showUserDetails, setShowUserDetails] = useState(false);

  // Delete confirmation modal state
  const [deleteConfirmationState, setDeleteConfirmationState] = useState<{
    isOpen: boolean;
    userToDelete?: UserData;
  }>({
    isOpen: false
  });

  // IC masking state - track which ICs are visible
  const [visibleICs, setVisibleICs] = useState<Set<string>>(new Set());

  // Contact masking state - track which contact info is visible
  const [visibleContacts, setVisibleContacts] = useState<Set<string>>(new Set());

  // Sample user data
  const users: UserData[] = [
    {
      id: 'user-1',
      name: 'Ahmad Rahman',
      userNumber: 'USR001',
      icNumber: '850123-10-5678',
      phone: '+60 12-345 6789',
      email: 'ahmad.rahman@cloudcity.com',
      role: 'Unit Owner',
      unit: 'A-15-02',
      status: 'Active',
      registrationDate: '2023-01-10',
      lastLogin: '2024-06-10 09:30 AM',
      relationship: 'Owner',
      tags: ['VIP', 'Committee Member'],
      statusDate: '2023-01-10',
      units: [
        {
          unitNumber: 'A-15-02',
          blockTower: 'Block A',
          property: 'Pavilion Residences',
          relationship: 'Owner',
          moveInDate: '2023-01-10',
          status: 'Active',
          isPrimary: true
        },
        {
          unitNumber: 'B-08-05',
          blockTower: 'Block B',
          property: 'Pavilion Residences',
          relationship: 'Investment',
          moveInDate: '2023-06-15',
          status: 'Active',
          isPrimary: false
        },
        {
          unitNumber: 'C-12-08',
          blockTower: 'Block C',
          property: 'Pavilion Residences',
          relationship: 'Investment',
          moveInDate: '2024-01-20',
          status: 'Active',
          isPrimary: false
        }
      ]
    },
    {
      id: 'user-2',
      name: 'Lim Wei Ming',
      userNumber: 'USR002',
      icNumber: '920215-08-1234',
      phone: '+60 12-456 7890',
      email: 'lim.weiming@email.com',
      role: 'Master Tenant',
      unit: 'B-08-05',
      status: 'Pending',
      registrationDate: '2023-02-15',
      lastLogin: '2024-06-10 08:15 AM',
      relationship: 'Primary Tenant',
      tags: ['New Resident'],
      statusDate: '2023-02-15'
    },
    {
      id: 'user-3',
      name: 'Raj Patel',
      userNumber: 'USR003',
      icNumber: '880320-14-9876',
      phone: '+60 12-567 8901',
      email: 'raj.patel@email.com',
      role: 'Unit Member',
      unit: 'C-12-08',
      status: 'Active',
      registrationDate: '2023-03-20',
      lastLogin: '2024-06-09 05:45 PM',
      relationship: 'Owner',
      tags: ['Long Term Resident'],
      statusDate: '2023-03-20'
    },
    {
      id: 'user-4',
      name: 'Sarah Tan',
      userNumber: 'USR004',
      icNumber: '000415-06-5432',
      phone: '+60 12-678 9012',
      email: 'sarah.tan@email.com',
      role: 'Tenant Member',
      unit: 'B-08-05',
      status: 'Deactivated',
      registrationDate: '2023-04-15',
      lastLogin: '2024-06-08 02:20 PM',
      relationship: 'Family Member',
      tags: ['Student'],
      statusDate: '2023-04-15'
    },
    {
      id: 'user-5',
      name: 'David Wong',
      userNumber: 'USR005',
      icNumber: '751201-11-7890',
      phone: '+60 12-789 0123',
      email: 'david.wong@email.com',
      role: 'Record Only',
      unit: 'D-05-12',
      status: 'Defaulter',
      registrationDate: '2022-12-01',
      lastLogin: '2024-05-20 11:45 AM',
      relationship: 'Previous Owner',
      tags: ['Alumni', 'Former Resident'],
      statusDate: '2024-01-15'
    }
  ];

  // Filter options
  const filterOptions = {
    categoryOptions: [
      { value: 'all', label: 'All Categories' },
      { value: 'resident', label: 'Residents' },
      { value: 'tenant', label: 'Tenants' },
      { value: 'family', label: 'Family Members' },
    ],
    propertyOptions: [
      { value: 'all', label: 'All Properties' },
      { value: 'tower-a', label: 'Tower A' },
      { value: 'tower-b', label: 'Tower B' },
      { value: 'tower-c', label: 'Tower C' },
    ],
    roleOptions: [
      { value: 'all', label: 'All Relationships' },
      { value: 'owner', label: 'Owner' },
      { value: 'tenant', label: 'Primary Tenant' },
      { value: 'family', label: 'Family Member' },
    ]
  };

  // Computed values
  const filteredCount = users.length;
  const totalCount = users.length;
  const hasActiveFilters = Object.values(activeFilters).some(value => value !== 'all' && value !== '');

  // Event handlers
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
    setActiveFilters({});
    setSearchTerm('');
  };

  const handleUserRoleConfig = () => {
    navigate('/role/user-roles');
  };

  const handleAddUser = (userType: string) => {
    console.log('Add user:', userType);
    setIsAddUserDrawerOpen(true);
  };

  const handleBulkImport = () => {
    console.log('Bulk import users');
    setIsImportDrawerOpen(true);
  };

  const handleViewUser = (userData: any, type: string) => {
    console.log('View user:', userData, type);
    setSelectedUser(userData);
    setSelectedUserType(type as 'user' | 'tenant' | 'occupant');
    setShowUserDetails(true);
  };

  const handleBackToUserList = () => {
    setShowUserDetails(false);
    setSelectedUser(null);
  };

  const handleEditUser = (userData: UserData) => {
    console.log('Edit user:', userData);
    // TODO: Implement edit user functionality
  };

  const handleDeleteUser = (userData: UserData) => {
    setDeleteConfirmationState({
      isOpen: true,
      userToDelete: userData
    });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmationState.userToDelete) {
      const userName = deleteConfirmationState.userToDelete.name;
      console.log('Deleting user:', userName);

      // TODO: Implement actual user deletion logic here
      // Example: await deleteUserAPI(deleteConfirmationState.userToDelete.id)

      // Show success toast
      toast.success("User deleted!", {
        description: `"${userName}" has been removed from the system.`,
      });

      // Close the modal
      handleCloseDeleteConfirmation();
    }
  };

  const handleCloseDeleteConfirmation = () => {
    setDeleteConfirmationState({
      isOpen: false
    });
  };

  // IC masking helper functions
  const toggleICVisibility = (userId: string) => {
    setVisibleICs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  };

  const maskIC = (icNumber: string) => {
    // Mask middle digits: 850123-10-5678 -> 850***-**-5678
    return icNumber.replace(/(\d{3})\d{3}-\d{2}-(\d{4})/, '$1***-**-$2');
  };

  // Contact masking helper functions
  const toggleContactVisibility = (userId: string) => {
    setVisibleContacts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  };

  const maskEmail = (email: string) => {
    // Mask email: ahmad.rahman@cloudcity.com -> ah***@******.com
    const [localPart, domain] = email.split('@');
    const [domainName, extension] = domain.split('.');
    const maskedLocal = localPart.substring(0, 2) + '***';
    const maskedDomain = '*'.repeat(Math.min(domainName.length, 6));
    return `${maskedLocal}@${maskedDomain}.${extension}`;
  };

  const maskPhone = (phone: string) => {
    // Mask phone: +60 12-345 6789 -> +60 **-*** 6789
    return phone.replace(/(\+60\s)(\d{2})-(\d{3})(\s\d{4})/, '$1**-***$4');
  };

  // Table columns for TableListings
  const userColumns: TableListingsColumn<UserData>[] = [
    {
      key: 'name',
      title: 'Name',
      sortable: true,
      render: (_, row) => {
        const isICVisible = visibleICs.has(row.id);
        const displayIC = isICVisible ? row.icNumber : maskIC(row.icNumber);

        return (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <div className="font-medium">{row.name}</div>
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <span>IC: {displayIC}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleICVisibility(row.id);
                  }}
                  className="p-0.5 hover:bg-gray-100 rounded transition-colors"
                  title={isICVisible ? 'Hide IC' : 'Show IC'}
                >
                  {isICVisible ? (
                    <EyeOff className="w-3 h-3" />
                  ) : (
                    <Eye className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>
          </div>
        );
      },
      filterType: 'text',
      filterPlaceholder: 'Search names...'
    },
    {
      key: 'role',
      title: 'Role',
      sortable: true,
      render: (_, row) => {
        // Colorblind-friendly custom styling for each role
        const getRoleStyling = (role: string) => {
          switch (role) {
            case 'Unit Owner':
              // Dark blue - easily distinguishable
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-blue-100 text-blue-800 border-blue-200";
            case 'Unit Member':
              // Orange - colorblind friendly alternative to green
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-orange-100 text-orange-800 border-orange-200";
            case 'Master Tenant':
              // Purple - distinct from blue and orange
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-purple-100 text-purple-800 border-purple-200";
            case 'Tenant Member':
              // Lighter purple - related to master tenant but distinct
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-violet-50 text-violet-700 border-violet-200";
            case 'Record Only':
              // Keep gray as requested
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-gray-100 text-gray-800 border-gray-200";
            default:
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-gray-100 text-gray-800 border-gray-200";
          }
        };

        return (
          <span className={getRoleStyling(row.role)}>
            {row.role}
          </span>
        );
      },
      filterType: 'select',
      filterOptions: [
        { value: 'Unit Owner', label: 'Unit Owner' },
        { value: 'Unit Member', label: 'Unit Member' },
        { value: 'Master Tenant', label: 'Master Tenant' },
        { value: 'Tenant Member', label: 'Tenant Member' },
        { value: 'Record Only', label: 'Record Only' },
      ]
    },
    {
      key: 'email',
      title: 'Contact Info',
      sortable: true,
      render: (_, row) => {
        const isContactVisible = visibleContacts.has(row.id);
        const displayEmail = isContactVisible ? row.email : maskEmail(row.email);
        const displayPhone = isContactVisible ? row.phone : maskPhone(row.phone);

        return (
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Phone className="w-3 h-3 text-gray-400" />
              <span className="text-sm">{displayPhone}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleContactVisibility(row.id);
                }}
                className="p-0.5 hover:bg-gray-100 rounded transition-colors ml-1"
                title={isContactVisible ? 'Hide Contact Info' : 'Show Contact Info'}
              >
                {isContactVisible ? (
                  <EyeOff className="w-3 h-3" />
                ) : (
                  <Eye className="w-3 h-3" />
                )}
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-3 h-3 text-gray-400" />
              <span className="text-sm">{displayEmail}</span>
            </div>
          </div>
        );
      },
      filterType: 'text',
      filterPlaceholder: 'Search contact...'
    },
    {
      key: 'unit',
      title: 'Unit Location',
      sortable: true,
      render: (_, row) => (
        <div className="flex items-center space-x-2">
          <div>
            <div className="font-medium">{row.unit}</div>
            <div className="text-xs text-gray-500">{row.relationship}</div>
          </div>
        </div>
      ),
      filterType: 'text',
      filterPlaceholder: 'Search units...'
    },
    {
      key: 'tags',
      title: 'Tags',
      sortable: false,
      render: (_, row) => (
        <div className="flex items-center space-x-2">
          <div className="flex flex-wrap gap-1">
            {row.tags && row.tags.length > 0 ? (
              row.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200"
                >
                  {tag}
                </span>
              ))
            ) : (
              <span className="text-sm text-gray-400">No tags</span>
            )}
          </div>
        </div>
      ),
      filterType: 'text',
      filterPlaceholder: 'Search tags...'
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (_, row) => {
        // Custom styling for each status with appropriate colors
        const getStatusStyling = (status: string) => {
          switch (status) {
            case 'Active':
              // Green for active users
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-green-100 text-green-800 border-green-200";
            case 'Pending':
              // Yellow/amber for pending approval
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-yellow-100 text-yellow-800 border-yellow-200";
            case 'Deactivated':
              // Gray for deactivated users
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-gray-100 text-gray-800 border-gray-200";
            case 'Defaulter':
              // Red for defaulters (requires attention)
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-red-100 text-red-800 border-red-200";
            default:
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-gray-100 text-gray-800 border-gray-200";
          }
        };

        return (
          <span className={getStatusStyling(row.status)}>
            {row.status}
          </span>
        );
      },
      filterType: 'select',
      filterOptions: [
        { value: 'Active', label: 'Active' },
        { value: 'Pending', label: 'Pending' },
        { value: 'Deactivated', label: 'Deactivated' },
        { value: 'Defaulter', label: 'Defaulter' },
      ]
    },
    {
      key: 'statusDate',
      title: 'Status Date',
      sortable: true,
      render: (_, row) => (
        <div className="flex items-center space-x-2">
          
          <span className="text-sm">{row.statusDate}</span>
        </div>
      ),
      filterType: 'text',
      filterPlaceholder: 'Search dates...'
    },
  ];

  // Show UserDetailsPage if a user is selected
  if (showUserDetails && selectedUser) {
    return (
      <UserDetailsPage
        userData={selectedUser}
        userType={selectedUserType}
        onBack={handleBackToUserList}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>User Management</h1>
          <p className="text-muted-foreground">Manage users and property owners within your buildings</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="text-gray-600 hover:text-gray-800 hover:bg-gray-100 border-gray-300"
            onClick={handleUserRoleConfig}
          >
            <Settings className="h-4 w-4 mr-2" />
            User Roles
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleAddUser('Resident')}>
                Add User
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleBulkImport}>
                Bulk Import
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <SearchAndFilter
        searchTerm={searchTerm}
        onSearchChange={updateSearch}
        searchPlaceholder="Search by name, IC, unit, or relationship"
        quickFilters={[
          {
            value: activeFilters.dateRange || "all",
            options: [
              { value: "all", label: "All Dates" },
              { value: "last-7-days", label: "Last 7 days" },
              { value: "last-30-days", label: "Last 30 days" },
              { value: "last-90-days", label: "Last 90 days" },
              { value: "this-year", label: "This year" },
            ],
            onChange: (value) => updateFilter("dateRange", value),
            placeholder: "Move-in Date",
          },
          {
            value: activeFilters.category || "all",
            options: filterOptions.categoryOptions,
            onChange: (value) => updateFilter("category", value),
            placeholder: "Category",
          },
        ]}
        filteredCount={filteredCount}
        totalCount={totalCount}
        itemName="residents"
        advancedFilters={{
          itemsPerPage: {
            value: itemsPerPage,
            onChange: (value) => setItemsPerPage(value),
          },
          propertyFilter: {
            value: activeFilters.property || "all",
            onChange: (value) => updateFilter("property", value),
            options: filterOptions.propertyOptions,
          },
          customFilters: [
            {
              value: activeFilters.role || "all",
              onChange: (value) => updateFilter("role", value),
              options: filterOptions.roleOptions,
              placeholder: "Relationship",
            },
          ],
        }}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        className="mb-4"
      />

      <TableListings
        data={users}
        columns={userColumns}
        actions={{
          view: (row) => handleViewUser(row, 'user'),
          edit: handleEditUser,
          delete: handleDeleteUser,
        }}
        enableColumnFilters={true}
      />

      {/* Drawers */}
      <AddUserDrawer
        isOpen={isAddUserDrawerOpen}
        onClose={() => setIsAddUserDrawerOpen(false)}
        onSave={(userData) => {
          console.log('Save user:', userData);
          setIsAddUserDrawerOpen(false);
        }}
      />

      <ImportDrawer
        isOpen={isImportDrawerOpen}
        onClose={() => setIsImportDrawerOpen(false)}
        onImport={(data) => {
          console.log('Import data:', data);
          setIsImportDrawerOpen(false);
        }}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={deleteConfirmationState.isOpen}
        onClose={handleCloseDeleteConfirmation}
        onConfirm={handleConfirmDelete}
        title="Delete User"
        description={
          deleteConfirmationState.userToDelete ? (
            <>
              Are you sure you want to delete{' '}
              <span className="font-semibold">"{deleteConfirmationState.userToDelete.name}"</span>?
              <br /><br />
              This action cannot be undone. All data associated with this user will be permanently removed from the system.
            </>
          ) : (
            'Are you sure you want to delete this user?'
          )
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="destructive"
        showSuccessToast={false}
      />
    </div>
  );
}