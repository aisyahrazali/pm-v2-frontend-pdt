import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../../components/ui/button';
import { SearchAndFilter } from '../../../../components/ui/search-and-filter';
import { TableListings, type TableListingsColumn } from '../../../../components/ui/table-listings';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { AddUserDrawer } from '../components/AddUserDrawer';
import { ImportDrawer } from '../components/ImportDrawer';
import { ConfirmationModal } from '../modal/ConfirmationModal';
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

// Admin data type
interface AdminData {
  id: string;
  name: string;
  adminNumber: string;
  icNumber: string;
  phone: string;
  email: string;
  role: string;
  department: string;
  status: string;
  joinDate: string;
  lastLogin: string;
  permissions: string[];
  statusDate: string;
  tags?: string[];
}

export default function AdminPage() {
  // Navigation hook
  const navigate = useNavigate();

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [itemsPerPage, setItemsPerPage] = useState('10');

  // Drawer state management
  const [isAddAdminDrawerOpen, setIsAddAdminDrawerOpen] = useState(false);
  const [isImportDrawerOpen, setIsImportDrawerOpen] = useState(false);

  // Delete confirmation modal state
  const [deleteConfirmationState, setDeleteConfirmationState] = useState<{
    isOpen: boolean;
    adminToDelete?: AdminData;
  }>({
    isOpen: false
  });

  // IC masking state - track which ICs are visible
  const [visibleICs, setVisibleICs] = useState<Set<string>>(new Set());

  // Contact masking state - track which contact info is visible
  const [visibleContacts, setVisibleContacts] = useState<Set<string>>(new Set());

  // Sample admin data
  const administrators: AdminData[] = [
    {
      id: 'admin-1',
      name: 'John Smith',
      adminNumber: 'ADM001',
      icNumber: '801123-10-5678',
      phone: '+60 12-345 6789',
      email: 'john.smith@cloudcity.com',
      role: 'Senior Property Manager',
      department: 'Property Management',
      status: 'Active',
      joinDate: '2023-01-15',
      lastLogin: '2024-06-10 09:30 AM',
      permissions: ['Full Access', 'User Management', 'Financial Reports'],
      statusDate: '2023-01-15',
      tags: ['Team Lead', 'VIP Access']
    },
    {
      id: 'admin-2',
      name: 'Sarah Lee',
      adminNumber: 'ADM002',
      icNumber: '850215-08-1234',
      phone: '+60 12-234 5678',
      email: 'sarah.lee@cloudcity.com',
      role: 'Assistant Manager',
      department: 'Operations',
      status: 'Active',
      joinDate: '2023-03-20',
      lastLogin: '2024-06-10 08:15 AM',
      permissions: ['Facility Management', 'Visitor Access', 'Maintenance'],
      statusDate: '2023-03-20',
      tags: ['Operations Lead', 'Emergency Contact']
    },
    {
      id: 'admin-3',
      name: 'Michael Chen',
      adminNumber: 'ADM003',
      icNumber: '880320-14-9876',
      phone: '+60 12-345 7890',
      email: 'michael.chen@cloudcity.com',
      role: 'System Administrator',
      department: 'IT Support',
      status: 'Active',
      joinDate: '2023-05-10',
      lastLogin: '2024-06-09 05:45 PM',
      permissions: ['System Settings', 'Technical Support'],
      statusDate: '2023-05-10',
      tags: ['Tech Expert', 'On-Call Support']
    },
    {
      id: 'admin-4',
      name: 'Emily Wong',
      adminNumber: 'ADM004',
      icNumber: '900415-06-5432',
      phone: '+60 12-456 7890',
      email: 'emily.wong@cloudcity.com',
      role: 'Finance Administrator',
      department: 'Finance',
      status: 'Inactive',
      joinDate: '2023-02-28',
      lastLogin: '2024-06-05 02:20 PM',
      permissions: ['Financial Reports', 'Billing Management'],
      statusDate: '2024-01-15',
      tags: ['Finance Lead', 'Audit Specialist']
    },
    {
      id: 'admin-5',
      name: 'David Lim',
      adminNumber: 'ADM005',
      icNumber: '751201-11-7890',
      phone: '+60 12-567 8901',
      email: 'david.lim@cloudcity.com',
      role: 'Security Administrator',
      department: 'Security',
      status: 'Active',
      joinDate: '2022-12-01',
      lastLogin: '2024-06-08 11:45 AM',
      permissions: ['Access Control', 'Security Monitoring'],
      statusDate: '2022-12-01',
      tags: ['Security Lead', '24/7 Access']
    }
  ];

  // Filter options
  const filterOptions = {
    categoryOptions: [
      { value: 'all', label: 'All Categories' },
      { value: 'management', label: 'Management' },
      { value: 'operations', label: 'Operations' },
      { value: 'support', label: 'Support' },
    ],
    departmentOptions: [
      { value: 'all', label: 'All Departments' },
      { value: 'property-management', label: 'Property Management' },
      { value: 'operations', label: 'Operations' },
      { value: 'it-support', label: 'IT Support' },
      { value: 'finance', label: 'Finance' },
      { value: 'security', label: 'Security' },
    ],
    roleOptions: [
      { value: 'all', label: 'All Roles' },
      { value: 'senior-manager', label: 'Senior Manager' },
      { value: 'manager', label: 'Manager' },
      { value: 'administrator', label: 'Administrator' },
    ]
  };

  // Computed values
  const filteredCount = administrators.length;
  const totalCount = administrators.length;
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

  const handleAdminRoleConfig = () => {
    navigate('/role/admin-roles');
  };

  const handleAddAdmin = (adminType: string) => {
    console.log('Add admin:', adminType);
    setIsAddAdminDrawerOpen(true);
  };

  const handleBulkImport = () => {
    console.log('Bulk import administrators');
    setIsImportDrawerOpen(true);
  };

  const handleViewAdmin = (adminData: any) => {
    console.log('View admin:', adminData);
    // TODO: Implement admin details view
  };

  const handleEditAdmin = (adminData: AdminData) => {
    console.log('Edit admin:', adminData);
    // TODO: Implement edit admin functionality
  };

  const handleDeleteAdmin = (adminData: AdminData) => {
    setDeleteConfirmationState({
      isOpen: true,
      adminToDelete: adminData
    });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmationState.adminToDelete) {
      const adminName = deleteConfirmationState.adminToDelete.name;
      console.log('Deleting admin:', adminName);

      // TODO: Implement actual admin deletion logic here
      // Example: await deleteAdminAPI(deleteConfirmationState.adminToDelete.id)

      // Show success toast
      toast.success("Administrator deleted!", {
        description: `"${adminName}" has been removed from the system.`,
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
  const toggleICVisibility = (adminId: string) => {
    setVisibleICs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(adminId)) {
        newSet.delete(adminId);
      } else {
        newSet.add(adminId);
      }
      return newSet;
    });
  };

  const maskIC = (icNumber: string) => {
    // Mask middle digits: 850123-10-5678 -> 850***-**-5678
    return icNumber.replace(/(\d{3})\d{3}-\d{2}-(\d{4})/, '$1***-**-$2');
  };

  // Contact masking helper functions
  const toggleContactVisibility = (adminId: string) => {
    setVisibleContacts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(adminId)) {
        newSet.delete(adminId);
      } else {
        newSet.add(adminId);
      }
      return newSet;
    });
  };

  const maskEmail = (email: string) => {
    // Mask email: john.smith@cloudcity.com -> jo***@******.com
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
  const adminColumns: TableListingsColumn<AdminData>[] = [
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
        // Custom styling for each role
        const getRoleStyling = (role: string) => {
          switch (role) {
            case 'Senior Property Manager':
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-blue-100 text-blue-800 border-blue-200";
            case 'Assistant Manager':
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-green-100 text-green-800 border-green-200";
            case 'System Administrator':
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-purple-100 text-purple-800 border-purple-200";
            case 'Finance Administrator':
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-orange-100 text-orange-800 border-orange-200";
            case 'Security Administrator':
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-red-100 text-red-800 border-red-200";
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
        { value: 'Senior Property Manager', label: 'Senior Property Manager' },
        { value: 'Assistant Manager', label: 'Assistant Manager' },
        { value: 'System Administrator', label: 'System Administrator' },
        { value: 'Finance Administrator', label: 'Finance Administrator' },
        { value: 'Security Administrator', label: 'Security Administrator' },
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
        // Custom styling for each status
        const getStatusStyling = (status: string) => {
          switch (status) {
            case 'Active':
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-green-100 text-green-800 border-green-200";
            case 'Inactive':
              return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border bg-gray-100 text-gray-800 border-gray-200";
            case 'Suspended':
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
        { value: 'Inactive', label: 'Inactive' },
        { value: 'Suspended', label: 'Suspended' },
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Administrator Management</h1>
          <p className="text-muted-foreground">Manage building administrators and their access permissions</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="text-gray-600 hover:text-gray-800 hover:bg-gray-100 border-gray-300"
            onClick={handleAdminRoleConfig}
          >
            <Settings className="h-4 w-4 mr-2" />
            Admin Roles
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleAddAdmin('Administrator')}>
                Add Administrator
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
        searchPlaceholder="Search by name, IC, department, or role"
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
            placeholder: "Join Date",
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
        itemName="administrators"
        advancedFilters={{
          itemsPerPage: {
            value: itemsPerPage,
            onChange: (value) => setItemsPerPage(value),
          },
          propertyFilter: {
            value: activeFilters.department || "all",
            onChange: (value) => updateFilter("department", value),
            options: filterOptions.departmentOptions,
          },
          customFilters: [
            {
              value: activeFilters.role || "all",
              onChange: (value) => updateFilter("role", value),
              options: filterOptions.roleOptions,
              placeholder: "Role",
            },
          ],
        }}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        className="mb-4"
      />

      <TableListings
        data={administrators}
        columns={adminColumns}
        actions={{
          view: (row) => handleViewAdmin(row),
          edit: handleEditAdmin,
          delete: handleDeleteAdmin,
        }}
        enableColumnFilters={true}
      />

      {/* Drawers */}
      <AddUserDrawer
        isOpen={isAddAdminDrawerOpen}
        onClose={() => setIsAddAdminDrawerOpen(false)}
        onSave={(adminData) => {
          console.log('Save admin:', adminData);
          setIsAddAdminDrawerOpen(false);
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
        title="Delete Administrator"
        description={
          deleteConfirmationState.adminToDelete ? (
            <>
              Are you sure you want to delete{' '}
              <span className="font-semibold">"{deleteConfirmationState.adminToDelete.name}"</span>?
              <br /><br />
              This action cannot be undone. All data associated with this administrator will be permanently removed from the system.
            </>
          ) : (
            'Are you sure you want to delete this administrator?'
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