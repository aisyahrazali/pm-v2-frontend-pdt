import {
    ArrowUpDown,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    ChevronUp,
    Download,
    Edit,
    Eye,
    FileX,
    MoreHorizontal,
    RotateCcw,
    Search,
    Trash2,
    X
} from 'lucide-react';
import React from 'react';
import { Button } from './button';
import { Checkbox } from './checkbox';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './dropdown-menu';
import { FilterRow, type FilterRowColumn } from './filter-row';
import { Input } from './input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from './select';
import { SelectionBar } from './selection-bar';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from './table';

// ====================================
// SECTION 1: PROPS & INTERFACES
// ====================================

export interface TableListingsColumn<T> {
    key: keyof T | string;
    title: string;
    sortable?: boolean;
    render?: (value: unknown, row: T) => React.ReactNode;
    width?: string;
    filterType?: 'text' | 'select' | 'none';
    filterOptions?: { value: string; label: string }[];
    filterPlaceholder?: string;
}

// ====================================
// SECTION 1.1: TYPE HELPERS & UTILITIES
// ====================================

// Type-safe render helpers
const TableRenderHelpers = {
    // Render string values safely
    text: (value: unknown): string => (value as string) || '',

    // Render number values safely
    number: (value: unknown): number => (value as number) || 0,

    // Render boolean values safely
    boolean: (value: unknown): boolean => Boolean(value),

    // Render array values safely
    array: (value: unknown): unknown[] => (Array.isArray(value) ? value : []),

    // Safe string methods
    stringIncludes: (value: unknown, searchStr: string): boolean => {
        const str = value as string;
        return str?.includes?.(searchStr) || false;
    },

    stringSplit: (value: unknown, separator: string): string[] => {
        const str = value as string;
        return str?.split?.(separator) || [];
    },

    stringTrim: (value: unknown): string => {
        const str = value as string;
        return str?.trim?.() || '';
    },

    // Common render patterns
    badge: (value: unknown, getColor?: (val: string) => string) => {
        const stringValue = TableRenderHelpers.text(value);
        const colorClass = getColor ? getColor(stringValue) : 'bg-gray-100 text-gray-800 border-gray-200';
        return (
            <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${colorClass}`}>
                {stringValue}
            </span>
        );
    },

    // Currency formatter
    currency: (value: unknown, currency = 'RM') => {
        const numValue = TableRenderHelpers.number(value);
        return numValue === 0 ? 'N/A' : `${currency} ${numValue.toLocaleString()}`;
    },

    // Percentage formatter
    percentage: (value: unknown, decimals = 1) => {
        const numValue = TableRenderHelpers.number(value);
        return `${numValue.toFixed(decimals)}%`;
    }
};

export interface TableListingsFilter {
    key: string;
    label: string;
    type: 'select' | 'search';
    options?: { value: string; label: string }[];
    placeholder?: string;
    value?: string;
}

export interface SortConfig {
    key: string;
    direction: 'asc' | 'desc';
}

export interface TableListingsProps<T> {
    data: T[];
    columns: TableListingsColumn<T>[];
    onRowSelect?: (selectedRows: T[]) => void;
    onSort?: (sortConfig: SortConfig[]) => void;
    pagination?: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        itemsPerPage: number;
        onPageChange: (page: number) => void;
        onItemsPerPageChange: (items: number) => void;
    };
    actions?: {
        view?: (row: T) => void;
        edit?: (row: T) => void;
        delete?: (row: T) => void;
        download?: (row: T) => void;
        more?: (row: T) => React.ReactNode;
    };
    selectionActions?: {
        onExport?: (selectedRows: T[]) => void;
        onPrint?: (selectedRows: T[]) => void;
        onDelete?: (selectedRows: T[]) => void;
    };
    enableColumnFilters?: boolean;
    className?: string;
}

// ====================================
// SECTION 2: UTILITY COMPONENTS
// ====================================

// Status Badge Component
export function StatusBadge({
    status,
    variant = 'default'
}: {
    status: string;
    variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
}) {
    const variants = {
        default: 'bg-gray-100 text-gray-800 border-gray-200',
        success: 'bg-green-100 text-green-800 border-green-200',
        warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        error: 'bg-red-100 text-red-800 border-red-200',
        info: 'bg-blue-100 text-blue-800 border-blue-200'
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border ${variants[variant]}`}>
            {status}
        </span>
    );
}

