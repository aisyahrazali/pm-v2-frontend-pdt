import {
    type ColumnDef,
    type ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    type Row,
    type SortingState,
    useReactTable,
    type VisibilityState,
} from '@tanstack/react-table';
import {
    ArrowUpDown,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Eye,
    EyeOff,
    Grid3X3,
    List,
    RotateCcw,
    Search,
    X,
} from 'lucide-react';
import React from 'react';
import { Button } from '../../ui/button';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '../../ui/dropdown-menu';
import { Input } from '../../ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../../ui/select';

// Types
interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    searchPlaceholder?: string;
    title?: string;
    description?: string;
    enableRowSelection?: boolean;
    enableColumnVisibility?: boolean;
    enableGlobalFilter?: boolean;
    enableSorting?: boolean;
    enablePagination?: boolean;
    enableViewToggle?: boolean;
    pageSize?: number;
    pageSizeOptions?: number[];
    onRowClick?: (row: Row<TData>) => void;
    renderRowActions?: (row: Row<TData>) => React.ReactNode;
    renderToolbarActions?: () => React.ReactNode;
    renderEmptyState?: () => React.ReactNode;
    className?: string;
    // Global search enhancement props
    globalSearchTerm?: string;
    onGlobalSearchChange?: (value: string) => void;
    filteredCount?: number;
    totalCount?: number;
    itemName?: string;
}

// Subcomponents
const DataTableToolbar = ({
    table,
    searchPlaceholder = "Search...",
    enableColumnVisibility = true,
    enableViewToggle = false,
    enableRowSelection = false,
    renderToolbarActions,
    viewMode,
    onViewModeChange,
    globalSearchTerm,
    onGlobalSearchChange,
    filteredCount,
    totalCount,
    itemName = "items",
}: {
    table: any;
    searchPlaceholder?: string;
    enableColumnVisibility?: boolean;
    enableViewToggle?: boolean;
    enableRowSelection?: boolean;
    renderToolbarActions?: () => React.ReactNode;
    viewMode?: 'table' | 'grid';
    onViewModeChange?: (mode: 'table' | 'grid') => void;
    globalSearchTerm?: string;
    onGlobalSearchChange?: (value: string) => void;
    filteredCount?: number;
    totalCount?: number;
    itemName?: string;
}) => {
    // Use external global search if provided, otherwise use internal table state
    const searchValue = globalSearchTerm !== undefined ? globalSearchTerm : table.getState().globalFilter;
    const handleSearchChange = onGlobalSearchChange || ((value: string) => table.setGlobalFilter(value));

    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                    <Input
                        placeholder={searchPlaceholder}
                        value={searchValue ?? ''}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className="h-10 bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 pl-10 pr-10 placeholder:text-gray-500"
                    />
                    {searchValue && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSearchChange('')}
                            className="absolute p-0 text-gray-400 -translate-y-1/2 right-2 top-1/2 h-6 w-6 hover:bg-gray-100 hover:text-gray-600"
                            title="Clear search"
                        >
                            <X className="h-3.5 w-3.5" />
                        </Button>
                    )}
                </div>

                {/* Count Display */}
                <div className="text-sm text-gray-600">
                    {searchValue && filteredCount !== undefined && totalCount !== undefined ? (
                        <span>
                            Found <span className="font-medium">{filteredCount}</span> of <span className="font-medium">{totalCount}</span> {itemName}
                        </span>
                    ) : totalCount !== undefined ? (
                        <span>
                            <span className="font-medium">{totalCount}</span> {itemName} total
                        </span>
                    ) : (
                        <span>
                            {searchValue ? 'Filtered results' : 'All items'}
                        </span>
                    )}
                </div>

                {/* Clear Button */}
                {searchValue && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSearchChange('')}
                        className="text-gray-600 hover:text-gray-800"
                    >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Clear
                    </Button>
                )}

                {/* Selected rows info */}
                {enableRowSelection && table.getFilteredSelectedRowModel()?.rows?.length > 0 && (
                    <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">
                            {table.getFilteredSelectedRowModel().rows.length} of{' '}
                            {table.getFilteredRowModel().rows.length} row(s) selected
                        </span>
                    </div>
                )}

                <div className="flex items-center space-x-2">
                    {/* Custom toolbar actions */}
                    {renderToolbarActions && renderToolbarActions()}

                    {/* View toggle */}
                    {enableViewToggle && onViewModeChange && (
                        <div className="flex items-center border rounded-lg">
                            <Button
                                variant={viewMode === 'table' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => onViewModeChange('table')}
                                className="rounded-r-none"
                            >
                                <List className="w-4 h-4" />
                            </Button>
                            <Button
                                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => onViewModeChange('grid')}
                                className="rounded-l-none"
                            >
                                <Grid3X3 className="w-4 h-4" />
                            </Button>
                        </div>
                    )}

                    {/* Column visibility */}
                    {enableColumnVisibility && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                    <EyeOff className="w-4 h-4 mr-2" />
                                    View
                                    <ChevronDown className="w-4 h-4 ml-2" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-[200px]">
                                {table
                                    .getAllColumns()
                                    .filter((column: any) => column.getCanHide())
                                    .map((column: any) => (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            className="capitalize"
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(value) => column.toggleVisibility(!!value)}
                                        >
                                            {column.id}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>
        </div>
    );
};

const DataTableHeader = ({
    table,
}: {
    table: any;
}) => {
    return (
        <thead className="border-b border-gray-200 bg-gray-50">
            {table.getHeaderGroups().map((headerGroup: any) => (
                <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header: any) => (
                        <th key={header.id} className="px-4 py-3 text-left">
                            {header.isPlaceholder ? null : (
                                <div
                                    className={
                                        header.column.getCanSort()
                                            ? 'flex items-center gap-2 font-medium text-gray-600 hover:text-gray-900 cursor-pointer select-none'
                                            : 'font-medium text-gray-600'
                                    }
                                    onClick={header.column.getToggleSortingHandler()}
                                >
                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                    {header.column.getCanSort() && (
                                        <ArrowUpDown
                                            className={`w-4 h-4 ${header.column.getIsSorted() ? 'text-blue-600' : 'text-gray-400'
                                                }`}
                                        />
                                    )}
                                </div>
                            )}
                        </th>
                    ))}
                </tr>
            ))}
        </thead>
    );
};

