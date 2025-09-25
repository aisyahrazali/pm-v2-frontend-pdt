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
import { getAuditTrails } from '../services/AuditTrail.service';
import {
    AUDITTRAIL_MODULE,
    AUDITTRAIL_PLATFORM,
    getModuleName,
    type AuditTrail
} from '../types/AuditTrail.types';

export default function AuditTrailListPage() {
    const { setIsModalOpen } = useModal();
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [auditTrailToDelete, setAuditTrailToDelete] = useState<number | null>(null);
    const [platformFilter, setPlatformFilter] = useState<string>('all');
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
        unit_no: true,
        platform: true,
        module: true,
        action: true,
    });

    // Use the pagination hook for API-driven pagination
    const {
        data: auditTrails,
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
    } = usePagination<AuditTrail>({
        apiCall: getAuditTrails,
        initialPageSize: 10,
        initialPage: 1,
        enableAutoLoad: true,
        debounceMs: 300,
    });

    // Update filters when platform or module filter changes
    useEffect(() => {
        const filters: Record<string, any> = {};

        if (platformFilter !== 'all') {
            filters.platform = parseInt(platformFilter);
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
    }, [platformFilter, moduleFilter, dateRange, setFilters]);

    // Enhanced pagination configuration
    const pageSizeOptions = [5, 10, 15, 20, 25, 50, 100];

    // Performance optimization: limit very large page sizes if dataset is huge
    const optimizedPageSizeOptions = pagination.total > 1000
        ? pageSizeOptions.filter(size => size <= 50)
        : pageSizeOptions;

    // Column definitions with modern styling and functionality
    const allColumns: ColumnDef<AuditTrail, any>[] = [
        // Selection column for bulk operations
        createSelectionColumn<AuditTrail>(),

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

        // Platform with badge styling
        {
            accessorKey: 'platform',
            header: 'Platform',
            cell: ({ row }) => {
                const platformValue = row.getValue('platform') as number;
                const platformName = AUDITTRAIL_PLATFORM[platformValue as keyof typeof AUDITTRAIL_PLATFORM] || 'Unknown';
                const platformColors = {
                    'Web Portal': 'bg-blue-100 text-blue-800',
                    'Mobile App': 'bg-green-100 text-green-800',
                } as const;

                const colorClass = platformColors[platformName as keyof typeof platformColors] || 'bg-gray-100 text-gray-800';

                return (
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
                        {platformName}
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

        // Action column
        {
            accessorKey: 'action',
            header: 'Action',
            cell: ({ row }) => (
                <span className="text-gray-900">
                    {row.getValue('action')}
                </span>
            ),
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
            <h3 className="mb-2 text-lg font-medium text-gray-900">No audit trail records found</h3>
            <p className="mb-4 text-sm text-center text-gray-600">
                Try adjusting your search criteria or filters.
            </p>
        </div>
    );

    // Delete handlers
    const handleDeleteClick = (auditTrailId: number) => {
        setAuditTrailToDelete(auditTrailId);
        setDeleteDialogOpen(true);
        setIsModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        // API call to delete audit trail
        console.log('Deleting audit trail:', auditTrailToDelete);

        // Close dialog
        setDeleteDialogOpen(false);
        setAuditTrailToDelete(null);
        setIsModalOpen(false);

        // Refresh the data
        refresh();
    };

    const handleDeleteCancel = () => {
        setDeleteDialogOpen(false);
        setAuditTrailToDelete(null);
        setIsModalOpen(false);
    };

    // Navigate to show page
    const navigateToShowPage = (id: number) => {
        // Replace with actual navigation logic
        console.log(`Navigating to show page for audit trail ID: ${id}`);
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Audit Trail</h1>
                    <p className="mt-1 text-gray-600">View and manage all user activities and system changes across the platform.</p>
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
                                    placeholder="Search by name, unit, action, or module..."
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
                                { key: 'unit_no', label: 'Unit' },
                                { key: 'platform', label: 'Platform' },
                                { key: 'module', label: 'Module' },
                                { key: 'action', label: 'Action' }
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

                            {/* Compact Platform Filter */}
                            <Select value={platformFilter} onValueChange={setPlatformFilter}>
                                <SelectTrigger className="w-32 bg-white border-gray-300 hover:bg-gray-50">
                                    <SelectValue placeholder="Platform" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border border-gray-200 shadow-lg">
                                    <SelectItem value="all" className="hover:bg-gray-50">
                                        All Platforms
                                    </SelectItem>
                                    {Object.entries(AUDITTRAIL_PLATFORM).map(([key, value]) => (
                                        <SelectItem key={key} value={key} className="hover:bg-gray-50">
                                            <div className="flex items-center">
                                                <div className={`w-2 h-2 rounded-full mr-2 ${value === 'Web Portal' ? 'bg-blue-500' :
                                                    value === 'Mobile App' ? 'bg-green-500' :
                                                        'bg-gray-500'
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
                                    {Object.entries(AUDITTRAIL_MODULE).map(([key, value]) => (
                                        <SelectItem key={key} value={key} className="hover:bg-gray-50">
                                            {value}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Active Filters */}
                            {(platformFilter !== 'all' || moduleFilter !== 'all' || dateRange.startDate || dateRange.endDate) && (
                                <>
                                    <div className="w-px h-4 bg-gray-300"></div>
                                    <div className="flex flex-wrap items-center gap-1">
                                        {platformFilter !== 'all' && (
                                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-800 bg-blue-100 rounded-md">
                                                {AUDITTRAIL_PLATFORM[parseInt(platformFilter) as keyof typeof AUDITTRAIL_PLATFORM] || platformFilter}
                                                <button
                                                    onClick={() => setPlatformFilter('all')}
                                                    className="ml-1 hover:text-blue-600"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        )}
                                        {moduleFilter !== 'all' && (
                                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-green-800 bg-green-100 rounded-md">
                                                {AUDITTRAIL_MODULE[parseInt(moduleFilter) as keyof typeof AUDITTRAIL_MODULE] || moduleFilter}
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
                                                setPlatformFilter('all');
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
                            columns={SkeletonTablePresets.auditTrail}
                            showHeader={true}
                            showPagination={true}
                            minRowHeight="min-h-[60px]"
                        />
                    ) : (
                        <DataTable
                            data={auditTrails}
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
                    {!isLoading && auditTrails.length > 0 && (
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
                        <AlertDialogTitle>Delete Audit Trail Entry</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this audit trail record? This action cannot be undone.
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
                            Delete Record
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div >
    );
}