// Simple Light Bulb Icon Component
const LightBulbIcon = () => (
    <div className="flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
        <span className="text-xs">💡</span>
    </div>
);

// ====================================
// SECTION 3: REUSABLE HOOKS & UTILITIES
// ====================================

// Sort function that handles multiple sort criteria
const useSortData = () => {
    return React.useCallback(<T,>(dataToSort: T[], sortConfigs: SortConfig[]) => {
        if (sortConfigs.length === 0) return dataToSort;

        return [...dataToSort].sort((a, b) => {
            for (const config of sortConfigs) {
                const aValue = a[config.key as keyof T];
                const bValue = b[config.key as keyof T];

                // Handle null/undefined values
                if (aValue == null && bValue == null) continue;
                if (aValue == null) return config.direction === 'asc' ? -1 : 1;
                if (bValue == null) return config.direction === 'asc' ? 1 : -1;

                // Convert to string for comparison if needed
                let comparison = 0;

                // Handle numbers
                if (typeof aValue === 'number' && typeof bValue === 'number') {
                    comparison = aValue - bValue;
                }
                // Handle strings (case insensitive)
                else {
                    const aStr = String(aValue).toLowerCase();
                    const bStr = String(bValue).toLowerCase();
                    comparison = aStr.localeCompare(bStr);
                }

                if (comparison !== 0) {
                    return config.direction === 'asc' ? comparison : -comparison;
                }
            }
            return 0;
        });
    }, []);
};

// ====================================
// SECTION 4: MAIN COMPONENT
// ====================================

