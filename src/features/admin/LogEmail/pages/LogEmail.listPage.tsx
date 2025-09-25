import { type ColumnDef } from '@tanstack/react-table';
import { format, subDays } from 'date-fns';
import {
    AlertCircle,
    FileText,
    MoreHorizontal,
    RefreshCw,
    Search,
    Trash2,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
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
import DateRangePicker from '../../../../components/ui/datePicker';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { Input } from '../../../../components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../../../../components/ui/select';
import { getLogEmails } from '../services/LogEmail.service';
import {
    getModuleName,
    LOGEMAIL_MODULE,
    LOGEMAIL_STATUS,
    type LogEmail
} from '../types/LogEmail.types';

export default function LogEmailIndexPage() {
    const { setIsModalOpen } = useModal();
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [logEmailToDelete, setLogEmailToDelete] = useState<number | null>(null);
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [moduleFilter, setModuleFilter] = useState<string>('all');

    // Date range filter
    const [dateRange, setDateRange] = useState<{
        startDate: Date | null;
        endDate: Date | null;
    }>({
        startDate: subDays(new Date(), 30), // Default to 30 days ago
        endDate: new Date(),
    });

    // Column visibility state
    const [columnVisibility, setColumnVisibility] = useState({
        datetime: true,
        name: true,
        email: true,
        unit_no: true,
        subject: true,
        status: true,
        module: true,
    });


    // Use the pagination hook for API-driven pagination
    const {
        data: logEmails,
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
    } = usePagination<LogEmail>({
        apiCall: getLogEmails,
        initialPageSize: 10,
        initialPage: 1,
        enableAutoLoad: true,
        debounceMs: 300,
    });

    // Update filters when status filter changes
    useEffect(() => {
        const filters: Record<string, any> = {};

        if (statusFilter !== 'all') {
            filters.status = parseInt(statusFilter);
        }

        if (moduleFilter !== 'all') {
            filters.module = parseInt(moduleFilter);
        }

        // Add date range to filters
        if (dateRange.startDate || dateRange.endDate) {
            filters.dateRange = {
                from: dateRange.startDate ? format(dateRange.startDate, 'yyyy-MM-dd') : null,
                to: dateRange.endDate ? format(dateRange.endDate, 'yyyy-MM-dd 23:59:59') : null,
            };
        }

        setFilters(filters);
    }, [statusFilter, moduleFilter, dateRange, setFilters]);

    // Enhanced pagination configuration
    const pageSizeOptions = [5, 10, 15, 20, 25, 50, 100];

    // Performance optimization: limit very large page sizes if dataset is huge
    const optimizedPageSizeOptions = pagination.total > 1000
        ? pageSizeOptions.filter(size => size <= 50)
        : pageSizeOptions;

    // Column definitions with modern styling and functionality
    const allColumns: ColumnDef<LogEmail, any>[] = [
        // Selection column for bulk operations
        createSelectionColumn<LogEmail>(),

        // DateTime column
        {
            accessorKey: 'datetime',
            header: 'Date & Time',
            cell: ({ row }) => (
                <span
                    className="text-blue-600 cursor-pointer hover:underline"
                    onClick={() => navigateToShowPage(row.original.id)}
                >
                    {row.getValue('datetime')}
                </span>
            ),
            enableSorting: true,
        },

        // Name column
        {
            accessorKey: 'name',
            header: 'Name',
            cell: ({ row }) => (
                <span className="font-medium text-gray-900">
                    {row.getValue('name')}
                </span>
            ),
            enableSorting: true,
        },

        // Email column
        {
            accessorKey: 'email',
            header: 'Email',
            cell: ({ row }) => (
                <span className="text-gray-900">
                    {row.getValue('email')}
                </span>
            ),
            enableSorting: true,
        },

        // Unit Number column
        {
            accessorKey: 'unit_no',
            header: 'Unit',
            cell: ({ row }) => (
                <span className="text-gray-900">
                    {row.getValue('unit_no')}
                </span>
            ),
            enableSorting: true,
        },

        // Subject column
        {
            accessorKey: 'subject',
            header: 'Subject',
            cell: ({ row }) => (
                <span className="text-gray-900">
                    {row.getValue('subject')}
                </span>
            ),
            enableSorting: true,
        },

        // Status with badge styling
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => {
                const statusValue = row.getValue('status') as number;
                const statusName = LOGEMAIL_STATUS[statusValue as keyof typeof LOGEMAIL_STATUS] || 'Unknown';
                const statusColors = {
                    'Sent': 'bg-green-100 text-green-800',
                    'Failed': 'bg-red-100 text-red-800',
                    'Pending': 'bg-yellow-100 text-yellow-800',
                } as const;

                const colorClass = statusColors[statusName as keyof typeof statusColors] || 'bg-gray-100 text-gray-800';

                return (
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
                        {statusName}
                    </span>
                );
            },
            enableSorting: true,
        },

        // Module column
        {
            accessorKey: 'module',
            header: 'Module',
            cell: ({ row }) => {
                const moduleIndex = row.getValue('module') as number;
                return (
                    <span className="text-gray-900">
                        {getModuleName(moduleIndex)}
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

    // Custom empty state
    const renderEmptyState = () => (
        <div className="flex flex-col items-center justify-center py-12">
            <FileText className="w-12 h-12 mb-4 text-gray-300" />
            <h3 className="mb-2 text-lg font-medium text-gray-900">No email logs found</h3>
            <p className="mb-4 text-sm text-center text-gray-600">
                Try adjusting your search criteria or filters.
            </p>
        </div>
    );

    // Delete handlers
    const handleDeleteClick = (logEmailId: number) => {
        setLogEmailToDelete(logEmailId);
        setDeleteDialogOpen(true);
        setIsModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        // API call to delete logEmail
        console.log('Deleting log email:', logEmailToDelete);

        // Close dialog
        setDeleteDialogOpen(false);
        setLogEmailToDelete(null);
        setIsModalOpen(false);

        // Refresh the data
        refresh();
    };

    const handleDeleteCancel = () => {
        setDeleteDialogOpen(false);
        setLogEmailToDelete(null);
        setIsModalOpen(false);
    };

    // Navigate to show page
    const navigateToShowPage = (id: number) => {
        // Replace with actual navigation logic
        console.log(`Navigating to show page for log email ID: ${id}`);
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Email Logs</h1>
                    <p className="mt-1 text-gray-600">View and manage all email communications sent through the system.</p>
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
                                    placeholder="Search by name, email, subject, or unit..."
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
                                { key: 'datetime', label: 'Date & Time' },
                                { key: 'name', label: 'Name' },
                                { key: 'email', label: 'Email' },
                                { key: 'unit_no', label: 'Unit' },
                                { key: 'subject', label: 'Subject' },
                                { key: 'status', label: 'Status' },
                                { key: 'module', label: 'Module' }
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

                            {/* Date Range Filter using DateRangePicker component */}
                            <div className="w-40">
                                <DateRangePicker
                                    value={dateRange}
                                    onChange={(range) => setDateRange(range)}
                                    placeholder="Date Range"
                                    showPresets={true}
                                    numberOfMonths={2}
                                    className="w-full"
                                    displayFormat="MMM dd, yyyy"
                                    compactMode={true}
                                    popoverWidth="w-[600px]"
                                />
                            </div>

                            {/* Compact Status Filter */}
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-32 bg-white border-gray-300 hover:bg-gray-50">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border border-gray-200 shadow-lg">
                                    <SelectItem value="all" className="hover:bg-gray-50">
                                        All Status
                                    </SelectItem>
                                    {Object.entries(LOGEMAIL_STATUS).map(([key, value]) => (
                                        <SelectItem key={key} value={key} className="hover:bg-gray-50">
                                            <div className="flex items-center">
                                                <div className={`w-2 h-2 rounded-full mr-2 ${value === 'Delivered' ? 'bg-green-500' :
                                                    value === 'Failed' ? 'bg-red-500' :
                                                        'bg-yellow-500'
                                                    }`} />
                                                {value}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Compact Module Filter */}
                            <Select value={moduleFilter} onValueChange={setModuleFilter}>
                                <SelectTrigger className="w-32 bg-white border-gray-300 hover:bg-gray-50">
                                    <SelectValue placeholder="Module" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border border-gray-200 shadow-lg">
                                    <SelectItem value="all" className="hover:bg-gray-50">
                                        All Modules
                                    </SelectItem>
                                    {Object.entries(LOGEMAIL_MODULE).map(([key, value]) => (
                                        <SelectItem key={key} value={key} className="hover:bg-gray-50">
                                            {value}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Active Filters */}
                            {(statusFilter !== 'all' || moduleFilter !== 'all' || dateRange.startDate || dateRange.endDate) && (
                                <>
                                    <div className="w-px h-4 bg-gray-300"></div>
                                    <div className="flex flex-wrap items-center gap-1">
                                        {statusFilter !== 'all' && (
                                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-800 bg-blue-100 rounded-md">
                                                {LOGEMAIL_STATUS[parseInt(statusFilter) as keyof typeof LOGEMAIL_STATUS] || statusFilter}
                                                <button
                                                    onClick={() => setStatusFilter('all')}
                                                    className="ml-1 hover:text-blue-600"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        )}
                                        {moduleFilter !== 'all' && (
                                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-green-800 bg-green-100 rounded-md">
                                                {LOGEMAIL_MODULE[parseInt(moduleFilter) as keyof typeof LOGEMAIL_MODULE] || moduleFilter}
                                                <button
                                                    onClick={() => setModuleFilter('all')}
                                                    className="ml-1 hover:text-green-600"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        )}
                                        {(dateRange.startDate || dateRange.endDate) && (
                                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-purple-800 bg-purple-100 rounded-md">
                                                {dateRange.startDate ? format(dateRange.startDate, 'MMM dd') : '...'} - {dateRange.endDate ? format(dateRange.endDate, 'MMM dd') : '...'}
                                                <button
                                                    onClick={() => setDateRange({ startDate: null, endDate: null })}
                                                    className="ml-1 hover:text-purple-600"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        )}
                                        <button
                                            onClick={() => {
                                                setStatusFilter('all');
                                                setModuleFilter('all');
                                                setDateRange({ startDate: null, endDate: null });
                                            }}
                                            className="ml-1 text-xs text-gray-500 underline hover:text-gray-700"
                                        >
                                            Clear all
                                        </button>
                                    </div>
                                </>
                            )}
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
                            columns={SkeletonTablePresets.emailLog}
                            showHeader={true}
                            showPagination={true}
                            minRowHeight="min-h-[60px]"
                        />
                    ) : (
                        <DataTable
                            data={logEmails}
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
                    {!isLoading && logEmails.length > 0 && (
                        <div className="px-4 py-4 bg-white border-t border-gray-200">
                            {/* Pagination Info Section */}
                            <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                    <div className="flex items-center space-x-2">
                                        <span>
                                            Total: <span className="font-semibold text-gray-900">{pagination.total}</span> logs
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
                        <AlertDialogTitle>Delete Log Entry</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this email log? This action cannot be undone.
                            All associated data will be permanently removed.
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
                            Delete Log
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div >
    );
}

