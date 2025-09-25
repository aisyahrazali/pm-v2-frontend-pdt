import { type ColumnDef } from '@tanstack/react-table';
import {
    AlertCircle,
    Edit,
    Eye,
    FileText,
    MoreHorizontal,
    Plus,
    Printer,
    RefreshCw,
    Search,
    Settings,
    Trash2,
    Upload,
    X
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ColumnVisibilityDropdown from '../../../../../components/custom/dataTable/ColumnVisibilityDropdown';
import { createSelectionColumn, DataTable } from '../../../../../components/custom/dataTable/DataTable';
import { SkeletonTable, SkeletonTablePresets } from '../../../../../components/custom/dataTable/SkeletonTable';
import { usePagination } from '../../../../../components/custom/dataTable/usePagination';
import { useModal } from '../../../../../components/custom/modal/useModal';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '../../../../../components/ui/alert-dialog';
import { Button } from '../../../../../components/ui/button';
import { Card, CardContent } from '../../../../../components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '../../../../../components/ui/dropdown-menu';
import { Input } from '../../../../../components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../../../../../components/ui/select';
import { getTemplates } from '../services/Template.service';
import { getCategoryName, TEMPLATE_CATEGORIES, type Template } from '../types/Template.types';

export default function ModernTemplateListPage() {
    const navigate = useNavigate();
    const { setIsModalOpen } = useModal();
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [templateToDelete, setTemplateToDelete] = useState<number | null>(null);
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [columnVisibility, setColumnVisibility] = useState({
        name: true,
        subject: true,
        category: true,
        template: true,
        parameters: true,
    });

    // Use the pagination hook for API-driven pagination
    const {
        data: templates,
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
    } = usePagination<Template>({
        apiCall: getTemplates,
        initialPageSize: 10,
        initialPage: 1,
        enableAutoLoad: true,
        debounceMs: 300,
    });

    // Update filters when category filter changes
    useEffect(() => {
        if (categoryFilter === 'all') {
            setFilters({});
        } else {
            setFilters({ category: categoryFilter });
        }
    }, [categoryFilter, setFilters]);

    // Enhanced pagination configuration
    const pageSizeOptions = [5, 10, 15, 20, 25, 50, 100];

    // Performance optimization: limit very large page sizes if dataset is huge
    const optimizedPageSizeOptions = pagination.total > 1000
        ? pageSizeOptions.filter(size => size <= 50)
        : pageSizeOptions;

    // Delete handlers
    const handleDeleteClick = useCallback((templateId: number) => {
        setTemplateToDelete(templateId);
        setDeleteDialogOpen(true);
        setIsModalOpen(true);
    }, [setIsModalOpen]);

    // Column definitions with modern styling and functionality
    const allColumns: ColumnDef<Template, unknown>[] = useMemo(() => [
        // Selection column for bulk operations
        createSelectionColumn<Template>(),

        // Template Name - clickable and styled
        {
            accessorKey: 'name',
            header: 'Template Name',
            cell: ({ row }) => (
                <button
                    onClick={() => navigate(`/_admin_/community/template/show/${row.original.id}`)}
                    className="font-medium text-left text-blue-600 transition-colors hover:text-blue-800"
                >
                    {row.getValue('name')}
                </button>
            ),
            enableSorting: true,
        },

        // Subject with clean typography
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

        // Category with badge styling
        {
            accessorKey: 'category',
            header: 'Category',
            cell: ({ row }) => {
                const categoryIndex = row.getValue('category') as number;
                const categoryName = getCategoryName(categoryIndex);
                const categoryColors = {
                    'neighbour': 'bg-blue-100 text-blue-800',
                    'security': 'bg-red-100 text-red-800',
                    'visitor': 'bg-green-100 text-green-800',
                    'support': 'bg-yellow-100 text-yellow-800',
                    'sales': 'bg-purple-100 text-purple-800',
                    'inactive': 'bg-gray-100 text-gray-800',
                } as const;

                const colorClass = categoryColors[categoryName as keyof typeof categoryColors] || 'bg-gray-100 text-gray-800';

                return (
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
                        {categoryName}
                    </span>
                );
            },
            enableSorting: true,
        },

        // Template URL as external link
        {
            accessorKey: 'template',
            header: 'Template URL',
            cell: ({ row }) => (
                <a
                    href={row.getValue('template')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 transition-colors hover:text-blue-800 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                >
                    {row.getValue('template')}
                </a>
            ),
            enableSorting: true,
        },

        // Parameters with code styling
        {
            accessorKey: 'parameters',
            header: 'Parameters',
            cell: ({ row }) => (
                <code className="px-2 py-1 font-mono text-sm text-gray-600 bg-gray-100 rounded">
                    {row.getValue('parameters')}
                </code>
            ),
            enableSorting: false,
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
                            <DropdownMenuItem onClick={() => navigate(`/_admin_/community/template/show/${row.original.id}`)}
                                className="cursor-pointer"
                            >
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() => navigate(`/_admin_/community/template/edit/${row.original.id}`)}
                                className="cursor-pointer"
                            >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Template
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
    ], [navigate, handleDeleteClick]);

    // Filter columns based on visibility state
    const columns = useMemo(() => {
        return allColumns.filter((column) => {
            // Always show selection column
            if ('id' in column && column.id === 'select') return true;

            // Always show actions column
            if ('id' in column && column.id === 'actions') return true;

            // Filter other columns based on visibility state
            const accessorKey = (column as ColumnDef<Template, unknown> & { accessorKey?: string }).accessorKey;
            if (accessorKey && accessorKey in columnVisibility) {
                return columnVisibility[accessorKey as keyof typeof columnVisibility];
            }

            return true;
        });
    }, [columnVisibility, allColumns]);

    // Custom empty state
    const renderEmptyState = () => (
        <div className="flex flex-col items-center justify-center py-12">
            <FileText className="w-12 h-12 mb-4 text-gray-300" />
            <h3 className="mb-2 text-lg font-medium text-gray-900">No templates found</h3>
            <p className="mb-4 text-sm text-center text-gray-600">
                Get started by creating your first email template.<br />
                Try adjusting your search criteria or create a new template.
            </p>
            <Button
                onClick={() => navigate('/_admin_/community/template/create')}
                className="bg-blue-600 hover:bg-blue-700"
            >
                <Plus className="w-4 h-4 mr-2" />
                Create Template
            </Button>
        </div>
    );

    const handleDeleteConfirm = () => {
        // API call to delete template
        console.log('Deleting template:', templateToDelete);

        // Close dialog
        setDeleteDialogOpen(false);
        setTemplateToDelete(null);
        setIsModalOpen(false);

        // Optionally show success message
        // toast.success('Template deleted successfully');
    };

    const handleDeleteCancel = () => {
        setDeleteDialogOpen(false);
        setTemplateToDelete(null);
        setIsModalOpen(false);
    };

    // Enhanced pagination features with keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Only trigger if user is not typing in an input field
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
                return;
            }

            // Keyboard shortcuts for pagination
            if (event.ctrlKey || event.metaKey) {
                switch (event.key) {
                    case 'ArrowLeft':
                        event.preventDefault();
                        goToPreviousPage();
                        break;
                    case 'ArrowRight':
                        event.preventDefault();
                        goToNextPage();
                        break;
                    case 'Home':
                        event.preventDefault();
                        goToFirstPage();
                        break;
                    case 'End':
                        event.preventDefault();
                        goToLastPage();
                        break;
                    case 'r':
                        event.preventDefault();
                        refresh();
                        break;
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [goToPreviousPage, goToNextPage, goToFirstPage, goToLastPage, refresh]);

    const disable = true; // always true

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Email Templates</h1>
                    <p className="mt-1 text-gray-600">Manage email templates for your application notifications and communications.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="text-gray-300 border-gray-300">
                        <FileText className="w-4 h-4" />
                    </Button>

                    <Button variant="outline" size="sm" className="hidden text-gray-600 border-gray-300">
                        <Upload className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-300 border-gray-300">
                        <Printer className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="hidden text-gray-600 border-gray-300">
                        <Settings className="w-4 h-4" />
                    </Button>
                    <Button
                        disabled={disable}
                        className={
                            disable
                                ? "bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed opacity-50"
                                : "inline-flex items-center px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-blue-600 rounded-md hover:bg-blue-700"
                        }                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Template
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
                                    placeholder="Search templates by name, subject, or category..."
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
                            onColumnVisibilityChange={(newVisibility) => setColumnVisibility(newVisibility as typeof columnVisibility)}
                            columnOptions={[
                                { key: 'name', label: 'Template Name' },
                                { key: 'subject', label: 'Subject' },
                                { key: 'category', label: 'Category' },
                                { key: 'template', label: 'Template URL' },
                                { key: 'parameters', label: 'Parameters' }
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

                            {/* Category Filter */}
                            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                                <SelectTrigger className="w-40 bg-white border-gray-300 hover:bg-gray-50">
                                    <SelectValue placeholder="Category" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border border-gray-200 shadow-lg">
                                    <SelectItem value="all" className="hover:bg-gray-50">
                                        All Categories
                                    </SelectItem>
                                    {Object.entries(TEMPLATE_CATEGORIES).map(([key, value]) => (
                                        <SelectItem key={key} value={value} className="hover:bg-gray-50">
                                            <div className="flex items-center">
                                                <div className={`w-2 h-2 rounded-full mr-2 ${value === 'Neighbour' ? 'bg-blue-500' :
                                                    value === 'Security' ? 'bg-red-500' :
                                                        value === 'Visitor' ? 'bg-green-500' :
                                                            value === 'Support' ? 'bg-yellow-500' :
                                                                value === 'Sales' ? 'bg-purple-500' :
                                                                    'bg-gray-500'
                                                    }`} />
                                                {value}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Active Filters */}
                            {categoryFilter !== 'all' && (
                                <>
                                    <div className="w-px h-4 bg-gray-300"></div>
                                    <div className="flex flex-wrap items-center gap-1">
                                        <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-800 bg-blue-100 rounded-md">
                                            {categoryFilter}
                                            <button
                                                onClick={() => setCategoryFilter('all')}
                                                className="ml-1 hover:text-blue-600"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                        <button
                                            onClick={() => setCategoryFilter('all')}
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
                            rows={10}
                            columns={SkeletonTablePresets.templateTable}
                            showHeader={true}
                            showPagination={true}
                            minRowHeight="min-h-[60px]"
                        />
                    ) : (
                        <DataTable
                            data={templates}
                            columns={columns}
                            enableRowSelection={true}
                            enableColumnVisibility={false}  // We handle column visibility externally
                            enableGlobalFilter={false}  // We handle search externally
                            enableSorting={true}
                            enablePagination={false}  // We handle pagination externally
                            onRowClick={() => {
                                // Optional: Navigate to template details on row click
                                // navigate(`/_admin_/community/template/show/${row.original.id}`);
                            }}
                            renderEmptyState={renderEmptyState}
                            className="border-0 shadow-none"
                        />
                    )}

                    {/* Enhanced Pagination Controls with Info */}
                    {!isLoading && templates.length > 0 && (
                        <div className="px-6 py-4 bg-white border-t border-gray-200">
                            {/* Pagination Info Section */}
                            <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex flex-wrap items-center gap-6">
                                    <div className="flex items-center space-x-2">
                                        <span>
                                            Total: <span className="font-semibold text-gray-900">{pagination.total}</span> templates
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
                        <AlertDialogTitle>Delete Template</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this template? This action cannot be undone.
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
                            Delete Template
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div >
    );
}

// 🚀 Enhanced API-Driven Pagination System Implemented:
//
// 1. **Server-Side Pagination**: 
//    - Real API calls with pagination parameters
//    - Backend filtering, sorting, and searching
//    - Efficient data loading with proper pagination
//
// 2. **Reusable Pagination Hook**:
//    - usePagination<T> - Generic pagination hook
//    - useTemplatePagination - Specialized for templates
//    - createPaginationHook - Factory for other entities
//
// 3. **Advanced Search & Filtering**:
//    - Debounced search with 300ms delay
//    - Server-side search across all template fields
//    - Real-time search updates with loading states
//
// 4. **Enhanced User Experience**:
//    - Loading states with spinners
//    - Error handling with user-friendly messages
//    - Keyboard shortcuts (Ctrl+Arrow keys, Ctrl+R)
//    - Custom pagination controls with proper styling
//
// 5. **Performance Optimizations**:
//    - Server-side pagination reduces client memory usage
//    - Debounced search prevents excessive API calls
//    - Efficient re-rendering with React hooks
//    - Smart page size limiting for large datasets
//
// 6. **Developer Experience**:
//    - TypeScript interfaces for type safety
//    - Comprehensive error handling
//    - Modular, reusable components
//    - Well-documented API surface
//
// 7. **API Integration Features**:
//    - Paginated response with metadata
//    - Support for sorting and filtering
//    - Configurable page sizes
//    - Navigation state management
//
// Benefits:
// ✅ True server-side pagination with backend API
// ✅ Reusable across different entity types
// ✅ Better performance for large datasets
// ✅ Enhanced search and filtering capabilities
// ✅ Professional UX with loading states
// ✅ Keyboard accessibility
// ✅ Type-safe with TypeScript
// ✅ Easily maintainable and extensible
//
// Usage in other components:
// const pagination = useTemplatePagination({ initialPageSize: 20 });
// const userPagination = createPaginationHook(getUsersApi)({ initialPageSize: 15 });
