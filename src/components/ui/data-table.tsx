import type {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
} from "@tanstack/react-table";
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal, RotateCcw, Search, X } from "lucide-react";
import * as React from "react";

import { Button } from "./button";
import { Card, CardContent } from "./card";
import { Checkbox } from "./checkbox";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./dropdown-menu";
import { Input } from "./input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./select";
import { SelectionBar } from "./selection-bar";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "./table";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    onRowSelectionChange?: (selectedRows: TData[]) => void;
    searchKey?: string;
    searchPlaceholder?: string;
    enableRowSelection?: boolean;
    enableColumnFilters?: boolean;
    enablePagination?: boolean;
    pageSize?: number;
    onPageSizeChange?: (pageSize: number) => void;
    enableFilterRow?: boolean;
    // Selection Bar props
    selectedRows?: TData[];
    onClearSelection?: () => void;
    onExport?: () => void;
    onPrint?: () => void;
    onDelete?: () => void;
    // Global search enhancement props
    globalSearchTerm?: string;
    onGlobalSearchChange?: (value: string) => void;
    filteredCount?: number;
    totalCount?: number;
    itemName?: string;
}

// Enhanced Tips Component with Auto-dismiss Progress Bar
const EnhancedTips: React.FC = () => {
    const [isVisible] = React.useState(true);
    const [showContent, setShowContent] = React.useState(true);
    const [progress, setProgress] = React.useState(100);
    const [isAutoDismissed, setIsAutoDismissed] = React.useState(false);

    React.useEffect(() => {
        if (showContent && !isAutoDismissed) {
            const timer = setInterval(() => {
                setProgress((prev) => {
                    if (prev <= 0) {
                        clearInterval(timer);
                        setShowContent(false);
                        setIsAutoDismissed(true);
                        return 0;
                    }
                    return prev - (100 / 150); // 15 seconds = 150 steps
                });
            }, 100);

            return () => clearInterval(timer);
        }
    }, [showContent, isAutoDismissed]);

    const toggleTips = () => {
        if (showContent) {
            setShowContent(false);
        } else {
            setShowContent(true);
            setProgress(100);
            setIsAutoDismissed(false);
        }
    };

    const handleClose = () => {
        setShowContent(false);
        setIsAutoDismissed(true);
    };

    // Acknowledge unused function
    void handleClose;

    if (!isVisible) return null;

    return (
        <div className="border-b border-blue-200 bg-blue-50 px-4 py-3 transition-all duration-300">
            <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                    <button
                        onClick={toggleTips}
                        className="mt-0.5 p-1 rounded-full hover:bg-blue-100 transition-colors duration-200 flex-shrink-0"
                        aria-label={showContent ? "Hide tips" : "Show tips"}
                    >
                        {/* <Lightbulb className="h-4 w-4 text-blue-600" /> */}
                        <span>💡</span>
                    </button>

                    {showContent && (
                        <div
                            className="flex-1"
                            style={{
                                animation: 'fadeIn 0.3s ease-in-out'
                            }}
                        >
                            <p className="text-blue-800 text-sm font-small mb-2">
                                <strong>Tips:</strong> Click column headers to sort • Hold Shift + click to add secondary sorts • Use filter row below headers for column-specific filtering • Select rows for bulk actions
                            </p>

                            {/* Progress Bar */}
                            <div className="mt-3 mb-0">
                                <div className="w-full bg-blue-200 rounded-full h-1">
                                    <div
                                        className="bg-blue-500 h-1 rounded-full transition-all duration-100 ease-linear"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                                {/* <p className="text-blue-600 text-xs mt-1 opacity-75">
                                    Auto-dismiss in {Math.ceil(progress / (100 / 15))} seconds
                                </p> */}
                            </div>
                        </div>
                    )}
                </div>

                {/* {showContent && (
                    <button
                        onClick={handleClose}
                        className="ml-3 p-1 rounded-full hover:bg-blue-100 transition-colors duration-200 flex-shrink-0"
                        aria-label="Close tips"
                    >
                        <X className="h-4 w-4 text-blue-600" />
                    </button>
                )} */}
            </div>
        </div>
    );
};

