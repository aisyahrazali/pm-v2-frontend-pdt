import { type ColumnDef } from '@tanstack/react-table';
import {
    AlertCircle,
    Edit,
    FileText,
    MoreHorizontal,
    Plus,
    RefreshCw,
    Search,
    Trash2,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ColumnVisibilityDropdown from '../../../../components/custom/dataTable/ColumnVisibilityDropdown';
import { createSelectionColumn, DataTable } from '../../../../components/custom/dataTable/DataTable';
import { SkeletonTable, SkeletonTablePresets } from '../../../../components/custom/dataTable/SkeletonTable';
import { usePagination } from '../../../../components/custom/dataTable/usePagination';
import { useModal } from '../../../../components/custom/modal/useModal';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '../../../../components/ui/alert-dialog';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent } from '../../../../components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { Input } from '../../../../components/ui/input';
import { getAdmins } from '../services/AdminAndUser.service';
import { type Admin } from '../types/AdminAndUser.types';

export default function AdminAndUserListPage() {
    const { setIsModalOpen } = useModal();
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [adminToDelete, setAdminToDelete] = useState<number | null>(null);

    // Column visibility state for admin columns
    const [columnVisibility, setColumnVisibility] = useState({
        username: true,
        email: true,
        role: true,
        is_active: true,
    });

    // Use the pagination hook for API-driven pagination
    const {
        data: admins,
        isLoading,
        error,
        pagination,
        searchTerm,
        setSearchTerm,
        setPageSize,
        setFilters,
        refresh,
        goToFirstPage,
        goToLastPage,
        goToNextPage,
        goToPreviousPage,
    } = usePagination<Admin>({
        apiCall: getAdmins,
        initialPageSize: 10,
        initialPage: 1,
        enableAutoLoad: true,
        debounceMs: 300,
    });

    // No need for date range filters for admin users - remove unused filters
    useEffect(() => {
        // For admin users, we don't need date range filters
        // This can be removed or used for other admin-specific filters
        setFilters({});
    }, [setFilters]);

    // Enhanced pagination configuration
    const pageSizeOptions = [5, 10, 15, 20, 25, 50, 100];

    // Performance optimization: limit very large page sizes if dataset is huge
    const optimizedPageSizeOptions = pagination.total > 1000
        ? pageSizeOptions.filter(size => size <= 50)
        : pageSizeOptions;

    // Column definitions with admin user data structure
    const allColumns: ColumnDef<Admin, any>[] = [
        // Selection column for bulk operations
        createSelectionColumn<Admin>(),

        // Username column
        {
            accessorKey: 'username',
            header: 'Username',
            cell: ({ row }) => (
                <span
                    className="text-blue-600 cursor-pointer hover:underline"
                    onClick={() => navigateToShowPage(row.original.id)}
                >
                    {row.getValue('username')}
                </span>
            ),
            enableSorting: true,
        },

        // Email column
        {
            accessorKey: 'email',
            header: 'Email',
            cell: ({ row }) => (
                <span className="font-medium text-gray-900">
                    {row.getValue('email')}
                </span>
            ),
            enableSorting: true,
        },

        // Role column
        {
            accessorKey: 'role',
            header: 'Role',
            cell: ({ row }) => (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {row.getValue('role')}
                </span>
            ),
            enableSorting: true,
        },

        // Status column
        {
            accessorKey: 'is_active',
            header: 'Status',
            cell: ({ row }) => {
                const isActive = row.getValue('is_active') as boolean;
                return (
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}>
                        {isActive ? 'Active' : 'Inactive'}
                    </span>
                );
            },
            enableSorting: true,
        },

        // Actions column with proper header alignment
        {
            id: 'actions',
            header: () => <div className="text-center">Actions</div>,
            cell: ({ row }) => (
                <div className="flex justify-center">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="w-8 h-8 p-0 hover:bg-gray-100"
                            >
                                <MoreHorizontal className="w-4 h-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem
                                onClick={() => navigateToEditPage(row.original.id)}
                                className="cursor-pointer hover:bg-gray-50"
                            >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() => handleDeleteClick(row.original.id)}
                                className="text-red-600 cursor-pointer hover:text-red-700 hover:bg-red-50"
                            >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
            enableSorting: false,
            enableHiding: false,
        },
    ];

    // Filter columns based on visibility state
    const columns = useMemo(() => {
        return allColumns.filter((column) => {
            // Always show selection column
            if ('id' in column && column.id === 'select') return true;

            // Always show actions column
            if ('id' in column && column.id === 'actions') return true;

            // Filter other columns based on visibility state
            const accessorKey = (column as any).accessorKey;
            if (accessorKey && accessorKey in columnVisibility) {
                return columnVisibility[accessorKey as keyof typeof columnVisibility];
            }

            return true;
        });
    }, [columnVisibility]);

    // Custom empty state for admin users
    const renderEmptyState = () => (
        <div className="flex flex-col items-center justify-center py-12">
            <FileText className="w-12 h-12 mb-4 text-gray-300" />
            <h3 className="mb-2 text-lg font-medium text-gray-900">No admin users found</h3>
            <p className="mb-4 text-sm text-center text-gray-600">
                Try adjusting your search criteria or add a new admin user.
            </p>
        </div>
    );

    // Delete handlers for admin users
    const handleDeleteClick = (adminId: number) => {
        setAdminToDelete(adminId);
        setDeleteDialogOpen(true);
        setIsModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        // API call to delete admin user
        console.log('Deleting admin user:', adminToDelete);

        // Close dialog
        setDeleteDialogOpen(false);
        setAdminToDelete(null);
        setIsModalOpen(false);

        // Refresh the data
        refresh();
    };

    const handleDeleteCancel = () => {
        setDeleteDialogOpen(false);
        setAdminToDelete(null);
        setIsModalOpen(false);
    };

    // Navigate to show page for admin user
    const navigateToShowPage = (id: number) => {
        // Replace with actual navigation logic
        console.log(`Navigating to show page for admin user ID: ${id}`);
    };

    const navigate = useNavigate();

    // Navigate to create page for new admin user
    const navigateToCreatePage = () => {
        navigate('/_admin_/community/admin-&-user/create');
    };

    // Navigate to edit page for admin user
    const navigateToEditPage = (id: number) => {
        // Replace with actual navigation logic
        console.log(`Navigating to edit page for admin user ID: ${id}`);
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Admin Users</h1>
                    <p className="mt-1 text-gray-600">View and manage admin users and their permissions.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        onClick={() => navigateToCreatePage()}
                        className="text-white bg-blue-600 shadow-sm hover:bg-blue-700"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Admin User
                    </Button>
                </div>
            </div>

            {/* Search and Filter Card */}
            <Card className="bg-white border border-gray-200 shadow-sm">
                <CardContent className="p-6 space-y-6">
                    {/* Search and Actions Row */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center flex-1 gap-3">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                                <Input
                                    placeholder="Search by username, email, or role..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 pr-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="absolute text-gray-400 transition-colors transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={refresh}
                                disabled={isLoading}
                                className="text-gray-600 bg-white border-gray-300 hover:bg-gray-50 shrink-0"
                            >
                                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                                Refresh
                            </Button>
                        </div>

                        {/* Column Visibility Dropdown */}
                        <ColumnVisibilityDropdown
                            columnVisibility={columnVisibility}
                            onColumnVisibilityChange={(newVisibility) => setColumnVisibility(newVisibility as any)}
                            columnOptions={[
                                { key: 'username', label: 'Username' },
                                { key: 'email', label: 'Email' },
                                { key: 'role', label: 'Role' },
                                { key: 'is_active', label: 'Status' }
                            ]}
                            buttonText="Columns"
                            buttonClassName="bg-white border-gray-300 hover:bg-gray-50"
                            buttonVariant="outline"
                            dropdownWidth="w-[200px]"
                            align="end"
                            showColumnCount={true}
                        />
                    </div>

                    {/* Compact Filter Row */}
                    <div className="pt-4 border-t border-gray-100">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="flex items-center text-sm font-medium text-gray-700 shrink-0">
                                <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                                </svg>
                                Filters:
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* DataTable with Enhanced Pagination */}
            <Card className="bg-white border border-gray-200 shadow-sm">
                <CardContent className="p-0">
                    {isLoading ? (
                        <SkeletonTable
                            rows={5}
                            columns={SkeletonTablePresets.auditTrail}
                            showHeader={true}
                            showPagination={true}
                            minRowHeight="min-h-[60px]"
                        />
                    ) : (
                        <DataTable
                            data={admins}
                            columns={columns}
                            enableRowSelection={true}
                            enableColumnVisibility={false}  // We handle column visibility externally
                            enableGlobalFilter={false}  // We handle search externally
                            enableSorting={true}
                            enablePagination={false}  // We handle pagination externally
                            renderEmptyState={renderEmptyState}
                            className="border-0 shadow-none"
                        />
                    )}

                    {/* Enhanced Pagination Controls with Info */}
                    {!isLoading && admins.length > 0 && (
                        <div className="px-4 py-4 bg-white border-t border-gray-200">
                            {/* Pagination Info Section */}
                            <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                    <div className="flex items-center space-x-2">
                                        <span>
                                            Total: <span className="font-semibold text-gray-900">{pagination.total}</span> records
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>
                                            Pages: <span className="font-semibold text-gray-900">{pagination.totalPages}</span>
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>
                                            Per page: <span className="font-semibold text-gray-900">{pagination.pageSize}</span>
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>
                                            Current: <span className="font-semibold text-gray-900">{pagination.page}</span> of {pagination.totalPages}
                                        </span>
                                    </div>
                                </div>
                                {error && (
                                    <div className="flex items-center text-sm text-red-600">
                                        <AlertCircle className="w-4 h-4 mr-1" />
                                        {error}
                                    </div>
                                )}
                            </div>

                            {/* Pagination Controls */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-600">Rows per page:</span>
                                    <select
                                        value={pagination.pageSize}
                                        onChange={(e) => setPageSize(Number(e.target.value))}
                                        className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {optimizedPageSizeOptions.map((size) => (
                                            <option key={size} value={size}>
                                                {size}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center space-x-4">
                                    <span className="text-sm text-gray-600">
                                        Page {pagination.page} of {pagination.totalPages}
                                    </span>

                                    <div className="flex items-center space-x-1">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={goToFirstPage}
                                            disabled={!pagination.hasPreviousPage}
                                            className="px-2 py-1 border-gray-400"
                                        >
                                            ««
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={goToPreviousPage}
                                            disabled={!pagination.hasPreviousPage}
                                            className="px-2 py-1 border-gray-400"
                                        >
                                            ‹
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={goToNextPage}
                                            disabled={!pagination.hasNextPage}
                                            className="px-2 py-1 border-gray-400"
                                        >
                                            ›
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={goToLastPage}
                                            disabled={!pagination.hasNextPage}
                                            className="px-2 py-1 border-gray-400"
                                        >
                                            »»
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Admin User</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this admin user? This action cannot be undone.
                            The user will lose all admin privileges and access to the system.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={handleDeleteCancel}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteConfirm}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Delete User
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div >
    );
}