const DataTableBody = <TData,>({
    table,
    columns,
    onRowClick,
    renderRowActions,
    enableRowSelection = false,
}: {
    table: any;
    columns: ColumnDef<TData, any>[];
    onRowClick?: (row: Row<TData>) => void;
    renderRowActions?: (row: Row<TData>) => React.ReactNode;
    enableRowSelection?: boolean;
}) => {
    return (
        <tbody>
            {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row: any, index: number) => (
                    <tr
                        key={row.id}
                        className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${enableRowSelection && row.getIsSelected() ? 'bg-blue-50' : index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                            } ${onRowClick ? 'cursor-pointer' : ''}`}
                        onClick={() => onRowClick?.(row)}
                    >
                        {row.getVisibleCells().map((cell: any) => (
                            <td key={cell.id} className="px-4 py-3">
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </td>
                        ))}
                        {renderRowActions && (
                            <td className="px-4 py-3">
                                <div onClick={(e) => e.stopPropagation()}>
                                    {renderRowActions(row)}
                                </div>
                            </td>
                        )}
                    </tr>
                ))
            ) : (
                <tr>
                    <td colSpan={columns.length + (renderRowActions ? 1 : 0)} className="h-24 text-center">
                        <div className="flex flex-col items-center justify-center text-gray-500">
                            <Eye className="w-8 h-8 mb-2 text-gray-300" />
                            <p className="text-sm">No results found</p>
                        </div>
                    </td>
                </tr>
            )}
        </tbody>
    );
};

const DataTablePagination = ({
    table,
    pageSizeOptions = [10, 20, 30, 40, 50],
}: {
    table: any;
    pageSizeOptions?: number[];
}) => {
    return (
        <div className="flex items-center justify-between px-2 py-4">
            <div className="flex items-center space-x-2">
                <p className="text-sm font-medium text-gray-700">Rows per page</p>
                <Select
                    value={`${table.getState().pagination.pageSize}`}
                    onValueChange={(value) => {
                        table.setPageSize(Number(value));
                    }}
                >
                    <SelectTrigger className="h-8 w-[70px]">
                        <SelectValue placeholder={table.getState().pagination.pageSize} />
                    </SelectTrigger>
                    <SelectContent side="top">
                        {pageSizeOptions.map((pageSize) => (
                            <SelectItem key={pageSize} value={`${pageSize}`}>
                                {pageSize}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center space-x-6 lg:space-x-8">
                <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-gray-700">
                        Page {table.getState().pagination.pageIndex + 1} of{' '}
                        {table.getPageCount()}
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="outline"
                        className="hidden w-8 h-8 p-0 lg:flex"
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <ChevronsLeft className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="w-8 h-8 p-0"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="w-8 h-8 p-0"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        <ChevronRight className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="hidden w-8 h-8 p-0 lg:flex"
                        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                        disabled={!table.getCanNextPage()}
                    >
                        <ChevronsRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

const DataTableEmptyState = ({
    renderEmptyState,
}: {
    renderEmptyState?: () => React.ReactNode;
}) => {
    if (renderEmptyState) {
        return <>{renderEmptyState()}</>;
    }

    return (
        <div className="flex flex-col items-center justify-center py-12">
            <Eye className="w-12 h-12 mb-4 text-gray-300" />
            <h3 className="mb-2 text-lg font-medium text-gray-900">No data found</h3>
            <p className="text-sm text-gray-600">
                Get started by adding your first item.
            </p>
        </div>
    );
};

// Main DataTable Component
export function DataTable<TData, TValue>({
    columns,
    data,
    searchPlaceholder = "Search...",
    title,
    description,
    enableRowSelection = false,
    enableColumnVisibility = true,
    enableGlobalFilter = true,
    enableSorting = true,
    enablePagination = true,
    enableViewToggle = false,
    pageSize = 10,
    pageSizeOptions = [10, 20, 30, 40, 50],
    onRowClick,
    renderRowActions,
    renderToolbarActions,
    renderEmptyState,
    className = '',
    globalSearchTerm,
    onGlobalSearchChange,
    filteredCount,
    totalCount,
    itemName = "items",
}: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});
    const [globalFilter, setGlobalFilter] = React.useState('');
    const [viewMode, setViewMode] = React.useState<'table' | 'grid'>('table');

    // Add actions column if renderRowActions is provided
    const enhancedColumns = React.useMemo(() => {
        if (!renderRowActions) return columns;

        return [
            ...columns,
            {
                id: 'actions',
                header: 'Actions',
                cell: () => null, // This will be handled in DataTableBody
                enableSorting: false,
                enableHiding: false,
            } as ColumnDef<TData, TValue>,
        ];
    }, [columns, renderRowActions]);

    const table = useReactTable({
        data,
        columns: enhancedColumns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
        getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: enableRowSelection ? setRowSelection : undefined,
        onGlobalFilterChange: setGlobalFilter,
        state: {
            sorting: enableSorting ? sorting : undefined,
            columnFilters,
            columnVisibility,
            rowSelection: enableRowSelection ? rowSelection : undefined,
            globalFilter: enableGlobalFilter ? globalFilter : undefined,
            pagination: enablePagination ? { pageIndex: 0, pageSize } : undefined,
        },
        enableRowSelection,
        enableSorting,
        enableGlobalFilter,
    });

    return (
        <div className={`space-y-4 ${className}`}>
            {/* Header */}
            {(title || description) && (
                <div>
                    {title && <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>}
                    {description && <p className="mt-1 text-gray-600">{description}</p>}
                </div>
            )}

            {/* Toolbar */}
            {(enableGlobalFilter || enableColumnVisibility || renderToolbarActions || enableViewToggle) && (
                <DataTableToolbar
                    table={table}
                    searchPlaceholder={searchPlaceholder}
                    enableColumnVisibility={enableColumnVisibility}
                    enableViewToggle={enableViewToggle}
                    enableRowSelection={enableRowSelection}
                    renderToolbarActions={renderToolbarActions}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    globalSearchTerm={globalSearchTerm}
                    onGlobalSearchChange={onGlobalSearchChange}
                    filteredCount={filteredCount}
                    totalCount={totalCount}
                    itemName={itemName}
                />
            )}

            {/* Table */}
            <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm">
                {data.length === 0 ? (
                    <DataTableEmptyState renderEmptyState={renderEmptyState} />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <DataTableHeader table={table} />
                            <DataTableBody
                                table={table}
                                columns={columns}
                                onRowClick={onRowClick}
                                renderRowActions={renderRowActions}
                                enableRowSelection={enableRowSelection}
                            />
                        </table>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {enablePagination && data.length > 0 && (
                <DataTablePagination
                    table={table}
                    pageSizeOptions={pageSizeOptions}
                />
            )}
        </div>
    );
}

// Export subcomponents for external use
export {
    DataTableBody, DataTableEmptyState, DataTableHeader, DataTablePagination, DataTableToolbar
};

// Helper function to create a selection column
export const createSelectionColumn = <TData,>(): ColumnDef<TData, any> => ({
    id: 'select',
    header: ({ table }) => (
        <input
            type="checkbox"
            className="border-gray-300 rounded"
            checked={table.getIsAllPageRowsSelected()}
            ref={(el) => {
                if (el) el.indeterminate = table.getIsSomePageRowsSelected();
            }}
            onChange={(e) => table.toggleAllPageRowsSelected(!!e.target.checked)}
        />
    ),
    cell: ({ row }) => (
        <input
            type="checkbox"
            className="border-gray-300 rounded"
            checked={row.getIsSelected()}
            onChange={(e) => row.toggleSelected(!!e.target.checked)}
            onClick={(e) => e.stopPropagation()}
        />
    ),
    enableSorting: false,
    enableHiding: false,
    size: 48,
});

// Helper function to create sortable column
export const createSortableColumn = <TData, TValue>(
    accessor: keyof TData,
    header: string,
    cell?: (value: TValue) => React.ReactNode
): ColumnDef<TData, TValue> => ({
    accessorKey: accessor as string,
    header,
    cell: cell ? ({ getValue }) => cell(getValue()) : undefined,
    enableSorting: true,
});

export default DataTable;