export function TableListings<T extends { id: string | number }>(props: TableListingsProps<T>) {
    const {
        data,
        columns,
        onRowSelect,
        onSort,
        pagination,
        actions,
        selectionActions,
        enableColumnFilters = true,
        className = ""
    } = props;

    // ====================================
    // SECTION 5: STATE MANAGEMENT
    // ====================================

    const [selectedRows, setSelectedRows] = React.useState<Set<string | number>>(new Set());
    const [columnFilterValues, setColumnFilterValues] = React.useState<Record<string, string>>({});
    const [sortConfig, setSortConfig] = React.useState<SortConfig[]>([]);
    const [sortedData, setSortedData] = React.useState<T[]>(data);
    const [showTips, setShowTips] = React.useState<boolean>(() => {
        try {
            // Check if we've stored the user's preference in localStorage
            const tipsHidden = localStorage.getItem('tableTipsHidden');
            // Show tips if the user hasn't hidden them before
            return tipsHidden !== 'true';
        } catch {
            // In case localStorage is not available (e.g., incognito mode)
            return true;
        }
    });
    const [goToPage, setGoToPage] = React.useState<string>('');

    // ====================================
    // SECTION 6: CUSTOM HOOKS
    // ====================================

    const sortData = useSortData();

    // ====================================
    // SECTION 7: EVENT HANDLERS
    // ====================================

    // Handle column header click for sorting
    const handleSort = (columnKey: string, shiftKey: boolean) => {
        const column = columns.find(col => String(col.key) === columnKey);
        if (!column?.sortable) return;

        setSortConfig(prevConfig => {
            let newConfig: SortConfig[];

            if (shiftKey) {
                // Multi-column sort with Shift+click
                const existingIndex = prevConfig.findIndex(config => config.key === columnKey);

                if (existingIndex >= 0) {
                    // Column already in sort - toggle direction or remove
                    const existing = prevConfig[existingIndex];
                    if (existing.direction === 'asc') {
                        // Change to desc
                        newConfig = prevConfig.map((config, index) =>
                            index === existingIndex ? { ...config, direction: 'desc' as const } : config
                        );
                    } else {
                        // Remove from sort
                        newConfig = prevConfig.filter((_, index) => index !== existingIndex);
                    }
                } else {
                    // Add new column to sort
                    newConfig = [...prevConfig, { key: columnKey, direction: 'asc' }];
                }
            } else {
                // Single column sort
                const existingConfig = prevConfig.find(config => config.key === columnKey);

                if (existingConfig) {
                    if (existingConfig.direction === 'asc') {
                        newConfig = [{ key: columnKey, direction: 'desc' }];
                    } else {
                        newConfig = []; // Remove sorting
                    }
                } else {
                    newConfig = [{ key: columnKey, direction: 'asc' }];
                }
            }

            // Call onSort callback if provided
            onSort?.(newConfig);

            return newConfig;
        });
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            const allIds = new Set(sortedData.map(row => row.id));
            setSelectedRows(allIds);
            onRowSelect?.(sortedData);
        } else {
            setSelectedRows(new Set());
            onRowSelect?.([]);
        }
    };

    const handleClearSelection = () => {
        setSelectedRows(new Set());
        onRowSelect?.([]);
    };

    const handleSelectRow = (id: string | number, checked: boolean) => {
        const newSelectedRows = new Set(selectedRows);
        if (checked) {
            newSelectedRows.add(id);
        } else {
            newSelectedRows.delete(id);
        }
        setSelectedRows(newSelectedRows);

        const selectedData = sortedData.filter(row => newSelectedRows.has(row.id));
        onRowSelect?.(selectedData);
    };

    const handleColumnFilterChange = (columnKey: string, value: string) => {
        setColumnFilterValues(prev => ({ ...prev, [columnKey]: value }));
    };

    const handleClearColumnFilters = () => {
        setColumnFilterValues({});
    };

    // ====================================
    // SECTION 8: COMPUTED VALUES & UTILITIES
    // ====================================

    const isAllSelected = selectedRows.size === sortedData.length && sortedData.length > 0;
    const isIndeterminate = selectedRows.size > 0 && selectedRows.size < sortedData.length;

    const getSelectedRowsData = () => {
        return sortedData.filter(row => selectedRows.has(row.id));
    };

    // Get sort indicator for a column
    const getSortIndicator = (columnKey: string) => {
        const column = columns.find(col => String(col.key) === columnKey);
        if (!column?.sortable) return null;

        const sortIndex = sortConfig.findIndex(config => config.key === columnKey);

        if (sortIndex === -1) {
            // Default sortable icon
            return (
                <ArrowUpDown className="w-3 h-3 ml-1 text-gray-400" />
            );
        }

        const config = sortConfig[sortIndex];

        return (
            <div className="flex items-center ml-1">
                {config.direction === 'asc' ? (
                    <ChevronUp className="w-3 h-3 text-primary" />
                ) : (
                    <ChevronDown className="w-3 h-3 text-primary" />
                )}
            </div>
        );
    };

    // Convert columns to FilterRow format
    const filterRowColumns: FilterRowColumn[] = columns.map(col => ({
        key: String(col.key),
        width: col.width,
        filterType: col.filterType || 'text',
        filterOptions: col.filterOptions,
        filterPlaceholder: col.filterPlaceholder
    }));

    // ====================================
    // SECTION 9: USE EFFECTS
    // ====================================

    // Filter data based on column filter values
    const filteredData = React.useMemo(() => {
        if (!data) return [];

        return data.filter((row) => {
            return Object.entries(columnFilterValues).every(([columnKey, filterValue]) => {
                if (!filterValue || filterValue.trim() === '') return true;

                const cellValue = row[columnKey as keyof T];
                if (cellValue === null || cellValue === undefined) return false;

                const cellStr = String(cellValue).toLowerCase();
                const filterStr = String(filterValue).toLowerCase();

                // For exact match (useful for status dropdowns)
                if (filterStr === cellStr) return true;

                // For partial match (useful for text fields)
                return cellStr.includes(filterStr);
            });
        });
    }, [data, columnFilterValues]);

    // Update sorted data when filtered data or sort config changes
    React.useEffect(() => {
        const sorted = sortData(filteredData, sortConfig);
        setSortedData(sorted);
    }, [filteredData, sortConfig, sortData]);

    // ====================================
    // SECTION 10: STYLING CONFIGURATION
    // ====================================

    const tableStyles = {
        container: `bg-white border border-blue-100 rounded-lg overflow-hidden ${className}`,
        tableWrapper: {
            className: "overflow-hidden",
            style: {
                outline: 'none',
                WebkitTapHighlightColor: 'transparent'
            }
        },
        table: {
            style: {
                outline: 'none',
                WebkitTapHighlightColor: 'transparent'
            },
            tabIndex: -1,
        },
        headerRow: {
            className: "bg-gradient-to-r from-blue-50/70 via-blue-100/45 via-blue-200/30 via-blue-100/45 to-blue-50/70 border-b border-gray-200/60 pointer-events-auto"
        },
        dataRow: (index: number) => ({
            className: `border-b border-gray-100/80 hover:bg-blue-50/30 transition-all duration-200 select-none ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                }`,
            style: {
                outline: 'none',
                WebkitTapHighlightColor: 'transparent'
            },
            tabIndex: -1
        }),
        tips: {
            container: "bg-blue-50 border-b border-blue-200 px-6 py-3",
            content: "text-sm text-blue-700",
            button: "h-6 w-6 p-0 hover:bg-blue-100 text-blue-500 hover:text-blue-700"
        },
        pagination: {
            container: "flex items-center justify-between px-6 py-4 bg-gray-50/40 border-t border-gray-200/80",
            info: "text-sm text-gray-600 font-normal",
            controls: "flex items-center gap-6",
            goToPage: "w-16 h-9 text-center bg-white border-gray-300 rounded-lg text-sm",
            button: "h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        }
    };

    // ====================================
    // SECTION 11: JSX RENDERING LOGIC
    // ====================================

    // Render page numbers for pagination
    const renderPageNumbers = () => {
        if (!pagination) return null;

        const { currentPage, totalPages } = pagination;
        const pageNumbers = [];

        if (totalPages <= 7) {
            // Show all pages if 7 or fewer
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            // Show first page
            pageNumbers.push(1);

            if (currentPage > 4) {
                pageNumbers.push('...');
            }

            // Show pages around current page
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                if (!pageNumbers.includes(i)) {
                    pageNumbers.push(i);
                }
            }

            if (currentPage < totalPages - 3) {
                pageNumbers.push('...');
            }

            // Show last page
            if (!pageNumbers.includes(totalPages)) {
                pageNumbers.push(totalPages);
            }
        }

        return pageNumbers.map((page, index) => {
            if (page === '...') {
                return (
                    <span key={`ellipsis-${index}`} className="px-2 py-1 text-sm font-normal text-gray-600">
                        ...
                    </span>
                );
            }

            return (
                <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => pagination.onPageChange(page as number)}
                    className={`h-9 w-9 p-0 text-sm ${currentPage === page
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'border-gray-300 hover:bg-gray-100 text-gray-600 font-normal'
                        }`}
                >
                    {page}
                </Button>
            );
        });
    };

    // Render table header columns
    const renderTableHeaders = () => {
        return columns.map((column) => {
            const columnKey = String(column.key);
            const isColumnSorted = sortConfig.some(config => config.key === columnKey);

            return (
                <TableHead
                    key={columnKey}
                    className={`px-4 py-3.5 text-xs uppercase tracking-wide text-gray-700 font-semibold whitespace-nowrap ${column.sortable ? 'cursor-pointer transition-all duration-200 select-none sortable-header' : ''
                        } ${isColumnSorted
                            ? 'bg-blue-200/60 hover:bg-blue-300/50'
                            : column.sortable
                                ? 'hover:bg-blue-100/50'
                                : ''
                        }`}
                    style={{
                        width: column.width,
                        minWidth: column.width || '100px',
                        pointerEvents: 'auto'
                    }}
                    data-sortable={column.sortable ? 'true' : undefined}
                    onClick={column.sortable ? (e) => handleSort(columnKey, e.shiftKey) : undefined}
                    title={column.sortable ? 'Click to sort, Shift+click for multi-column sort' : undefined}
                >
                    <div className="flex items-center gap-1.5">
                        <span className="truncate">{column.title}</span>
                        {getSortIndicator(columnKey)}
                    </div>
                </TableHead>
            );
        });
    };

    // Render table data rows
    const renderTableRows = () => {
        return sortedData.map((row, index) => (
            <TableRow
                key={row.id}
                className={tableStyles.dataRow(index).className}
                style={tableStyles.dataRow(index).style}
                tabIndex={tableStyles.dataRow(index).tabIndex}
            >
                <TableCell className="py-4 text-center align-middle">
                    <div
                        className="flex items-center justify-center"
                        style={{ pointerEvents: 'auto' }}
                    >
                        <Checkbox
                            checked={selectedRows.has(row.id)}
                            onCheckedChange={(checked) => handleSelectRow(row.id, checked as boolean)}
                            style={{ pointerEvents: 'auto' }}
                            className="h-4 w-4 rounded-sm border border-blue-300 bg-white data-[state=checked]:bg-primary data-[state=checked]:border-primary hover:border-blue-400 transition-colors"
                        />
                    </div>
                </TableCell>
                {columns.map((column) => (
                    <TableCell
                        key={String(column.key)}
                        className={`px-4 py-4 text-sm leading-relaxed align-middle`}
                        style={{
                            outline: 'none',
                            WebkitTapHighlightColor: 'transparent',
                            userSelect: 'none',
                            width: column.width,
                            minWidth: column.width || '100px',
                            maxWidth: column.width || '300px'
                        }}
                        tabIndex={-1}
                    >
                        {column.render
                            ? column.render(row[column.key as keyof T], row)
                            : String(row[column.key as keyof T] || '')
                        }
                    </TableCell>
                ))}
                {(actions?.view || actions?.edit || actions?.delete || actions?.download || actions?.more) && (
                    <TableCell className="px-4 py-4 align-middle">
                        <div
                            className="flex items-center justify-center gap-1"
                            style={{ pointerEvents: 'auto' }}
                        >
                            {actions.view && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => actions.view!(row)}
                                    className="w-8 h-8 p-0 transition-all duration-200 border border-gray-300 rounded-md hover:bg-blue-100 hover:text-blue-700 hover:border-blue-300"
                                    title="View details"
                                    style={{ pointerEvents: 'auto' }}
                                >
                                    <Eye className="w-4 h-4" />
                                </Button>
                            )}
                            {actions.edit && !actions.delete && !actions.more && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => actions.edit!(row)}
                                    className="w-8 h-8 p-0 transition-all duration-200 rounded-md hover:bg-gray-100 hover:text-gray-700"
                                    title="Edit"
                                    style={{ pointerEvents: 'auto' }}
                                >
                                    <Edit className="w-4 h-4" />
                                </Button>
                            )}
                            {(actions.edit && (actions.delete || actions.more)) && (
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="w-8 h-8 p-0 transition-all duration-200 rounded-md hover:bg-gray-100 hover:text-gray-700"
                                            title="More options"
                                            style={{ pointerEvents: 'auto' }}
                                        >
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="min-w-[140px]">
                                        {actions.edit && (
                                            <DropdownMenuItem onClick={() => actions.edit!(row)}>
                                                <Edit className="w-4 h-4 mr-2" />
                                                Edit
                                            </DropdownMenuItem>
                                        )}
                                        {actions.more && actions.more(row)}
                                        {(actions.edit || actions.more) && actions.delete && <DropdownMenuSeparator />}
                                        {actions.delete && (
                                            <DropdownMenuItem
                                                onClick={() => actions.delete!(row)}
                                                className="text-red-600 focus:text-red-600 hover:text-red-600"
                                            >
                                                <Trash2 className="w-4 h-4 mr-2 text-red-600" />
                                                Delete
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            )}
                            {actions.download && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => actions.download!(row)}
                                    className="w-8 h-8 p-0 transition-all duration-200 border border-gray-300 rounded-md hover:bg-green-100 hover:text-green-700 hover:border-green-300"
                                    title="Download"
                                    style={{ pointerEvents: 'auto' }}
                                >
                                    <Download className="w-4 h-4" />
                                </Button>
                            )}
                        </div>
                    </TableCell>
                )}
            </TableRow>
        ));
    };

    // ====================================
    // SECTION 12: MAIN RENDER
    // ====================================

    return (
        <div className={tableStyles.container}>
            {/* Selection Bar Section */}
            <SelectionBar
                selectedCount={selectedRows.size}
                onClearSelection={handleClearSelection}
                onExport={selectionActions?.onExport ? () => selectionActions.onExport!(getSelectedRowsData()) : undefined}
                onPrint={selectionActions?.onPrint ? () => selectionActions.onPrint!(getSelectedRowsData()) : undefined}
                onDelete={selectionActions?.onDelete ? () => selectionActions.onDelete!(getSelectedRowsData()) : undefined}
            />

            {/* User Tips Section */}
            {showTips && (
                <div className={tableStyles.tips.container}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <LightBulbIcon />
                            <p className={tableStyles.tips.content}>
                                <strong>Tips:</strong> Click column headers to sort • Hold Shift + click to add secondary sorts • Use filter row below headers for column-specific filtering • Select rows for bulk actions
                            </p>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                // Hide tips and save preference to localStorage
                                setShowTips(false);
                                try {
                                    localStorage.setItem('tableTipsHidden', 'true');
                                } catch {
                                    // Silently fail if localStorage is not available
                                }
                            }}
                            className={tableStyles.tips.button}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            )}

            {/* Table Section */}
            <div className="w-full overflow-x-auto">
                <div
                    className={tableStyles.tableWrapper.className}
                    style={tableStyles.tableWrapper.style}
                >
                    <Table
                        style={tableStyles.table.style}
                        tabIndex={tableStyles.table.tabIndex}
                        onFocus={(e) => e.preventDefault()}
                        className="min-w-full"
                    >
                        <TableHeader style={{ pointerEvents: 'auto' }}>
                            <TableRow
                                className={tableStyles.headerRow.className}
                            >
                                <TableHead className="w-12 py-4 text-center align-middle">
                                    <div
                                        className="flex items-center justify-center"
                                        style={{ pointerEvents: 'auto' }}
                                    >
                                        <Checkbox
                                            checked={isAllSelected || isIndeterminate}
                                            onCheckedChange={handleSelectAll}
                                            style={{ pointerEvents: 'auto' }}
                                            className={`h-4 w-4 rounded-sm border border-blue-300 bg-white data-[state=checked]:bg-primary data-[state=checked]:border-primary hover:border-blue-400 transition-colors ${isIndeterminate ? 'data-[state=checked]:bg-primary/80' : ''}`}
                                            ref={(ref) => {
                                                if (ref) {
                                                    (ref as unknown as HTMLInputElement).indeterminate = isIndeterminate;
                                                }
                                            }}
                                        />
                                    </div>
                                </TableHead>
                                {renderTableHeaders()}

                                {(actions?.view || actions?.edit || actions?.delete || actions?.download || actions?.more) && (
                                    <TableHead className="w-24 px-4 py-3.5 text-xs uppercase tracking-wide text-gray-700 font-semibold text-center">
                                        Actions
                                    </TableHead>
                                )}
                            </TableRow>

                            {/* Filter Row */}
                            {enableColumnFilters && (
                                <FilterRow
                                    columns={filterRowColumns}
                                    filterValues={columnFilterValues}
                                    onFilterChange={handleColumnFilterChange}
                                    onClearFilters={handleClearColumnFilters}
                                    hasActions={!!(actions?.view || actions?.edit || actions?.delete || actions?.download || actions?.more)}
                                />
                            )}
                        </TableHeader>
                        <TableBody>
                            {sortedData.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={columns.length + (actions?.view || actions?.edit || actions?.delete || actions?.download || actions?.more ? 2 : 1)} className="p-0 border-0">
                                        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                                            <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gray-100 rounded-full">
                                                {Object.values(columnFilterValues).some(value => value && value.trim() !== '') ? (
                                                    <Search className="w-8 h-8 text-gray-400" />
                                                ) : (
                                                    <FileX className="w-8 h-8 text-gray-400" />
                                                )}
                                            </div>
                                            <h3 className="mb-2 text-lg font-semibold text-gray-900">
                                                {Object.values(columnFilterValues).some(value => value && value.trim() !== '') ? 'No results found' : 'No data available'}
                                            </h3>
                                            <p className="max-w-md mb-6 text-gray-600">
                                                {Object.values(columnFilterValues).some(value => value && value.trim() !== '')
                                                    ? 'No items match your current search criteria. Try adjusting your filters or search terms.'
                                                    : 'There are currently no items to display. Data may be loading or no records exist yet.'
                                                }
                                            </p>
                                            {Object.values(columnFilterValues).some(value => value && value.trim() !== '') && (
                                                <Button
                                                    onClick={handleClearColumnFilters}
                                                    variant="outline"
                                                    className="flex items-center gap-2"
                                                >
                                                    <RotateCcw className="w-4 h-4" />
                                                    Clear all filters
                                                </Button>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                renderTableRows()
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* Pagination Section */}
            {pagination && (
                <div className={tableStyles.pagination.container}>
                    {/* Top row - Info and Sort controls */}
                    <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4">
                        <div className={tableStyles.pagination.info}>
                            <span>Showing </span>
                            <span>
                                {sortedData.length === 0 ? 0 : ((pagination.currentPage - 1) * pagination.itemsPerPage) + 1}
                            </span>
                            <span> to </span>
                            <span>
                                {Math.min(pagination.currentPage * pagination.itemsPerPage, sortedData.length)}
                            </span>
                            <span> of </span>
                            <span>{sortedData.length.toLocaleString()}</span>
                            <span> entries</span>
                            {Object.values(columnFilterValues).some(value => value && value.trim() !== '') && (
                                <span className="ml-2 text-gray-500">
                                    (filtered from {pagination.totalItems.toLocaleString()} total)
                                </span>
                            )}
                        </div>
                        {sortConfig.length > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">
                                    Sorted by: {sortConfig.map(config => `${config.key} (${config.direction})`).join(', ')}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setSortConfig([])}
                                    className="px-2 text-xs text-gray-600 h-7"
                                >
                                    <RotateCcw className="w-3 h-3 mr-1" />
                                    Clear
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Bottom row - Pagination controls */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-3 lg:mt-0">
                        {/* Items per page - Left on desktop, top on mobile */}
                        <div className="flex items-center gap-2 order-1 sm:order-1">
                            <span className="text-sm text-gray-600 whitespace-nowrap">Items per page:</span>
                            <Select
                                value={pagination.itemsPerPage.toString()}
                                onValueChange={(value) => pagination.onItemsPerPageChange(parseInt(value))}
                            >
                                <SelectTrigger className="w-20 h-9">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="10">10</SelectItem>
                                    <SelectItem value="25">25</SelectItem>
                                    <SelectItem value="50">50</SelectItem>
                                    <SelectItem value="100">100</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Navigation buttons - Center on desktop, middle on mobile */}
                        <div className="flex items-center justify-center gap-1 order-3 sm:order-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => pagination.onPageChange(1)}
                                disabled={pagination.currentPage === 1}
                                className={tableStyles.pagination.button}
                                title="First page"
                            >
                                <ChevronsLeft className="w-4 h-4" />
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
                                disabled={pagination.currentPage === 1}
                                className={tableStyles.pagination.button}
                                title="Previous page"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </Button>

                            {renderPageNumbers()}

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
                                disabled={pagination.currentPage === pagination.totalPages}
                                className={tableStyles.pagination.button}
                                title="Next page"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => pagination.onPageChange(pagination.totalPages)}
                                disabled={pagination.currentPage === pagination.totalPages}
                                className={tableStyles.pagination.button}
                                title="Last page"
                            >
                                <ChevronsRight className="w-4 h-4" />
                            </Button>
                        </div>

                        {/* Go to page - Right on desktop, bottom on mobile */}
                        <div className="flex items-center gap-2 order-2 sm:order-3">
                            <span className="text-sm text-gray-600 whitespace-nowrap">Go to:</span>
                            <Input
                                type="number"
                                min="1"
                                max={pagination.totalPages}
                                value={goToPage}
                                onChange={(e) => setGoToPage(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        const page = parseInt(goToPage);
                                        if (page >= 1 && page <= pagination.totalPages) {
                                            pagination.onPageChange(page);
                                            setGoToPage('');
                                        }
                                    }
                                }}
                                className={tableStyles.pagination.goToPage}
                                placeholder="Page"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Export helpers separately to avoid Fast Refresh warning
export { TableRenderHelpers };