export function DataTable<TData, TValue>({
    columns,
    data,
    onRowSelectionChange,
    searchKey,
    searchPlaceholder = "Search...",
    enableRowSelection = true,
    enableColumnFilters = true,
    enablePagination = true,
    pageSize = 10,
    onPageSizeChange,
    enableFilterRow = false,
    // Selection Bar props
    selectedRows = [],
    onClearSelection,
    onExport,
    onPrint,
    onDelete,
    // Global search enhancement props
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

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: (updater) => {
            setRowSelection(updater);

            // Call the parent callback only when row selection changes
            if (onRowSelectionChange) {
                // We need to calculate the new selection state
                const newRowSelection = typeof updater === 'function' ? updater(rowSelection) : updater;
                const selectedRowIds = Object.keys(newRowSelection).filter(key => newRowSelection[key]);
                const selectedRows = data.filter((_, index) => selectedRowIds.includes(index.toString()));
                onRowSelectionChange(selectedRows);
            }
        },
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
        initialState: {
            pagination: {
                pageSize: pageSize,
            },
        },
    });

    return (
        <div className="w-full space-y-4">
            {/* Search and Filters Card */}
            <Card className="border border-blue-100">
                <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                            <Input
                                placeholder={searchPlaceholder}
                                value={globalSearchTerm !== undefined ? globalSearchTerm : (searchKey ? (table.getColumn(searchKey)?.getFilterValue() as string) ?? "" : "")}
                                onChange={(event) => {
                                    if (onGlobalSearchChange) {
                                        onGlobalSearchChange(event.target.value);
                                    } else if (searchKey) {
                                        table.getColumn(searchKey)?.setFilterValue(event.target.value);
                                    }
                                }}
                                className="h-10 bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 pl-10 pr-10 placeholder:text-gray-500"
                            />
                            {((globalSearchTerm !== undefined && globalSearchTerm) || (searchKey && (table.getColumn(searchKey)?.getFilterValue() as string))) && (
                                <button
                                    onClick={() => {
                                        if (onGlobalSearchChange) {
                                            onGlobalSearchChange('');
                                        } else if (searchKey) {
                                            table.getColumn(searchKey)?.setFilterValue('');
                                        }
                                    }}
                                    className="absolute p-0 text-gray-400 -translate-y-1/2 right-2 top-1/2 h-6 w-6 hover:bg-gray-100 hover:text-gray-600 rounded transition-colors"
                                    title="Clear search"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>

                        {/* Count Display */}
                        <div className="text-sm text-gray-600">
                            {(globalSearchTerm || (searchKey && (table.getColumn(searchKey)?.getFilterValue() as string))) && filteredCount !== undefined && totalCount !== undefined ? (
                                <span>
                                    Found <span className="font-medium">{filteredCount}</span> of <span className="font-medium">{totalCount}</span> {itemName}
                                </span>
                            ) : totalCount !== undefined ? (
                                <span>
                                    <span className="font-medium">{totalCount}</span> {itemName} total
                                </span>
                            ) : (
                                <span>
                                    {(globalSearchTerm || (searchKey && (table.getColumn(searchKey)?.getFilterValue() as string))) ? 'Filtered results' : 'All items'}
                                </span>
                            )}
                        </div>

                        {/* Clear Button */}
                        {((globalSearchTerm !== undefined && globalSearchTerm) || (searchKey && (table.getColumn(searchKey)?.getFilterValue() as string))) && (
                            <button
                                onClick={() => {
                                    if (onGlobalSearchChange) {
                                        onGlobalSearchChange('');
                                    } else if (searchKey) {
                                        table.getColumn(searchKey)?.setFilterValue('');
                                    }
                                }}
                                className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <RotateCcw className="h-4 w-4" />
                                Clear
                            </button>
                        )}

                        {/* Right side: Column visibility dropdown */}
                        <div className="ml-auto">
                            {enableColumnFilters && (
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="h-10 border-gray-300 whitespace-nowrap">
                                            Columns <ChevronDown className="ml-2 h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-[200px]">
                                        {table
                                            .getAllColumns()
                                            .filter((column) => column.getCanHide())
                                            .map((column) => {
                                                return (
                                                    <DropdownMenuCheckboxItem
                                                        key={column.id}
                                                        className="capitalize"
                                                        checked={column.getIsVisible()}
                                                        onCheckedChange={(value) =>
                                                            column.toggleVisibility(!!value)
                                                        }
                                                    >
                                                        {column.id}
                                                    </DropdownMenuCheckboxItem>
                                                );
                                            })}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Table */}
            <div className="bg-white rounded-lg border border-blue-100 overflow-hidden">
                {/* Selection Bar */}
                {selectedRows && selectedRows.length > 0 && onClearSelection && (
                    <SelectionBar
                        selectedCount={selectedRows.length}
                        onClearSelection={onClearSelection}
                        onExport={onExport}
                        onPrint={onPrint}
                        onDelete={onDelete}
                    />
                )}

                {/* Enhanced Tips Component */}
                <EnhancedTips />

                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {/* Filter Row */}
                        {enableFilterRow && (
                            <TableRow className="bg-gradient-to-r from-blue-50/40 via-blue-100/25 to-blue-50/40 border-b border-gray-200/60 hover:bg-gradient-to-r hover:from-blue-50/40 hover:via-blue-100/25 hover:to-blue-50/40">
                                {table.getHeaderGroups()[0]?.headers.map((header) => (
                                    <TableCell key={`filter-${header.id}`} className="p-3">
                                        {header.column.id === "select" ? (
                                            // Empty cell for select column - centered
                                            <div className="flex items-center justify-center">
                                                <div className="w-5" />
                                            </div>
                                        ) : header.column.id === "actions" ? (
                                            // Clear filters button for actions column
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => {
                                                    table.resetColumnFilters();
                                                }}
                                                className="h-8 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md px-2"
                                                title="Clear all filters"
                                            >
                                                Clear
                                            </Button>
                                        ) : header.column.getCanFilter() ? (
                                            // Filter input based on column type
                                            <div className="relative">
                                                {(() => {
                                                    const columnMeta = header.column.columnDef.meta as any;
                                                    const filterType = columnMeta?.filterType;
                                                    const filterOptions = columnMeta?.filterOptions;

                                                    if (filterType === 'select' && filterOptions) {
                                                        return (
                                                            <Select
                                                                value={(header.column.getFilterValue() as string) || "all"}
                                                                onValueChange={(value) =>
                                                                    header.column.setFilterValue(value === "all" ? "" : value)
                                                                }
                                                            >
                                                                <SelectTrigger className="h-8 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200">
                                                                    <SelectValue placeholder={columnMeta?.filterPlaceholder || "All"} />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="all">All</SelectItem>
                                                                    {filterOptions.map((option: any) => (
                                                                        <SelectItem key={option.value} value={option.value}>
                                                                            {option.label}
                                                                        </SelectItem>
                                                                    ))}
                                                                </SelectContent>
                                                            </Select>
                                                        );
                                                    } else {
                                                        return (
                                                            <Input
                                                                type="text"
                                                                placeholder={columnMeta?.filterPlaceholder || "Filter..."}
                                                                value={(header.column.getFilterValue() as string) || ""}
                                                                onChange={(e) => header.column.setFilterValue(e.target.value)}
                                                                className="h-8 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200"
                                                            />
                                                        );
                                                    }
                                                })()}
                                                {(header.column.getFilterValue() as string) && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => header.column.setFilterValue("")}
                                                        className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                                                        title="Clear filter"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </Button>
                                                )}
                                            </div>
                                        ) : (
                                            // Empty cell for non-filterable columns
                                            <div />
                                        )}
                                    </TableCell>
                                ))}
                            </TableRow>
                        )}
                        {/* Data Rows */}
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            {enablePagination && (
                <div className="bg-white border-t border-gray-200/60 px-6 py-4">
                    <div className="flex items-center justify-between">
                        {/* Left side: Entries info and row selection info */}
                        <div className="flex items-center gap-4">
                            <div className="text-sm text-gray-600 font-normal">
                                Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{" "}
                                {Math.min(
                                    (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                                    table.getFilteredRowModel().rows.length
                                )} of {table.getFilteredRowModel().rows.length} entries
                            </div>
                            {enableRowSelection && table.getFilteredSelectedRowModel().rows.length > 0 && (
                                <div className="text-sm text-gray-600 font-normal">
                                    ({table.getFilteredSelectedRowModel().rows.length} selected)
                                </div>
                            )}
                        </div>

                        {/* Center: Rows per page selector */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600 font-normal">Rows per page:</span>
                                <Select
                                    value={table.getState().pagination.pageSize.toString()}
                                    onValueChange={(value) => {
                                        const newPageSize = Number(value);
                                        table.setPageSize(newPageSize);
                                        onPageSizeChange?.(newPageSize);
                                    }}
                                >
                                    <SelectTrigger className="w-20 h-9 bg-white border-gray-300 rounded-lg text-sm">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="10">10</SelectItem>
                                        <SelectItem value="20">20</SelectItem>
                                        <SelectItem value="30">30</SelectItem>
                                        <SelectItem value="40">40</SelectItem>
                                        <SelectItem value="50">50</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Go to page input */}
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600 font-normal">Go to Page:</span>
                                <Input
                                    type="number"
                                    value={table.getState().pagination.pageIndex + 1}
                                    onChange={(e) => {
                                        const page = parseInt(e.target.value);
                                        if (page >= 1 && page <= table.getPageCount()) {
                                            table.setPageIndex(page - 1);
                                        }
                                    }}
                                    onFocus={(e) => e.target.select()}
                                    className="w-16 h-9 text-center bg-white border-gray-300 rounded-lg text-sm"
                                    min={1}
                                    max={table.getPageCount()}
                                />
                                <span className="text-sm text-gray-600 font-normal">
                                    of {table.getPageCount()}
                                </span>
                            </div>
                        </div>

                        {/* Right side: Navigation buttons */}
                        <div className="flex items-center gap-1">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => table.setPageIndex(0)}
                                disabled={!table.getCanPreviousPage()}
                                className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                title="First Page"
                            >
                                <ChevronsLeft className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => table.previousPage()}
                                disabled={!table.getCanPreviousPage()}
                                className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Previous Page"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>

                            {/* Page Numbers */}
                            <div className="flex items-center gap-1">
                                {Array.from({ length: Math.min(5, table.getPageCount()) }, (_, i) => {
                                    const currentPageIndex = table.getState().pagination.pageIndex;
                                    const pageNum = currentPageIndex <= 2 ? i + 1 : currentPageIndex - 1 + i;
                                    if (pageNum > table.getPageCount()) return null;

                                    return (
                                        <Button
                                            key={pageNum}
                                            variant={pageNum === currentPageIndex + 1 ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => table.setPageIndex(pageNum - 1)}
                                            className={`h-9 w-9 p-0 text-sm ${pageNum === currentPageIndex + 1
                                                ? 'bg-primary text-white hover:bg-primary/90'
                                                : 'border-gray-300 hover:bg-gray-100 text-gray-600 font-normal'
                                                }`}
                                        >
                                            {pageNum}
                                        </Button>
                                    );
                                })}
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => table.nextPage()}
                                disabled={!table.getCanNextPage()}
                                className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Next Page"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                                disabled={!table.getCanNextPage()}
                                className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Last Page"
                            >
                                <ChevronsRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Helper components for creating columns
export function createSelectColumn<TData>(): ColumnDef<TData> {
    return {
        id: "select",
        header: ({ table }) => (
            <div className="flex items-center justify-center">
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && "indeterminate")
                    }
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                />
            </div>
        ),
        cell: ({ row }) => (
            <div className="flex items-center justify-center">
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            </div>
        ),
        enableSorting: false,
        enableHiding: false,
    };
}

export function createSortableColumn<TData, TValue>(
    accessorKey: string,
    header: string
): ColumnDef<TData, TValue> {
    return {
        accessorKey,
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    {header}
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
    };
}

export function createActionsColumn<TData>(
    actions: {
        label: string;
        onClick: (row: TData) => void;
        icon?: React.ReactNode;
    }[]
): ColumnDef<TData> {
    return {
        id: "actions",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                className="h-8 px-2 text-xs font-medium"
            >
                Actions
            </Button>
        ),
        enableHiding: false,
        cell: ({ row }) => {
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <div className="flex items-center justify-center">
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4 flex items-center justify-center" />
                            </Button>
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {actions.map((action, index) => (
                            <DropdownMenuItem
                                key={index}
                                onClick={() => action.onClick(row.original)}
                            >
                                {action.icon && <span className="mr-2">{action.icon}</span>}
                                {action.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    };
}
