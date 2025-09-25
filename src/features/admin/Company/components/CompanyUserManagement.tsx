import { AlertTriangle, Download, FileSpreadsheet, FileText, FileX, Grid3X3, List, LogIn, Plus, RotateCcw, Search } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '../../../../components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '../../../../components/ui/dialog';
import {
    DropdownMenuItem
} from '../../../../components/ui/dropdown-menu';
import { SearchAndFilter } from '../../../../components/ui/search_and_filter';
import type { SortConfig, TableListingsColumn } from '../../../../components/ui/table-listings';
import { TableListings } from '../../../../components/ui/table-listings';
import type { CompanyUserData } from '../dummydata/companyUserData';
import { mockCompanyUserData } from '../dummydata/companyUserData';

interface CompanyUserManagementProps {
    onUserSelect?: (userId: string) => void;
    onLoginAsUser?: (user: CompanyUserData) => void;
    companyId?: string;
    companyName?: string;
}

export function CompanyUserManagement({ onUserSelect, onLoginAsUser, companyId, companyName }: CompanyUserManagementProps = {}) {
    const navigate = useNavigate();
    const [filteredData, setFilteredData] = React.useState<CompanyUserData[]>(
        companyId ? mockCompanyUserData.filter(user => user.companyId === companyId) : mockCompanyUserData
    );
    const [currentPage, setCurrentPage] = React.useState(1);
    const [itemsPerPage, setItemsPerPage] = React.useState(20);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [activeFilters, setActiveFilters] = React.useState<Record<string, string>>({});
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [userToDelete, setUserToDelete] = React.useState<CompanyUserData | null>(null);
    const [isBulkDeleteDialogOpen, setIsBulkDeleteDialogOpen] = React.useState(false);
    const [usersToBulkDelete, setUsersToBulkDelete] = React.useState<CompanyUserData[]>([]);
    const [isExportDialogOpen, setIsExportDialogOpen] = React.useState(false);
    const [usersToExport, setUsersToExport] = React.useState<CompanyUserData[]>([]);
    const [isLoginDialogOpen, setIsLoginDialogOpen] = React.useState(false);
    const [userToLoginAs, setUserToLoginAs] = React.useState<CompanyUserData | null>(null);
    const [viewMode, setViewMode] = React.useState<'list' | 'grid'>('list');
    const [sortOrder, setSortOrder] = React.useState<null | 'asc' | 'desc'>(null);

    // Options arrays
    const roleOptions = [
        { value: "all", label: "All Roles" },
        { value: 'CEO', label: 'CEO' },
        { value: 'CTO', label: 'CTO' },
        { value: 'HR Manager', label: 'HR Manager' },
        { value: 'Finance Director', label: 'Finance Director' },
        { value: 'Operations Manager', label: 'Operations Manager' },
        { value: 'Store Manager', label: 'Store Manager' },
        { value: 'Senior Analyst', label: 'Senior Analyst' },
        { value: 'Quality Control Supervisor', label: 'Quality Control Supervisor' },
        { value: 'Assistant Manager', label: 'Assistant Manager' },
        { value: 'Chief Medical Officer', label: 'Chief Medical Officer' },
        { value: 'Nurse Supervisor', label: 'Nurse Supervisor' },
        { value: 'Academic Director', label: 'Academic Director' },
        { value: 'Logistics Coordinator', label: 'Logistics Coordinator' },
        { value: 'Warehouse Supervisor', label: 'Warehouse Supervisor' },
        { value: 'Energy Engineer', label: 'Energy Engineer' }
    ];

    const statusOptions = [
        { value: "all", label: "All Status" },
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' }
    ];

    const departmentOptions = [
        { value: "all", label: "All Departments" },
        { value: 'Executive', label: 'Executive' },
        { value: 'Technology', label: 'Technology' },
        { value: 'Human Resources', label: 'Human Resources' },
        { value: 'Finance', label: 'Finance' },
        { value: 'Analytics', label: 'Analytics' },
        { value: 'Operations', label: 'Operations' },
        { value: 'Quality Assurance', label: 'Quality Assurance' },
        { value: 'Retail Operations', label: 'Retail Operations' },
        { value: 'Customer Service', label: 'Customer Service' },
        { value: 'Medical', label: 'Medical' },
        { value: 'Nursing', label: 'Nursing' },
        { value: 'Academic Affairs', label: 'Academic Affairs' },
        { value: 'Supply Chain', label: 'Supply Chain' },
        { value: 'Warehouse Operations', label: 'Warehouse Operations' },
        { value: 'Engineering', label: 'Engineering' }
    ];

    // Data table object
    const dataTable = {
        itemsPerPage,
        handleItemsPerPageChange: (value: number) => setItemsPerPage(value),
    };

    // Helper functions
    const updateSearch = (value: string) => {
        setSearchTerm(value);
    };

    const updateFilter = (key: string, value: string) => {
        const actualValue = value === 'all' ? '' : value;
        setActiveFilters(prev => {
            const newFilters = { ...prev };
            if (actualValue === '') {
                delete newFilters[key];
            } else {
                newFilters[key] = actualValue;
            }
            return newFilters;
        });
    };

    const clearFilters = () => {
        setSearchTerm('');
        setActiveFilters({});
        setSortOrder(null);
        const baseData = companyId ? mockCompanyUserData.filter(user => user.companyId === companyId) : mockCompanyUserData;
        setFilteredData(baseData);
        setCurrentPage(1);
    };

    // Counts
    const filteredCount = filteredData.length;
    const totalCount = companyId ? mockCompanyUserData.filter(user => user.companyId === companyId).length : mockCompanyUserData.length;

    // Check if filters are active
    const hasActiveFilters = React.useMemo(() => {
        const hasSearchTerm = searchTerm.trim() !== '';
        const hasFilters = Object.entries(activeFilters).some(([, value]) => value && value.trim() !== '' && value !== 'all');
        const hasSorting = sortOrder !== null;

        return hasSearchTerm || hasFilters || hasSorting;
    }, [searchTerm, activeFilters, sortOrder]);

    const columns: TableListingsColumn<CompanyUserData>[] = [
        {
            key: 'no',
            title: 'No.',
            width: '80px',
            sortable: true,
            render: (_, row) => {
                const index = filteredData.findIndex(item => item.id === row.id);
                return (
                    <span className="font-medium text-gray-900">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                    </span>
                );
            }
        },
        {
            key: 'role',
            title: 'Role',
            width: '180px',
            sortable: true,
            filterType: 'select',
            filterPlaceholder: 'All Roles',
            filterOptions: roleOptions.slice(1), // Remove "All Roles" option for column filter
            render: (value) => {
                const getRoleColor = (role: string) => {
                    switch (role) {
                        case 'CEO':
                        case 'CTO':
                            return 'bg-purple-100 text-purple-800 border-purple-200';
                        case 'Finance Director':
                        case 'Chief Medical Officer':
                            return 'bg-blue-100 text-blue-800 border-blue-200';
                        case 'HR Manager':
                        case 'Operations Manager':
                            return 'bg-green-100 text-green-800 border-green-200';
                        case 'Store Manager':
                        case 'Assistant Manager':
                            return 'bg-orange-100 text-orange-800 border-orange-200';
                        case 'Senior Analyst':
                        case 'Energy Engineer':
                            return 'bg-cyan-100 text-cyan-800 border-cyan-200';
                        case 'Quality Control Supervisor':
                        case 'Warehouse Supervisor':
                        case 'Nurse Supervisor':
                            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
                        case 'Academic Director':
                            return 'bg-indigo-100 text-indigo-800 border-indigo-200';
                        case 'Logistics Coordinator':
                            return 'bg-pink-100 text-pink-800 border-pink-200';
                        default:
                            return 'bg-gray-100 text-gray-800 border-gray-200';
                    }
                };

                return (
                    <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getRoleColor(value)}`}>
                        {value}
                    </span>
                );
            }
        },
        {
            key: 'fullName',
            title: 'Full Name',
            width: '200px',
            sortable: true,
            filterType: 'text',
            filterPlaceholder: 'Filter by name...',
            render: (value) => (
                <div className="text-sm font-semibold leading-tight text-gray-900">
                    {value}
                </div>
            )
        },
        {
            key: 'email',
            title: 'Email',
            width: '250px',
            sortable: true,
            filterType: 'text',
            filterPlaceholder: 'Filter by email...',
            render: (value) => (
                <span className="text-sm text-gray-700">{value}</span>
            )
        }
    ];

    // Apply both filtering and sorting
    React.useEffect(() => {
        let filtered = companyId ?
            mockCompanyUserData.filter(user => user.companyId === companyId) :
            mockCompanyUserData;

        // Apply search term
        if (searchTerm && searchTerm.trim() !== '') {
            filtered = filtered.filter(user =>
                user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (user.department && user.department.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }

        // Apply filters
        if (activeFilters.role && activeFilters.role.trim() !== '') {
            filtered = filtered.filter(user => user.role === activeFilters.role);
        }

        if (activeFilters.status && activeFilters.status.trim() !== '') {
            filtered = filtered.filter(user => user.status === activeFilters.status);
        }

        if (activeFilters.department && activeFilters.department.trim() !== '') {
            filtered = filtered.filter(user => user.department === activeFilters.department);
        }

        // Apply column-specific filters
        if (activeFilters.fullName && activeFilters.fullName.trim() !== '') {
            filtered = filtered.filter(user =>
                user.fullName.toLowerCase().includes(activeFilters.fullName.toLowerCase())
            );
        }

        if (activeFilters.email && activeFilters.email.trim() !== '') {
            filtered = filtered.filter(user =>
                user.email.toLowerCase().includes(activeFilters.email.toLowerCase())
            );
        }

        // Apply sorting
        if (sortOrder) {
            filtered = [...filtered].sort((a, b) => {
                const comparison = a.fullName.localeCompare(b.fullName);
                return sortOrder === 'asc' ? comparison : -comparison;
            });
        }

        setFilteredData(filtered);
        setCurrentPage(1);
    }, [searchTerm, activeFilters, sortOrder, companyId]);

    const handleSort = (newSortConfig: SortConfig[]) => {
        console.log('Sort config changed:', newSortConfig);
    };

    const handleRowSelect = (selectedRows: CompanyUserData[]) => {
        console.log('Selected users:', selectedRows);
    };

    const selectionActions = {
        onExport: (selectedRows: CompanyUserData[]) => {
            setUsersToExport(selectedRows);
            setIsExportDialogOpen(true);
        },
        onPrint: (selectedRows: CompanyUserData[]) => {
            console.log('Printing users:', selectedRows.map(row => row.fullName));
        },
        onDelete: (selectedRows: CompanyUserData[]) => {
            setUsersToBulkDelete(selectedRows);
            setIsBulkDeleteDialogOpen(true);
        }
    };

    const handleEditUser = (user: CompanyUserData) => {
        console.log('Edit user:', user.fullName);
        toast.success(`Opening edit form for "${user.fullName}"`);
    };

    const handleDeleteUser = (user: CompanyUserData) => {
        setUserToDelete(user);
        setIsDeleteDialogOpen(true);
    };

    // const handleOwnerList = (user: CompanyUserData) => {
    //     console.log('View owner list for user:', user.fullName);
    //     toast.info(`Viewing owner list for "${user.fullName}"`);
    // };

    const handleLoginAsUser = (user: CompanyUserData) => {
        if (onLoginAsUser) {
            // Use the passed login handler from parent component
            onLoginAsUser(user);
        } else {
            // Default behavior: show confirmation dialog
            setUserToLoginAs(user);
            setIsLoginDialogOpen(true);
        }
    };

    const confirmLoginAsUser = () => {
        if (userToLoginAs) {
            console.log('Login as user:', userToLoginAs.fullName, userToLoginAs.email);
            toast.success(`Logging in as "${userToLoginAs.fullName}" (${userToLoginAs.email})`);
            setIsLoginDialogOpen(false);
            setUserToLoginAs(null);
        }
    };

    const confirmDeleteUser = () => {
        if (userToDelete) {
            console.log('Deleting user:', userToDelete.fullName);
            toast.success(`User "${userToDelete.fullName}" has been successfully deleted`);
            setIsDeleteDialogOpen(false);
            setUserToDelete(null);
        }
    };

    const confirmBulkDeleteUsers = () => {
        if (usersToBulkDelete.length > 0) {
            console.log('Bulk deleting users:', usersToBulkDelete.map(user => user.fullName));
            const count = usersToBulkDelete.length;

            if (count === 1) {
                toast.success(`User "${usersToBulkDelete[0].fullName}" has been successfully deleted`);
            } else {
                toast.success(`${count} users have been successfully deleted`);
            }

            setIsBulkDeleteDialogOpen(false);
            setUsersToBulkDelete([]);
        }
    };

    // const handleDuplicateUser = (user: CompanyUserData) => {
    //     console.log('Duplicating user:', user.fullName);
    //     toast.success(`User "${user.fullName}" has been successfully duplicated`);
    // };

    // Export functions for different formats
    const exportToCSV = (data: CompanyUserData[]) => {
        const headers = ['No.', 'Role', 'Full Name', 'Email', 'Company', 'Department', 'Status'];
        const csvContent = [
            headers.join(','),
            ...data.map(user => [
                user.no,
                user.role,
                `"${user.fullName}"`,
                user.email,
                `"${user.companyName || ''}"`,
                user.department || '',
                user.status || ''
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `company_users_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToExcel = (data: CompanyUserData[]) => {
        const headers = ['No.', 'Role', 'Full Name', 'Email', 'Company', 'Department', 'Status'];
        const tsvContent = [
            headers.join('\t'),
            ...data.map(user => [
                user.no,
                user.role,
                user.fullName,
                user.email,
                user.companyName || '',
                user.department || '',
                user.status || ''
            ].join('\t'))
        ].join('\n');

        const blob = new Blob([tsvContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `company_users_export_${new Date().toISOString().split('T')[0]}.xls`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToPDF = (data: CompanyUserData[]) => {
        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Company Users Export</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; font-size: 10px; }
                    h1 { color: #2B7FFF; margin-bottom: 20px; }
                    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 9px; }
                    th, td { border: 1px solid #ddd; padding: 6px; text-left; }
                    th { background-color: #f8fafc; font-weight: bold; }
                    tr:nth-child(even) { background-color: #f9f9f9; }
                    .status-active { color: #10b981; font-weight: bold; }
                    .status-inactive { color: #ef4444; font-weight: bold; }
                </style>
            </head>
            <body>
                <h1>Company Users Export</h1>
                ${companyName ? `<h2>Company: ${companyName}</h2>` : ''}
                <p>Export Date: ${new Date().toLocaleDateString('en-MY', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                <p>Total Users: ${data.length}</p>
                <table>
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Role</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Company</th>
                            <th>Department</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map(user => `
                            <tr>
                                <td>${user.no}</td>
                                <td>${user.role}</td>
                                <td>${user.fullName}</td>
                                <td>${user.email}</td>
                                <td>${user.companyName || ''}</td>
                                <td>${user.department || ''}</td>
                                <td class="status-${(user.status || '').toLowerCase()}">${user.status || ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </body>
            </html>
        `;

        const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `company_users_export_${new Date().toISOString().split('T')[0]}.html`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExport = (format: string) => {
        if (usersToExport.length === 0) return;

        const count = usersToExport.length;

        switch (format) {
            case 'csv':
                exportToCSV(usersToExport);
                toast.success(`Successfully exported ${count} user${count !== 1 ? 's' : ''} to CSV format`);
                break;
            case 'excel':
                exportToExcel(usersToExport);
                toast.success(`Successfully exported ${count} user${count !== 1 ? 's' : ''} to Excel format`);
                break;
            case 'pdf':
                exportToPDF(usersToExport);
                toast.success(`Successfully exported ${count} user${count !== 1 ? 's' : ''} to PDF format`);
                break;
            default:
                toast.error('Invalid export format selected');
                return;
        }

        setIsExportDialogOpen(false);
        setUsersToExport([]);
    };

    const actions = {
        view: (row: CompanyUserData) => {
            console.log('View user:', row.fullName);
            onUserSelect?.(row.id);
        },
        edit: (row: CompanyUserData) => {
            handleEditUser(row);
        },
        delete: (row: CompanyUserData) => {
            handleDeleteUser(row);
        },
        more: (row: CompanyUserData) => {
            return (
                <>
                    <DropdownMenuItem onClick={() => handleLoginAsUser(row)}>
                        <LogIn className="w-4 h-4 mr-2" />
                        Login as user
                    </DropdownMenuItem>
                </>
            );
        }
    };

    // Empty results component
    const renderEmptyResults = () => {
        return (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center bg-white">
                <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gray-100 rounded-full">
                    {hasActiveFilters ? (
                        <Search className="w-8 h-8 text-gray-400" />
                    ) : (
                        <FileX className="w-8 h-8 text-gray-400" />
                    )}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {hasActiveFilters ? 'No users found' : 'No users available'}
                </h3>
                <p className="max-w-md mb-6 text-gray-600">
                    {hasActiveFilters
                        ? 'No users match your current search criteria. Try adjusting your filters or search terms.'
                        : companyName
                            ? `There are currently no users in ${companyName}. Add users to get started.`
                            : 'There are currently no users in the system. Create your first user to get started.'
                    }
                </p>
                {hasActiveFilters ? (
                    <Button
                        onClick={clearFilters}
                        variant="outline"
                        className="flex items-center gap-2"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Clear all filters
                    </Button>
                ) : (
                    <Button
                        onClick={() => toast.info('Add user functionality would be implemented here')}
                        className="flex items-center gap-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90"
                    >
                        <Plus className="w-4 h-4" />
                        Add new user
                    </Button>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate(-1)}
                            className="p-0 text-blue-600 hover:text-blue-700 hover:bg-transparent"
                        >
                            ← Back to Companies
                        </Button>
                    </div>
                    <h1 className="text-2xl font-semibold text-[#2B7FFF]">
                        Company User Management
                    </h1>
                    <p className="text-muted-foreground">Manage company user accounts and permissions</p>
                </div>
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                    {/* View Toggle */}
                    <div className="flex items-center overflow-hidden border border-gray-300 rounded-lg w-fit">
                        <Button
                            variant={viewMode === "list" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("list")}
                            className={`h-8 px-3 border-0 rounded-none ${viewMode === "list" ? "bg-[#2B7FFF] text-white" : ""}`}
                        >
                            <List className="w-4 h-4" />
                        </Button>
                        <Button
                            variant={viewMode === "grid" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("grid")}
                            className={`h-8 px-3 border-0 rounded-none ${viewMode === "grid" ? "bg-[#2B7FFF] text-white" : ""}`}
                        >
                            <Grid3X3 className="w-4 h-4" />
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            size="sm"
                            className="w-fit bg-[#2B7FFF] hover:bg-[#2B7FFF]/90 text-white"
                            onClick={() => toast.info('Add user functionality would be implemented here')}
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add User
                        </Button>
                    </div>
                </div>
            </div>

            {/* Filters Section */}
            <SearchAndFilter
                searchTerm={searchTerm}
                onSearchChange={updateSearch}
                searchPlaceholder="Search by name, email, role, or department"
                quickFilters={[
                    {
                        value: activeFilters.role || "all",
                        options: roleOptions,
                        onChange: (value) => updateFilter("role", value),
                        placeholder: "Role",
                    },
                    {
                        value: activeFilters.department || "all",
                        options: departmentOptions,
                        onChange: (value) => updateFilter("department", value),
                        placeholder: "Department",
                    },
                ]}
                filteredCount={filteredCount}
                totalCount={totalCount}
                itemName="users"
                advancedFilters={{
                    itemsPerPage: {
                        value: dataTable.itemsPerPage.toString(),
                        onChange: (value) =>
                            dataTable.handleItemsPerPageChange(parseInt(value)),
                    },
                    customFilters: [
                        {
                            value: activeFilters.status || "all",
                            onChange: (value) => updateFilter("status", value),
                            options: statusOptions,
                            placeholder: "Select status",
                        },
                    ],
                }}
                onClearFilters={clearFilters}
                hasActiveFilters={hasActiveFilters}
                className="mb-4"
            />

            {/* Data Table */}
            {filteredData.length === 0 ? (
                renderEmptyResults()
            ) : (
                <TableListings
                    data={filteredData}
                    columns={columns}
                    onRowSelect={handleRowSelect}
                    onSort={handleSort}
                    pagination={{
                        currentPage,
                        totalPages: Math.ceil(filteredData.length / itemsPerPage),
                        totalItems: filteredData.length,
                        itemsPerPage,
                        onPageChange: setCurrentPage,
                        onItemsPerPageChange: setItemsPerPage
                    }}
                    actions={actions}
                    selectionActions={selectionActions}
                    enableColumnFilters={true}
                />
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-lg">
                    <div className="flex flex-col items-center p-6 text-center">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 border-2 border-orange-500 rounded-full bg-orange-50">
                            <AlertTriangle className="w-8 h-8 text-orange-500" />
                        </div>

                        <DialogTitle className="mb-3 text-xl font-bold text-gray-900">
                            Confirmation
                        </DialogTitle>

                        <div className="max-w-sm mb-6 leading-relaxed text-gray-600 text-md">
                            This action would remove <span className="font-semibold">{userToDelete?.fullName}</span> from the company. Would you like to proceed?
                        </div>

                        <div className="flex justify-center w-full gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsDeleteDialogOpen(false);
                                    setUserToDelete(null);
                                }}
                                className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmDeleteUser}
                                className="px-6 py-2 text-white bg-red-600 border-red-600 hover:bg-red-700 hover:border-red-700"
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Bulk Delete Confirmation Dialog */}
            <Dialog open={isBulkDeleteDialogOpen} onOpenChange={setIsBulkDeleteDialogOpen}>
                <DialogContent className="sm:max-w-[500px] bg-white border border-gray-200 shadow-lg">
                    <div className="flex flex-col items-center p-6 text-center">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 border-2 border-orange-500 rounded-full bg-orange-50">
                            <AlertTriangle className="w-8 h-8 text-orange-500" />
                        </div>

                        <DialogTitle className="mb-3 text-xl font-bold text-gray-900">
                            Confirmation
                        </DialogTitle>

                        <div className="max-w-sm mb-4 leading-relaxed text-gray-600 text-md">
                            This action would remove <span className="font-semibold">{usersToBulkDelete.length}</span> selected user{usersToBulkDelete.length !== 1 ? 's' : ''} from the company. Would you like to proceed?
                        </div>

                        {usersToBulkDelete.length > 0 && (
                            <div className="w-full mb-6 overflow-y-auto max-h-32">
                                <div className="p-3 text-left border rounded-lg bg-gray-50">
                                    <p className="mb-2 text-sm font-medium text-gray-700">Users to be deleted:</p>
                                    <ul className="space-y-1 text-sm text-gray-600">
                                        {usersToBulkDelete.slice(0, 5).map((user) => (
                                            <li key={user.id} className="flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                                                <span className="truncate">{user.fullName} ({user.role})</span>
                                            </li>
                                        ))}
                                        {usersToBulkDelete.length > 5 && (
                                            <li className="flex items-center gap-2 italic text-gray-500">
                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                                                <span>...and {usersToBulkDelete.length - 5} more users</span>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-center w-full gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsBulkDeleteDialogOpen(false);
                                    setUsersToBulkDelete([]);
                                }}
                                className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmBulkDeleteUsers}
                                className="px-6 py-2 text-white bg-red-600 border-red-600 hover:bg-red-700 hover:border-red-700"
                            >
                                Delete {usersToBulkDelete.length} User{usersToBulkDelete.length !== 1 ? 's' : ''}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Export Format Selection Dialog */}
            <Dialog open={isExportDialogOpen} onOpenChange={setIsExportDialogOpen}>
                <DialogContent className="sm:max-w-[500px] bg-white border border-gray-200 shadow-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-[#2B7FFF]">
                            <Download className="w-5 h-5" />
                            Export Users
                        </DialogTitle>
                    </DialogHeader>

                    <div className="py-4">
                        <p className="mb-6 text-gray-600">
                            Choose a file format to export <span className="font-semibold">{usersToExport.length}</span> selected user{usersToExport.length !== 1 ? 's' : ''}:
                        </p>

                        <div className="grid grid-cols-1 gap-3">
                            <button
                                onClick={() => handleExport('csv')}
                                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#2B7FFF] hover:bg-blue-50 transition-all duration-200 text-left group"
                            >
                                <div className="flex items-center justify-center w-10 h-10 transition-colors bg-green-100 rounded-lg group-hover:bg-green-200">
                                    <FileSpreadsheet className="w-5 h-5 text-green-600" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900">CSV File</h4>
                                    <p className="text-sm text-gray-500">Comma-separated values, compatible with Excel and Google Sheets</p>
                                </div>
                            </button>

                            <button
                                onClick={() => handleExport('excel')}
                                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#2B7FFF] hover:bg-blue-50 transition-all duration-200 text-left group"
                            >
                                <div className="flex items-center justify-center w-10 h-10 transition-colors bg-blue-100 rounded-lg group-hover:bg-blue-200">
                                    <FileSpreadsheet className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900">Excel File</h4>
                                    <p className="text-sm text-gray-500">Tab-separated format for Microsoft Excel</p>
                                </div>
                            </button>

                            <button
                                onClick={() => handleExport('pdf')}
                                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#2B7FFF] hover:bg-blue-50 transition-all duration-200 text-left group"
                            >
                                <div className="flex items-center justify-center w-10 h-10 transition-colors bg-red-100 rounded-lg group-hover:bg-red-200">
                                    <FileText className="w-5 h-5 text-red-600" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900">PDF Document</h4>
                                    <p className="text-sm text-gray-500">Formatted document for printing and sharing</p>
                                </div>
                            </button>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => {
                                setIsExportDialogOpen(false);
                                setUsersToExport([]);
                            }}
                            className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
                        >
                            Cancel
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Login as User Confirmation Dialog */}
            <Dialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen}>
                <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-lg">
                    <div className="flex flex-col items-center p-6 text-center">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 border-2 border-blue-500 rounded-full bg-blue-50">
                            <LogIn className="w-8 h-8 text-blue-500" />
                        </div>

                        <DialogTitle className="mb-3 text-xl font-bold text-gray-900">
                            Login as User
                        </DialogTitle>

                        <div className="max-w-sm mb-6 leading-relaxed text-gray-600 text-md">
                            You are about to login as:
                        </div>

                        {userToLoginAs && (
                            <div className="w-full p-4 mb-6 border border-blue-200 rounded-lg bg-blue-50">
                                <div className="text-left">
                                    <p className="font-semibold text-blue-900">{userToLoginAs.fullName}</p>
                                    <p className="text-blue-700">{userToLoginAs.email}</p>
                                    <p className="text-sm text-blue-600">{userToLoginAs.role}</p>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-center w-full gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsLoginDialogOpen(false);
                                    setUserToLoginAs(null);
                                }}
                                className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmLoginAsUser}
                                className="px-6 py-2 text-white bg-blue-600 border-blue-600 hover:bg-blue-700 hover:border-blue-700"
                            >
                                Login as User
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
