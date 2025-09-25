/**
 * SiteListPage.Tanstack.tsx
 * 
 * A comprehensive site management component with dual view modes (list/grid),
 * advanced filtering, searching, and CRUD operations for site data.
 * 
 * Features:
 * - TanStack Table integration for advanced table functionality
 * - Grid view with card-based layout
 * - Advanced filtering by type, properties, and status
 * - Bulk operations (delete, export)
 * - CRUD operations with drawer-based forms
 * - Pagination and search functionality
 * - Row selection and bulk actions
 * 
 * Structure:
 * - Types & Interfaces: Data models and component props
 * - Constants: Filter options and configuration
 * - Mock Data: Sample site data for demonstration
 * - Main Component: State management, effects, handlers, and rendering
 */

import type { ColumnDef } from '@tanstack/react-table';
import {
    AlertTriangle,
    Building,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Copy,
    Download,
    Edit,
    Eye,
    FileSpreadsheet,
    FileText,
    FileX,
    Grid3X3,
    List,
    MapPin,
    MoreHorizontal,
    Plus,
    RotateCcw,
    Search,
    Settings,
    Trash2,
    X
} from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';
// Components
import { ImageWithFallback } from '../../../../components/ui/ImageWithFallback';
import { SiteAddDrawer } from '../components/Site.addDrawer';
import { SiteEditDrawer } from '../components/Site.editDrawer';

// UI Components
import { Button } from '../../../../components/ui/button';
import { Checkbox } from '../../../../components/ui/checkbox';
import { DataTable, createActionsColumn, createSelectColumn } from '../../../../components/ui/data-table';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '../../../../components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../../../../components/ui/dropdown-menu';
import { Input } from '../../../../components/ui/input';
import { SearchAndFilter } from '../../../../components/ui/search_and_filter';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '../../../../components/ui/select';
import { SelectionBar } from '../../../../components/ui/selection-bar';
import { StatusBadge } from '../../../../components/ui/table-listings';
import { mockSiteData } from '../services/SiteService';
import type { Site } from '../types/Site.type';

// ==========================================
// TYPES & INTERFACES
// ==========================================



interface SiteListPageProps {
    onSiteSelect?: (siteId: string) => void;
    onPageChange?: (page: string) => void;
}

// ==========================================
// CONSTANTS & CONFIGURATION
// ==========================================

const FILTER_OPTIONS = {
    types: [
        { value: "all", label: "All Types" },
        { value: 'Residential', label: 'Residential' },
        { value: 'Commercial', label: 'Commercial' },
        { value: 'Mixed Development', label: 'Mixed Development' },
        { value: 'Industrial', label: 'Industrial' },
        { value: 'Institutional', label: 'Institutional' },
        { value: 'Township', label: 'Township' }
    ],
    properties: [
        { value: "all", label: "All Properties" },
        { value: "1-100", label: "1-100 Properties" },
        { value: "101-300", label: "101-300 Properties" },
        { value: "301-500", label: "301-500 Properties" },
        { value: "500+", label: "500+ Properties" },
    ],
    status: [
        { value: "all", label: "All Status" },
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' }
    ]
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function SiteListPage({ onSiteSelect, onPageChange }: SiteListPageProps = {}) {
    // ==========================================
    // STATE MANAGEMENT
    // ==========================================

    // Data & Filtering State
    const [filteredData, setFilteredData] = React.useState<Site[]>(mockSiteData);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [activeFilters, setActiveFilters] = React.useState<Record<string, string>>({});
    const [sortOrder, setSortOrder] = React.useState<null | 'asc' | 'desc'>(null);

    // Pagination State
    const [currentPage, setCurrentPage] = React.useState(1);
    const [itemsPerPage, setItemsPerPage] = React.useState(20);

    // UI State
    const [viewMode, setViewMode] = React.useState<'list' | 'grid'>('list');
    const [selectedRows, setSelectedRows] = React.useState<Site[]>([]);

    // Drawer/Modal State
    const [isAddSiteDrawerOpen, setIsAddSiteDrawerOpen] = React.useState(false);
    const [isEditSiteDrawerOpen, setIsEditSiteDrawerOpen] = React.useState(false);
    const [selectedSiteForEdit, setSelectedSiteForEdit] = React.useState<Site | null>(null);

    // Dialog State
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [siteToDelete, setSiteToDelete] = React.useState<Site | null>(null);
    const [isBulkDeleteDialogOpen, setIsBulkDeleteDialogOpen] = React.useState(false);
    const [sitesToBulkDelete, setSitesToBulkDelete] = React.useState<Site[]>([]);
    const [isExportDialogOpen, setIsExportDialogOpen] = React.useState(false);
    const [sitesToExport, setSitesToExport] = React.useState<Site[]>([]);

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    // Data table object
    const dataTable = {
        itemsPerPage,
        handleItemsPerPageChange: (value: number) => setItemsPerPage(value),
    };

    const updateSearch = (value: string) => {
        setSearchTerm(value);
    };

    const updateFilter = (key: string, value: string) => {
        const actualValue = value === 'all' ? '' : value;
        setActiveFilters(prev => {
            const newFilters = { ...prev };
            if (actualValue === '') {
                delete newFilters[key]; // Remove the key entirely when value is empty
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
        if (viewMode === 'grid') {
            setFilteredData(mockSiteData);
        }
        setCurrentPage(1);
    };

    // Counts - for grid view use filteredData, for table view use original data (TanStack handles filtering)
    const filteredCount = viewMode === 'grid' ? filteredData.length : mockSiteData.length;
    const totalCount = mockSiteData.length;

    // Check if filters are active - more precise check
    const hasActiveFilters = React.useMemo(() => {
        const hasSearchTerm = searchTerm.trim() !== '';
        const hasFilters = Object.entries(activeFilters).some(([, value]) => value && value.trim() !== '' && value !== 'all');
        const hasSorting = sortOrder !== null;

        return hasSearchTerm || hasFilters || hasSorting;
    }, [searchTerm, activeFilters, sortOrder]);

    // Helper function for site type colors
    const getSiteTypeColor = (type: string) => {
        switch (type) {
            case 'Residential':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Commercial':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'Mixed Development':
                return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Industrial':
                return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'Institutional':
                return 'bg-cyan-100 text-cyan-800 border-cyan-200';
            case 'Township':
                return 'bg-pink-100 text-pink-800 border-pink-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    // ==========================================
    // TABLE COLUMN DEFINITIONS
    // ==========================================

    // Action definitions for better maintainability
    const actionDefinitions = [
        {
            label: "View",
            onClick: (site: Site) => onSiteSelect?.(site.id),
            icon: <Eye className="h-4 w-4" />,
        },
        {
            label: "Edit",
            onClick: (site: Site) => handleEditSite(site),
            icon: <Edit className="h-4 w-4" />,
        },
        {
            label: "Duplicate",
            onClick: (site: Site) => handleDuplicateSite(site),
            icon: <Copy className="h-4 w-4" />,
        },
        {
            label: "Delete",
            onClick: (site: Site) => handleDeleteSite(site),
            icon: <Trash2 className="h-4 w-4 text-red-600" />,
        },
    ];

    const columns: ColumnDef<Site>[] = [
        // Select column
        createSelectColumn<Site>(),

        // Site ID Column
        {
            accessorKey: "siteId",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Site ID
                </Button>
            ),
            cell: ({ getValue }) => (
                <span className="text-gray-900 text-sm">
                    {getValue() as string}
                </span>
            ),
            size: 110,
            meta: {
                filterType: 'text',
                filterPlaceholder: 'Filter by ID...',
            },
        },

        // Site Name Column
        {
            accessorKey: "siteName",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Site Name
                </Button>
            ),
            cell: ({ getValue, row }) => (
                <div>
                    <div
                        className="font-semibold text-gray-900 text-sm leading-tight cursor-pointer hover:text-primary transition-colors"
                        onClick={() => onSiteSelect?.(row.original.id)}
                        title="Click to view site details"
                    >
                        {getValue() as string}
                    </div>
                    <div className="text-xs text-gray-500 font-medium mt-0.5">({row.original.abbreviation})</div>
                </div>
            ),
            size: 220,
            meta: {
                filterType: 'text',
                filterPlaceholder: 'Filter by name...',
            },
        },

        // Location Column
        {
            accessorKey: "address",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Location
                </Button>
            ),
            cell: ({ getValue }) => {
                const value = getValue() as string;
                // Parse Malaysian address to extract Area/District and State
                const addressParts = value.split(', ').map((part: string) => part.trim());

                // Malaysian states for identification
                const malaysianStates = [
                    'Kuala Lumpur', 'Selangor', 'Penang', 'Johor', 'Perak',
                    'Kedah', 'Kelantan', 'Terengganu', 'Pahang', 'Negeri Sembilan',
                    'Melaka', 'Perlis', 'Sabah', 'Sarawak', 'Labuan', 'Putrajaya'
                ];

                let area = '';
                let state = '';

                // Find the state in the address parts
                for (const part of addressParts) {
                    for (const stateName of malaysianStates) {
                        if (part.toLowerCase().includes(stateName.toLowerCase())) {
                            state = stateName;
                            break;
                        }
                    }
                    if (state) break;
                }

                // Special case handling for common areas
                if (value.includes('Mid Valley City')) {
                    area = 'Mid Valley City';
                    state = 'Kuala Lumpur';
                } else if (value.includes('Desa ParkCity')) {
                    area = 'Desa ParkCity';
                    state = 'Kuala Lumpur';
                } else if (value.includes('Bandar Utama')) {
                    area = 'Bandar Utama';
                    state = 'Selangor';
                } else if (value.includes('Mont Kiara')) {
                    area = 'Mont Kiara';
                    state = 'Kuala Lumpur';
                } else if (value.includes('Ara Damansara')) {
                    area = 'Ara Damansara';
                    state = 'Selangor';
                } else if (value.includes('Bukit Bintang')) {
                    area = 'Bukit Bintang';
                    state = 'Kuala Lumpur';
                } else if (state === 'Kuala Lumpur') {
                    const postalCityPart = addressParts.find((part: string) =>
                        /^\d{5}\s+kuala lumpur$/i.test(part)
                    );
                    if (postalCityPart) {
                        const postalCityIndex = addressParts.indexOf(postalCityPart);
                        if (postalCityIndex > 0) {
                            area = addressParts[postalCityIndex - 1];
                        }
                    } else {
                        area = addressParts[1] || '';
                    }
                } else if (state) {
                    const stateIndex = addressParts.findIndex((part: string) =>
                        part.toLowerCase().includes(state.toLowerCase())
                    );
                    if (stateIndex > 1) {
                        area = addressParts[stateIndex - 2] || addressParts[1] || '';
                    } else {
                        area = addressParts[1] || '';
                    }
                }

                // Clean up area name
                if (area) {
                    area = area.replace(/^(Jalan|Lebuh|Lorong)\s+/i, '');
                    area = area.replace(/\s+\d+.*$/, '');
                }

                const displayParts = [];
                if (area) displayParts.push(area);
                if (state) displayParts.push(state);

                const displayAddress = displayParts.length >= 2
                    ? displayParts.join(', ')
                    : displayParts.length === 1
                        ? displayParts[0]
                        : 'Location';

                return (
                    <span className="text-gray-700 text-sm font-medium" title={value}>
                        {displayAddress}
                    </span>
                );
            },
            size: 240,
            meta: {
                filterType: 'text',
                filterPlaceholder: 'Filter by location...',
            },
        },

        // Site Type Column
        {
            accessorKey: "siteType",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Type
                </Button>
            ),
            cell: ({ getValue }) => {
                const value = getValue() as string;
                return (
                    <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getSiteTypeColor(value)}`}>
                        {value}
                    </span>
                );
            },
            size: 150,
            meta: {
                filterType: 'select',
                filterPlaceholder: 'All Types',
                filterOptions: [
                    { value: 'Residential', label: 'Residential' },
                    { value: 'Commercial', label: 'Commercial' },
                    { value: 'Mixed Development', label: 'Mixed Development' },
                    { value: 'Industrial', label: 'Industrial' },
                    { value: 'Institutional', label: 'Institutional' },
                    { value: 'Township', label: 'Township' }
                ],
            },
        },

        // Properties Column
        {
            accessorKey: "totalProperties",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Properties
                </Button>
            ),
            cell: ({ getValue }) => (
                <span className="font-semibold text-gray-900 text-sm">{(getValue() as number).toLocaleString()}</span>
            ),
            size: 130,
            meta: {
                filterType: 'text',
                filterPlaceholder: 'Min count...',
            },
        },

        // Status Column
        {
            accessorKey: "status",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Status
                </Button>
            ),
            cell: ({ getValue }) => (
                <StatusBadge status={getValue() as string} />
            ),
            size: 130,
            meta: {
                filterType: 'select',
                filterPlaceholder: 'All Status',
                filterOptions: [
                    { value: 'Active', label: 'Active' },
                    { value: 'Inactive', label: 'Inactive' }
                ],
            },
        },

        // Actions Column
        createActionsColumn<Site>(actionDefinitions),
    ];

    const filters = [
        {
            key: 'search',
            label: 'Sites',
            type: 'search' as const,
            placeholder: 'Search sites...'
        },
        {
            key: 'siteType',
            label: 'Site Types',
            type: 'select' as const,
            options: [
                { value: 'Residential', label: 'Residential' },
                { value: 'Commercial', label: 'Commercial' },
                { value: 'Mixed Development', label: 'Mixed Development' },
                { value: 'Industrial', label: 'Industrial' },
                { value: 'Institutional', label: 'Institutional' },
                { value: 'Township', label: 'Township' }
            ]
        },
        {
            key: 'status',
            label: 'Status',
            type: 'select' as const,
            options: [
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' }
            ]
        }
    ];

    // Acknowledge unused variable
    void filters;

    // ==========================================
    // EFFECTS & DATA PROCESSING
    // ==========================================

    // Clear selections when switching view modes
    React.useEffect(() => {
        setSelectedRows([]);
    }, [viewMode]);

    // Apply filtering and sorting for grid view only (table view uses TanStack filtering)
    React.useEffect(() => {
        if (viewMode === 'grid') {
            let filtered = mockSiteData;

            // Apply search term
            if (searchTerm && searchTerm.trim() !== '') {
                filtered = filtered.filter(site =>
                    site.siteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    site.siteId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    site.address.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            // Apply type filter (siteType)
            if (activeFilters.type && activeFilters.type.trim() !== '') {
                filtered = filtered.filter(site => site.siteType === activeFilters.type);
            }

            // Apply category filter (status)
            if (activeFilters.category && activeFilters.category.trim() !== '') {
                filtered = filtered.filter(site => site.status === activeFilters.category);
            }

            // Apply column-specific filters
            if (activeFilters.siteId && activeFilters.siteId.trim() !== '') {
                filtered = filtered.filter(site =>
                    site.siteId.toLowerCase().includes(activeFilters.siteId.toLowerCase())
                );
            }

            if (activeFilters.siteName && activeFilters.siteName.trim() !== '') {
                filtered = filtered.filter(site =>
                    site.siteName.toLowerCase().includes(activeFilters.siteName.toLowerCase()) ||
                    site.abbreviation.toLowerCase().includes(activeFilters.siteName.toLowerCase())
                );
            }

            if (activeFilters.address && activeFilters.address.trim() !== '') {
                filtered = filtered.filter(site =>
                    site.address.toLowerCase().includes(activeFilters.address.toLowerCase())
                );
            }

            if (activeFilters.totalProperties && activeFilters.totalProperties.trim() !== '') {
                const minCount = parseInt(activeFilters.totalProperties);
                if (!isNaN(minCount)) {
                    filtered = filtered.filter(site => site.totalProperties >= minCount);
                }
            }

            // Apply property filter (property count ranges)
            if (activeFilters.property && activeFilters.property.trim() !== '') {
                switch (activeFilters.property) {
                    case '1-100':
                        filtered = filtered.filter(site => site.totalProperties >= 1 && site.totalProperties <= 100);
                        break;
                    case '101-300':
                        filtered = filtered.filter(site => site.totalProperties >= 101 && site.totalProperties <= 300);
                        break;
                    case '301-500':
                        filtered = filtered.filter(site => site.totalProperties >= 301 && site.totalProperties <= 500);
                        break;
                    case '500+':
                        filtered = filtered.filter(site => site.totalProperties > 500);
                        break;
                }
            }

            // Apply date range filter (for demonstration - would typically use actual creation dates)
            if (activeFilters.dateRange && activeFilters.dateRange.trim() !== '') {
                const now = new Date();
                let startDate: Date;

                switch (activeFilters.dateRange) {
                    case 'last-7-days':
                        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                        break;
                    case 'last-30-days':
                        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
                        break;
                    case 'last-90-days':
                        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
                        break;
                    case 'this-year':
                        startDate = new Date(now.getFullYear(), 0, 1);
                        break;
                    default:
                        startDate = new Date(0); // Show all if no valid range
                }

                // Acknowledge that startDate is computed but not used in filtering logic
                void startDate;

                // For demo purposes, filter by site ID (newer sites have higher IDs)
                // In a real app, you would use actual creation timestamps
                if (activeFilters.dateRange !== 'all') {
                    const mockFilterBySiteId = filtered.filter(site => {
                        const siteNumber = parseInt(site.siteId.replace('S', ''));
                        // Simulate newer sites based on ID number
                        switch (activeFilters.dateRange) {
                            case 'last-7-days':
                                return siteNumber >= 10; // S010-S012
                            case 'last-30-days':
                                return siteNumber >= 8;  // S008-S012
                            case 'last-90-days':
                                return siteNumber >= 5;  // S005-S012
                            case 'this-year':
                                return siteNumber >= 1;  // All sites
                            default:
                                return true;
                        }
                    });
                    filtered = mockFilterBySiteId;
                }
            }

            // Apply sorting
            if (sortOrder) {
                filtered = [...filtered].sort((a, b) => {
                    const comparison = a.siteName.localeCompare(b.siteName);
                    return sortOrder === 'asc' ? comparison : -comparison;
                });
            }

            setFilteredData(filtered);
            setCurrentPage(1); // Reset to first page when filtering
        } else {
            // For table view, use the original data and let TanStack Table handle filtering
            setFilteredData(mockSiteData);
        }
    }, [searchTerm, activeFilters, sortOrder, viewMode]);

    // ==========================================
    // EVENT HANDLERS
    // ==========================================

    const handleFilterChange = (filterKey: string, value: string) => {
        // Convert "all" back to empty string for internal logic
        const actualValue = value === 'all' ? '' : value;
        if (filterKey === 'search') {
            setSearchTerm(actualValue);
        } else {
            setActiveFilters(prev => ({ ...prev, [filterKey]: actualValue }));
        }
    };

    const handleSortButton = () => {
        if (sortOrder === null) {
            setSortOrder('asc');
        } else if (sortOrder === 'asc') {
            setSortOrder('desc');
        } else {
            setSortOrder(null);
        }
    };

    const handleRowSelect = React.useCallback((selectedRows: Site[]) => {
        setSelectedRows(prev => {
            // Only log if the selection actually changed
            if (JSON.stringify(prev.map(r => r.id)) !== JSON.stringify(selectedRows.map(r => r.id))) {
                console.log('Selected sites:', selectedRows);
            }
            return selectedRows;
        });
    }, []);

    const selectionActions = {
        onExport: (selectedRows: Site[]) => {
            setSitesToExport(selectedRows);
            setIsExportDialogOpen(true);
        },
        onPrint: (selectedRows: Site[]) => {
            console.log('Printing sites:', selectedRows.map(row => row.siteName));
            // Here you would implement the actual print logic
        },
        onDelete: (selectedRows: Site[]) => {
            setSitesToBulkDelete(selectedRows);
            setIsBulkDeleteDialogOpen(true);
        }
    };

    const handleEditSite = (site: Site) => {
        setSelectedSiteForEdit(site);
        setIsEditSiteDrawerOpen(true);
    };

    const handleDeleteSite = (site: Site) => {
        setSiteToDelete(site);
        setIsDeleteDialogOpen(true);
    };

    const confirmDeleteSite = () => {
        if (siteToDelete) {
            // Here you would implement the actual delete logic
            console.log('Deleting site:', siteToDelete.siteName);
            toast.success(`Site "${siteToDelete.siteName}" has been successfully deleted`);
            setIsDeleteDialogOpen(false);
            setSiteToDelete(null);
        }
    };

    const confirmBulkDeleteSites = () => {
        if (sitesToBulkDelete.length > 0) {
            // Here you would implement the actual bulk delete logic
            console.log('Bulk deleting sites:', sitesToBulkDelete.map(site => site.siteName));
            const count = sitesToBulkDelete.length;
            const siteNames = sitesToBulkDelete.map(site => site.siteName).join(', ');
            void siteNames; // Acknowledge unused variable

            if (count === 1) {
                toast.success(`Site "${sitesToBulkDelete[0].siteName}" has been successfully deleted`);
            } else {
                toast.success(`${count} sites have been successfully deleted`);
            }

            // Clear selection after deletion
            setSelectedRows([]);
            setIsBulkDeleteDialogOpen(false);
            setSitesToBulkDelete([]);
        }
    };

    const handleDuplicateSite = (site: Site) => {
        // Here you would implement the actual duplicate logic
        console.log('Duplicating site:', site.siteName);
        toast.success(`Site "${site.siteName}" has been successfully duplicated`);
    };

    // Export functions for different formats
    const exportToCSV = (data: Site[]) => {
        const headers = ['Site ID', 'Site Name', 'Abbreviation', 'Address', 'Site Type', 'Total Properties', 'Status'];
        const csvContent = [
            headers.join(','),
            ...data.map(site => [
                site.siteId,
                `"${site.siteName}"`,
                site.abbreviation,
                `"${site.address}"`,
                site.siteType,
                site.totalProperties,
                site.status
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `sites_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToExcel = (data: Site[]) => {
        // Create basic Excel-compatible TSV format
        const headers = ['Site ID', 'Site Name', 'Abbreviation', 'Address', 'Site Type', 'Total Properties', 'Status'];
        const tsvContent = [
            headers.join('\t'),
            ...data.map(site => [
                site.siteId,
                site.siteName,
                site.abbreviation,
                site.address,
                site.siteType,
                site.totalProperties,
                site.status
            ].join('\t'))
        ].join('\n');

        const blob = new Blob([tsvContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `sites_export_${new Date().toISOString().split('T')[0]}.xls`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToPDF = (data: Site[]) => {
        // Create a simple HTML table that can be styled for PDF
        const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Sites Export</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; font-size: 12px; }
          h1 { color: #2B7FFF; margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-left; }
          th { background-color: #f8fafc; font-weight: bold; }
          tr:nth-child(even) { background-color: #f9f9f9; }
          .status-active { color: #10b981; font-weight: bold; }
          .status-inactive { color: #ef4444; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>Site Management Export</h1>
        <p>Export Date: ${new Date().toLocaleDateString('en-MY', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
        <p>Total Sites: ${data.length}</p>
        <table>
          <thead>
            <tr>
              <th>Site ID</th>
              <th>Site Name</th>
              <th>Abbreviation</th>
              <th>Address</th>
              <th>Site Type</th>
              <th>Properties</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${data.map(site => `
              <tr>
                <td>${site.siteId}</td>
                <td>${site.siteName}</td>
                <td>${site.abbreviation}</td>
                <td>${site.address}</td>
                <td>${site.siteType}</td>
                <td>${site.totalProperties.toLocaleString()}</td>
                <td class="status-${site.status.toLowerCase()}">${site.status}</td>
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
        link.setAttribute('download', `sites_export_${new Date().toISOString().split('T')[0]}.html`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExport = (format: string) => {
        if (sitesToExport.length === 0) return;

        const count = sitesToExport.length;

        switch (format) {
            case 'csv':
                exportToCSV(sitesToExport);
                toast.success(`Successfully exported ${count} site${count !== 1 ? 's' : ''} to CSV format`);
                break;
            case 'excel':
                exportToExcel(sitesToExport);
                toast.success(`Successfully exported ${count} site${count !== 1 ? 's' : ''} to Excel format`);
                break;
            case 'pdf':
                exportToPDF(sitesToExport);
                toast.success(`Successfully exported ${count} site${count !== 1 ? 's' : ''} to PDF format`);
                break;
            default:
                toast.error('Invalid export format selected');
                return;
        }

        // Close dialog and clear export data
        setIsExportDialogOpen(false);
        setSitesToExport([]);
        // Clear selection after export
        setSelectedRows([]);
    };

    const actions = {
        view: (row: Site) => {
            console.log('View site:', row.siteName);
            onSiteSelect?.(row.id);
        },
        edit: (row: Site) => {
            handleEditSite(row);
        },
        duplicate: (row: Site) => {
            handleDuplicateSite(row);
        },
        delete: (row: Site) => {
            handleDeleteSite(row);
        },
        more: (row: Site) => {
            console.log('More options for:', row.siteName);
        }
    };

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    // Site images mapping
    const siteImages: Record<string, string> = {
        'S001': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center', // Pavilion Residences - Modern high-rise
        'S002': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&crop=center', // Mont Kiara Palma - Luxury residential
        'S003': 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400&h=300&fit=crop&crop=center', // Suria KLCC Mall - Shopping center
        'S004': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&crop=center', // Tropicana Grande - Mixed development
        'S005': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center', // Banyan Tree Residences - Luxury towers
        'S006': 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=400&h=300&fit=crop&crop=center', // Menara IGB Commerce - Office building
        'S007': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center', // Desa ParkCity - Residential community
        'S008': 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400&h=300&fit=crop&crop=center', // 1 Utama Shopping Centre - Mall
        'S009': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&crop=center', // Shah Alam Industrial Park - Industrial
        'S010': 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop&crop=center', // Universiti Malaya Campus - University
        'S011': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop&crop=center', // Bandar Sri Sendayan - Township
        'S012': 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=400&h=300&fit=crop&crop=center', // Hospital Kuala Lumpur - Hospital
    };

    // Grid view pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    // Handle grid card selection
    const handleCardSelection = (site: Site, checked: boolean) => {
        if (checked) {
            setSelectedRows(prev => [...prev, site]);
        } else {
            setSelectedRows(prev => prev.filter(row => row.id !== site.id));
        }
    };

    // Handle select all for grid
    const handleSelectAllGrid = (checked: boolean) => {
        if (checked) {
            setSelectedRows(paginatedData);
        } else {
            setSelectedRows([]);
        }
    };

    // Acknowledge unused functions
    void handleSortButton;
    void handleSelectAllGrid;

    // Empty results component
    const renderEmptyResults = () => {

        return (
            <div className="flex flex-col items-center justify-center py-12 px-6 text-center bg-white">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    {hasActiveFilters ? (
                        <Search className="w-8 h-8 text-gray-400" />
                    ) : (
                        <FileX className="w-8 h-8 text-gray-400" />
                    )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {hasActiveFilters ? 'No sites found' : 'No sites available'}
                </h3>
                <p className="text-gray-600 mb-6 max-w-md">
                    {hasActiveFilters
                        ? 'No sites match your current search criteria. Try adjusting your filters or search terms.'
                        : 'There are currently no sites in the system. Create your first site to get started.'
                    }
                </p>
                {hasActiveFilters ? (
                    <Button
                        onClick={clearFilters}
                        variant="outline"
                        className="flex items-center gap-2"
                    >
                        <RotateCcw className="h-4 w-4" />
                        Clear all filters
                    </Button>
                ) : (
                    <Button
                        onClick={() => setIsAddSiteDrawerOpen(true)}
                        className="flex items-center gap-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90"
                    >
                        <Plus className="h-4 w-4" />
                        Add new site
                    </Button>
                )}
            </div>
        );
    };

    // ==========================================
    // RENDER FUNCTIONS
    // ==========================================

    const renderGridView = () => {
        return (
            <div className="bg-white rounded-lg border border-blue-100 overflow-hidden">
                {/* Selection Bar */}
                {selectedRows.length > 0 && (
                    <SelectionBar
                        selectedCount={selectedRows.length}
                        onClearSelection={() => setSelectedRows([])}
                        onExport={() => selectionActions.onExport(selectedRows)}
                        onPrint={() => selectionActions.onPrint(selectedRows)}
                        onDelete={() => selectionActions.onDelete(selectedRows)}
                    />
                )}

                {/* Filter Row */}
                <div className="bg-gradient-to-r from-blue-50/40 via-blue-100/25 to-blue-50/40 border-b border-gray-200/60 px-6 py-3">
                    <div className="flex items-center gap-4">
                        {/* Left side: Checkbox and Filters */}
                        <div className="flex items-center gap-4 flex-1">
                            {/* Select All Checkbox */}
                            <div className="flex items-center">
                                <Checkbox
                                    checked={paginatedData.length > 0 && paginatedData.every(site => selectedRows.some(row => row.id === site.id))}
                                    onCheckedChange={(checked) => {
                                        if (checked) {
                                            // Add all current page items to selection
                                            const newSelections = [...selectedRows];
                                            paginatedData.forEach(site => {
                                                if (!newSelections.some(row => row.id === site.id)) {
                                                    newSelections.push(site);
                                                }
                                            });
                                            setSelectedRows(newSelections);
                                        } else {
                                            // Remove all current page items from selection
                                            const currentPageIds = paginatedData.map(site => site.id);
                                            setSelectedRows(prev => prev.filter(row => !currentPageIds.includes(row.id)));
                                        }
                                    }}
                                    className="h-5 w-5 border-gray-300"
                                    title="Select all on current page"
                                />
                            </div>

                            {/* Filters Grid */}
                            <div className="grid grid-cols-5 gap-4 flex-1">
                                {/* Site ID Filter */}
                                <div className="relative">
                                    <Input
                                        type="text"
                                        placeholder="Filter by ID..."
                                        value={activeFilters.siteId || ''}
                                        onChange={(e) => handleFilterChange('siteId', e.target.value)}
                                        className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                                    />
                                    {activeFilters.siteId && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleFilterChange('siteId', '')}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                                            title="Clear filter"
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    )}
                                </div>

                                {/* Site Name Filter */}
                                <div className="relative">
                                    <Input
                                        type="text"
                                        placeholder="Filter by name..."
                                        value={activeFilters.siteName || ''}
                                        onChange={(e) => handleFilterChange('siteName', e.target.value)}
                                        className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                                    />
                                    {activeFilters.siteName && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleFilterChange('siteName', '')}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                                            title="Clear filter"
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    )}
                                </div>

                                {/* Location Filter */}
                                <div className="relative">
                                    <Input
                                        type="text"
                                        placeholder="Filter by location..."
                                        value={activeFilters.address || ''}
                                        onChange={(e) => handleFilterChange('address', e.target.value)}
                                        className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                                    />
                                    {activeFilters.address && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleFilterChange('address', '')}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                                            title="Clear filter"
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    )}
                                </div>

                                {/* Site Type Filter */}
                                <div>
                                    <Select
                                        value={activeFilters.type || 'all'}
                                        onValueChange={(value) => handleFilterChange('type', value === 'all' ? '' : value)}
                                    >
                                        <SelectTrigger className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white">
                                            <SelectValue placeholder="All Types" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            <SelectItem value="Residential">Residential</SelectItem>
                                            <SelectItem value="Commercial">Commercial</SelectItem>
                                            <SelectItem value="Mixed Development">Mixed Development</SelectItem>
                                            <SelectItem value="Industrial">Industrial</SelectItem>
                                            <SelectItem value="Institutional">Institutional</SelectItem>
                                            <SelectItem value="Township">Township</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Status Filter */}
                                <div>
                                    <Select
                                        value={activeFilters.category || 'all'}
                                        onValueChange={(value) => handleFilterChange('category', value === 'all' ? '' : value)}
                                    >
                                        <SelectTrigger className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white">
                                            <SelectValue placeholder="All Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Status</SelectItem>
                                            <SelectItem value="Active">Active</SelectItem>
                                            <SelectItem value="Inactive">Inactive</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        {/* Right side: Clear Filters Button */}
                        <div className="flex items-center">
                            {hasActiveFilters && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={clearFilters}
                                    className="h-9 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md px-3"
                                    title="Clear all filters"
                                >
                                    Clear
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Grid Content */}
                <div className="p-6">
                    {filteredData.length === 0 ? (
                        renderEmptyResults()
                    ) : (
                        <>
                            {/* Grid Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {paginatedData.map((site) => {
                                    const isSelected = selectedRows.some(row => row.id === site.id);

                                    return (
                                        <div
                                            key={site.id}
                                            className={`relative bg-white rounded-xl border border-blue-100 overflow-hidden hover:shadow-lg transition-shadow duration-200 cursor-pointer ${isSelected ? 'ring-1 ring-primary border-primary' : ''
                                                }`}
                                        >
                                            {/* Image Container with Overlay */}
                                            <div className="relative h-48 overflow-hidden">
                                                <ImageWithFallback
                                                    src={siteImages[site.siteId] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center'}
                                                    alt={site.siteName}
                                                    className="w-full h-full object-cover"
                                                />

                                                {/* Overlay with Checkbox and Actions */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                                                    <div className="absolute top-3 left-3">
                                                        <Checkbox
                                                            checked={isSelected}
                                                            onCheckedChange={(checked) => handleCardSelection(site, !!checked)}
                                                            className="h-5 w-5 bg-white/90 border-white shadow-lg data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                                        />
                                                    </div>

                                                    <div className="absolute top-3 right-3">
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="h-8 w-8 p-0 bg-white/90 hover:bg-white shadow-lg"
                                                                >
                                                                    <MoreHorizontal className="h-4 w-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DropdownMenuItem onClick={() => actions.view(site)}>
                                                                    <Eye className="h-4 w-4 mr-2" />
                                                                    View
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => actions.edit(site)}>
                                                                    <Edit className="h-4 w-4 mr-2" />
                                                                    Edit
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => handleDuplicateSite(site)}>
                                                                    <Copy className="h-4 w-4 mr-2" />
                                                                    Duplicate
                                                                </DropdownMenuItem>
                                                                <DropdownMenuSeparator />
                                                                <DropdownMenuItem
                                                                    onClick={() => actions.delete(site)}
                                                                    className="text-red-600 focus:text-red-600 hover:text-red-600"
                                                                >
                                                                    <Trash2 className="h-4 w-4 mr-2 text-red-600" />
                                                                    Delete
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>

                                                    {/* Site Type and Status Badges - Left Side */}
                                                    <div className="absolute bottom-3 left-3 flex gap-2">
                                                        <span className={`inline-flex items-center justify-center rounded-md border px-2 py-1 text-xs font-medium ${getSiteTypeColor(site.siteType)
                                                            }`}>
                                                            {site.siteType}
                                                        </span>
                                                        <StatusBadge status={site.status} />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="p-4 space-y-3">
                                                {/* Site Name and ID */}
                                                <div
                                                    className="cursor-pointer hover:text-primary transition-colors"
                                                    onClick={() => onSiteSelect?.(site.id)}
                                                >
                                                    <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                                                        {site.siteName}
                                                    </h3>
                                                    <p className="text-sm text-gray-500 font-medium">
                                                        {site.siteId} • {site.abbreviation}
                                                    </p>
                                                </div>

                                                {/* Location */}
                                                <div className="flex items-start gap-2">
                                                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                                    <span className="text-sm text-gray-600 overflow-hidden text-ellipsis" style={{
                                                        display: '-webkit-box',
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: 'vertical'
                                                    }}>
                                                        {site.address}
                                                    </span>
                                                </div>

                                                {/* Properties Count */}
                                                <div className="flex items-center gap-2">
                                                    <Building className="h-4 w-4 text-gray-400" />
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {site.totalProperties.toLocaleString()} Properties
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                        </>
                    )}
                </div>

                {/* Grid Pagination - Positioned like filter row */}
                {filteredData.length > 0 && (
                    <div className="bg-white border-t border-gray-200/60 px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-600 font-normal">
                                Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} entries
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600 font-normal">Go to Page:</span>
                                    <Input
                                        type="number"
                                        value={currentPage}
                                        onChange={(e) => {
                                            const page = parseInt(e.target.value);
                                            if (page >= 1 && page <= totalPages) {
                                                setCurrentPage(page);
                                            }
                                        }}
                                        className="w-16 h-9 text-center bg-white border-gray-300 rounded-lg text-sm"
                                        min={1}
                                        max={totalPages}
                                    />
                                    <span className="text-sm text-gray-600 font-normal">of {totalPages}</span>
                                </div>

                                <div className="flex items-center gap-1">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentPage(1)}
                                        disabled={currentPage === 1}
                                        className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                        title="First Page"
                                    >
                                        <ChevronsLeft className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentPage(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                        title="Previous Page"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>

                                    {/* Page Numbers */}
                                    <div className="flex items-center gap-1">
                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            const pageNum = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
                                            if (pageNum > totalPages) return null;

                                            return (
                                                <Button
                                                    key={pageNum}
                                                    variant={pageNum === currentPage ? "default" : "outline"}
                                                    size="sm"
                                                    onClick={() => setCurrentPage(pageNum)}
                                                    className={`h-9 w-9 p-0 text-sm ${pageNum === currentPage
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
                                        onClick={() => setCurrentPage(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                        title="Next Page"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentPage(totalPages)}
                                        disabled={currentPage === totalPages}
                                        className="h-9 w-9 p-0 border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                        title="Last Page"
                                    >
                                        <ChevronsRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    // ==========================================
    // MAIN RENDER
    // ==========================================

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1>Site Management</h1>
                    <p className="text-muted-foreground">Manage site locations and configurations</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    {/* View Toggle */}
                    <div className="flex items-center border border-border rounded-lg overflow-hidden w-fit">
                        <Button
                            variant={viewMode === "list" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("list")}
                            className="rounded-none border-0 px-3 h-8"
                        >
                            <List className="h-4 w-4" />
                        </Button>
                        <Button
                            variant={viewMode === "grid" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("grid")}
                            className="rounded-none border-0 px-3 h-8"
                        >
                            <Grid3X3 className="h-4 w-4" />
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onPageChange?.('cost-center-configuration')}
                            className="w-fit border-gray-300"
                        >
                            <Settings className="h-4 w-4 mr-2" />
                            Cost Center
                        </Button>
                        <Button
                            size="sm"
                            className="w-fit"
                            onClick={() => setIsAddSiteDrawerOpen(true)}
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Add
                        </Button>
                    </div>
                </div>
            </div>

            {/* Filters Section - Only show for grid view, table has internal filtering */}
            {viewMode === 'grid' && (
                <SearchAndFilter
                    searchTerm={searchTerm}
                    onSearchChange={updateSearch}
                    searchPlaceholder="Search by keywords"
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
                            placeholder: "Date Range",
                        },
                        {
                            value: activeFilters.type || "all",
                            options: FILTER_OPTIONS.types,
                            onChange: (value) => updateFilter("type", value),
                            placeholder: "Type",
                        },
                    ]}
                    filteredCount={filteredCount}
                    totalCount={totalCount}
                    itemName="properties"
                    advancedFilters={{
                        itemsPerPage: {
                            value: dataTable.itemsPerPage.toString(),
                            onChange: (value) =>
                                dataTable.handleItemsPerPageChange(parseInt(value)),
                        },
                        propertyFilter: {
                            value: activeFilters.property || "all",
                            onChange: (value) => updateFilter("property", value),
                            options: FILTER_OPTIONS.properties,
                        },
                        customFilters: [
                            {
                                value: activeFilters.category || "all",
                                onChange: (value) => updateFilter("category", value),
                                options: FILTER_OPTIONS.status,
                                placeholder: "Select category",
                            },
                        ],
                    }}
                    onClearFilters={clearFilters}
                    hasActiveFilters={hasActiveFilters}
                    className="mb-4"
                />
            )}

            {/* Conditional Rendering: Table or Grid View */}
            {viewMode === 'list' ? (
                <div className="overflow-hidden">
                    <DataTable
                        columns={columns}
                        data={mockSiteData}
                        onRowSelectionChange={handleRowSelect}
                        searchKey="siteName"
                        searchPlaceholder="Search sites..."
                        enableRowSelection={true}
                        enableColumnFilters={true}
                        enablePagination={true}
                        enableFilterRow={true}
                        pageSize={itemsPerPage}
                        onPageSizeChange={setItemsPerPage}
                        selectedRows={selectedRows}
                        onClearSelection={() => setSelectedRows([])}
                        onExport={() => selectionActions.onExport(selectedRows)}
                        onPrint={() => selectionActions.onPrint(selectedRows)}
                        onDelete={() => selectionActions.onDelete(selectedRows)}
                    />
                </div>
            ) : (
                <div className="space-y-0">
                    {renderGridView()}
                </div>
            )}

            {/* Add Site Drawer */}
            <SiteAddDrawer
                isOpen={isAddSiteDrawerOpen}
                onClose={() => setIsAddSiteDrawerOpen(false)}
                size="55%"
            />

            {/* Edit Site Drawer */}
            {selectedSiteForEdit && (
                <SiteEditDrawer
                    isOpen={isEditSiteDrawerOpen}
                    onClose={() => {
                        setIsEditSiteDrawerOpen(false);
                        setSelectedSiteForEdit(null);
                    }}
                    siteData={selectedSiteForEdit}
                    size="55%"
                />
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-lg">
                    <div className="flex flex-col items-center text-center p-6">
                        {/* Orange Warning Icon */}
                        <div className="w-16 h-16 rounded-full border-2 border-orange-500 bg-orange-50 flex items-center justify-center mb-4">
                            <AlertTriangle className="w-8 h-8 text-orange-500" />
                        </div>

                        {/* Title */}
                        <DialogTitle className="text-xl font-bold text-gray-900 mb-3">
                            Confirmation
                        </DialogTitle>

                        {/* Description */}
                        <div className="text-md text-gray-600 leading-relaxed mb-6 max-w-sm">
                            This action would remove the <span className="font-semibold">{siteToDelete?.siteName}</span> from Site Management. Would you like to proceed?
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full justify-center">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsDeleteDialogOpen(false);
                                    setSiteToDelete(null);
                                }}
                                className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmDeleteSite}
                                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700"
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
                    <div className="flex flex-col items-center text-center p-6">
                        {/* Orange Warning Icon */}
                        <div className="w-16 h-16 rounded-full border-2 border-orange-500 bg-orange-50 flex items-center justify-center mb-4">
                            <AlertTriangle className="w-8 h-8 text-orange-500" />
                        </div>

                        {/* Title */}
                        <DialogTitle className="text-xl font-bold text-gray-900 mb-3">
                            Confirmation
                        </DialogTitle>

                        {/* Description */}
                        <div className="text-md text-gray-600 leading-relaxed mb-4 max-w-sm">
                            This action would remove <span className="font-semibold">{sitesToBulkDelete.length}</span> selected site{sitesToBulkDelete.length !== 1 ? 's' : ''} from Site Management. Would you like to proceed?
                        </div>

                        {/* Site List - Show up to 5 sites, then "and X more" */}
                        {sitesToBulkDelete.length > 0 && (
                            <div className="max-h-32 overflow-y-auto mb-6 w-full">
                                <div className="text-left bg-gray-50 rounded-lg p-3 border">
                                    <p className="text-sm font-medium text-gray-700 mb-2">Sites to be deleted:</p>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        {sitesToBulkDelete.slice(0, 5).map((site) => (
                                            <li key={site.id} className="flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                                                <span className="truncate">{site.siteName} ({site.siteId})</span>
                                            </li>
                                        ))}
                                        {sitesToBulkDelete.length > 5 && (
                                            <li className="flex items-center gap-2 text-gray-500 italic">
                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                                                <span>...and {sitesToBulkDelete.length - 5} more sites</span>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full justify-center">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsBulkDeleteDialogOpen(false);
                                    setSitesToBulkDelete([]);
                                }}
                                className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmBulkDeleteSites}
                                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700"
                            >
                                Delete {sitesToBulkDelete.length} Site{sitesToBulkDelete.length !== 1 ? 's' : ''}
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
                            <Download className="h-5 w-5" />
                            Export Sites
                        </DialogTitle>
                    </DialogHeader>

                    <div className="py-4">
                        <p className="text-gray-600 mb-6">
                            Choose a file format to export <span className="font-semibold">{sitesToExport.length}</span> selected site{sitesToExport.length !== 1 ? 's' : ''}:
                        </p>

                        <div className="grid grid-cols-1 gap-3">
                            {/* CSV Format */}
                            <button
                                onClick={() => handleExport('csv')}
                                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#2B7FFF] hover:bg-blue-50 transition-all duration-200 text-left group"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 group-hover:bg-green-200 transition-colors">
                                    <FileSpreadsheet className="h-5 w-5 text-green-600" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900">CSV File</h4>
                                    <p className="text-sm text-gray-500">Comma-separated values, compatible with Excel and Google Sheets</p>
                                </div>
                            </button>

                            {/* Excel Format */}
                            <button
                                onClick={() => handleExport('excel')}
                                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#2B7FFF] hover:bg-blue-50 transition-all duration-200 text-left group"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors">
                                    <FileSpreadsheet className="h-5 w-5 text-blue-600" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900">Excel File</h4>
                                    <p className="text-sm text-gray-500">Tab-separated format for Microsoft Excel</p>
                                </div>
                            </button>

                            {/* PDF Format */}
                            <button
                                onClick={() => handleExport('pdf')}
                                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#2B7FFF] hover:bg-blue-50 transition-all duration-200 text-left group"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-red-100 group-hover:bg-red-200 transition-colors">
                                    <FileText className="h-5 w-5 text-red-600" />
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
                                setSitesToExport([]);
                            }}
                            className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

// ==========================================
// END OF SITE MANAGEMENT COMPONENT
// ==========================================