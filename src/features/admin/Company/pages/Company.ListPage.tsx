/**
 * CompanyListPage.Tanstack.tsx
 * 
 * A comprehensive Company management component with dual view modes (list/grid),
 * advanced filtering, searching, and CRUD operations for Company data.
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
 * - Mock Data: Sample Company data for demonstration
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
import { CompanyAddDrawer } from '../components/Company.AddDrawer';
import { CompanyEditDrawer } from '../components/Company.EditDrawer';

// Services
import { CompanyService } from '../services/Company.Service';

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
import type { Company } from '../types/Company.Type';

// ==========================================
// TYPES & INTERFACES
// ==========================================



interface CompanyListPageProps {
    onCompanySelect?: (CompanyId: string) => void;
    onPageChange?: (page: string) => void;
}

// ==========================================
// CONSTANTS & CONFIGURATION
// ==========================================

const FILTER_OPTIONS = {
    types: [
        { value: "all", label: "All Types" },
        { value: 'BOTH', label: 'Both' },
        { value: 'RESIDENTIAL', label: 'Residential' },
        { value: 'COMMERCIAL', label: 'Commercial' }
    ],
    properties: [
        { value: "all", label: "All Properties" },
        { value: "1-100", label: "1-100 Properties" },
        { value: "101-300", label: "101-300 Properties" },
        { value: "301-500", label: "301-500 Properties" },
        { value: "500+", label: "500+ Properties" },
    ],
    project_type: [
        { value: "all", label: "All Types" },
        { value: 'BOTH', label: 'Both' },
        { value: 'RESIDENTIAL', label: 'Residential' },
        { value: 'COMMERCIAL', label: 'Commercial' }
    ]
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function CompanyListPage({ onCompanySelect, onPageChange }: CompanyListPageProps = {}) {
    // ==========================================
    // STATE MANAGEMENT
    // ==========================================

    // State Management
    const [companies, setCompanies] = React.useState<Company[]>([]);
    const [filteredData, setFilteredData] = React.useState<Company[]>([]);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [globalSearchTerm, setGlobalSearchTerm] = React.useState('');
    const [activeFilters, setActiveFilters] = React.useState<Record<string, string>>({});
    const [sortOrder, setSortOrder] = React.useState<null | 'asc' | 'desc'>(null);
    const [isLoading, setIsLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [itemsPerPage, setItemsPerPage] = React.useState(20);
    const [currentPage, setCurrentPage] = React.useState(1);

    // No duplicate declarations needed here

    // UI State
    const [viewMode, setViewMode] = React.useState<'list' | 'grid'>('list');
    const [selectedRows, setSelectedRows] = React.useState<Company[]>([]);

    // Drawer/Modal State
    const [isCompanyAddDrawerDrawerOpen, setIsCompanyAddDrawerDrawerOpen] = React.useState(false);
    const [isCompanyEditDrawerDrawerOpen, setIsCompanyEditDrawerDrawerOpen] = React.useState(false);
    const [selectedCompanyForEdit, setSelectedCompanyForEdit] = React.useState<Company | null>(null);

    // Dialog State
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [CompanyToDelete, setCompanyToDelete] = React.useState<Company | null>(null);
    const [isBulkDeleteDialogOpen, setIsBulkDeleteDialogOpen] = React.useState(false);
    const [CompanysToBulkDelete, setCompanysToBulkDelete] = React.useState<Company[]>([]);
    const [isExportDialogOpen, setIsExportDialogOpen] = React.useState(false);
    const [CompanysToExport, setCompanysToExport] = React.useState<Company[]>([]);

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    // Data table object
    const dataTable = {
        itemsPerPage,
        handleItemsPerPageChange: (value: number) => setItemsPerPage(value),
    };

    const updateGlobalSearch = (value: string) => {
        setGlobalSearchTerm(value);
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
        setGlobalSearchTerm('');
        setActiveFilters({});
        setSortOrder(null);
        if (viewMode === 'grid') {
            setFilteredData(companies);
        }
        setCurrentPage(1);
    };

    // Counts - use filteredData for both views now since we apply global search to both
    const filteredCount = filteredData.length;
    const totalCount = companies.length;

    // Check if filters are active - more precise check
    const hasActiveFilters = React.useMemo(() => {
        const hasSearchTerm = searchTerm.trim() !== '';
        const hasGlobalSearchTerm = globalSearchTerm.trim() !== '';
        const hasFilters = Object.entries(activeFilters).some(([, value]) => value && value.trim() !== '' && value !== 'all');
        const hasSorting = sortOrder !== null;

        return hasSearchTerm || hasGlobalSearchTerm || hasFilters || hasSorting;
    }, [searchTerm, globalSearchTerm, activeFilters, sortOrder]);

    // Helper function for Company type colors - removed as CompanyType doesn't exist
    // const getCompanyTypeColor = (type: string) => { ... }

    // ==========================================
    // TABLE COLUMN DEFINITIONS
    // ==========================================

    // Action definitions for better maintainability
    const actionDefinitions = [
        {
            label: "View",
            onClick: (Company: Company) => onCompanySelect?.(Company.id),
            icon: <Eye className="h-4 w-4" />,
        },
        {
            label: "Edit",
            onClick: (Company: Company) => handleCompanyEditDrawer(Company),
            icon: <Edit className="h-4 w-4" />,
        },
        {
            label: "Duplicate",
            onClick: (Company: Company) => handleDuplicateCompany(Company),
            icon: <Copy className="h-4 w-4" />,
        },
        {
            label: "Delete",
            onClick: (Company: Company) => handleDeleteCompany(Company),
            icon: <Trash2 className="h-4 w-4 text-red-600" />,
        },
    ];

    const columns: ColumnDef<Company>[] = [
        // Select column
        createSelectColumn<Company>(),

        // Company Name Column
        {
            accessorKey: "company_name",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Company Name
                </Button>
            ),
            cell: ({ getValue, row }) => (
                <div>
                    <div
                        className="font-semibold text-gray-900 text-sm leading-tight cursor-pointer hover:text-primary transition-colors"
                        onClick={() => onCompanySelect?.(row.original.id)}
                        title="Click to view Company details"
                    >
                        {getValue() as string}
                    </div>
                </div>
            ),
            size: 220,
            meta: {
                filterType: 'text',
                filterPlaceholder: 'Filter by name...',
            },
        },

        // Country ID Column
        {
            accessorKey: "country_id",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Country ID
                </Button>
            ),
            cell: ({ getValue }) => {
                const value = getValue() as number | null;
                return (
                    <span className="text-gray-700 text-sm font-medium" title={value?.toString() || 'Not set'}>
                        {value ?? 'Not set'}
                    </span>
                );
            },
            size: 120,
            meta: {
                filterType: 'text',
                filterPlaceholder: 'Filter by country ID...',
            },
        },

        // Project Type Column
        {
            accessorKey: "project_type",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs font-medium"
                >
                    Project Type
                </Button>
            ),
            cell: ({ getValue }) => {
                const value = getValue() as string;
                return (
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${value === 'BOTH'
                        ? 'bg-blue-100 text-blue-800'
                        : value === 'RESIDENTIAL'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}>
                        {value}
                    </span>
                );
            },
            size: 130,
            meta: {
                filterType: 'select',
                filterPlaceholder: 'All Types',
                filterOptions: [
                    { value: 'BOTH', label: 'Both' },
                    { value: 'RESIDENTIAL', label: 'Residential' },
                    { value: 'COMMERCIAL', label: 'Commercial' }
                ],
            },
        },

        // Actions Column
        createActionsColumn<Company>(actionDefinitions),
    ];

    const filters = [
        {
            key: 'search',
            label: 'Companys',
            type: 'search' as const,
            placeholder: 'Search Companys...'
        },
        {
            key: 'project_type',
            label: 'Project Type',
            type: 'select' as const,
            options: [
                { value: 'BOTH', label: 'Both' },
                { value: 'RESIDENTIAL', label: 'Residential' },
                { value: 'COMMERCIAL', label: 'Commercial' }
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

    // Fetch companies from the API
    React.useEffect(() => {
        const fetchCompanies = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const data = await CompanyService.getCompanies();

                setCompanies(data);
                setFilteredData(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch companies');
                console.error('Error fetching companies:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCompanies();
    }, []);

    // Apply filtering and sorting for grid view only (table view uses TanStack filtering)
    React.useEffect(() => {
        let filtered = companies;

        // Apply global search term (searches across all columns) - applies to both views
        if (globalSearchTerm && globalSearchTerm.trim() !== '') {
            const searchLower = globalSearchTerm.toLowerCase();
            filtered = filtered.filter(Company =>
                Company.company_name.toLowerCase().includes(searchLower) ||
                Company.id.toLowerCase().includes(searchLower) ||
                Company.project_type.toLowerCase().includes(searchLower) ||
                (Company.country_id?.toString() || '').includes(searchLower) ||
                (Company.timezone_id?.toString() || '').includes(searchLower) ||
                Company.createdAt.toLowerCase().includes(searchLower)
            );
        }

        if (viewMode === 'grid') {
            // Apply search term (legacy search for backward compatibility)
            if (searchTerm && searchTerm.trim() !== '') {
                filtered = filtered.filter(Company =>
                    Company.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    Company.id.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            // Apply category filter (project_type)
            if (activeFilters.category && activeFilters.category.trim() !== '') {
                filtered = filtered.filter(Company => Company.project_type === activeFilters.category);
            }

            // Apply column-specific filters
            if (activeFilters.id && activeFilters.id.trim() !== '') {
                filtered = filtered.filter(Company =>
                    Company.id.toLowerCase().includes(activeFilters.id.toLowerCase())
                );
            }

            if (activeFilters.company_name && activeFilters.company_name.trim() !== '') {
                filtered = filtered.filter(Company =>
                    Company.company_name.toLowerCase().includes(activeFilters.company_name.toLowerCase())
                );
            }

            if (activeFilters.country_id && activeFilters.country_id.trim() !== '') {
                filtered = filtered.filter(Company =>
                    Company.country_id ? Company.country_id.toString().includes(activeFilters.country_id) :
                        activeFilters.country_id.toLowerCase() === 'not set'
                );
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

                // For demo purposes, filter by Company ID (newer Companys have higher IDs)
                // In a real app, you would use actual creation timestamps
                if (activeFilters.dateRange !== 'all') {
                    const mockFilterByCompanyId = filtered.filter(Company => {
                        const CompanyNumber = parseInt(Company.id.replace('S', ''));
                        // Simulate newer Companys based on ID number
                        switch (activeFilters.dateRange) {
                            case 'last-7-days':
                                return CompanyNumber >= 10; // S010-S012
                            case 'last-30-days':
                                return CompanyNumber >= 8;  // S008-S012
                            case 'last-90-days':
                                return CompanyNumber >= 5;  // S005-S012
                            case 'this-year':
                                return CompanyNumber >= 1;  // All Companys
                            default:
                                return true;
                        }
                    });
                    filtered = mockFilterByCompanyId;
                }
            }

            // Apply sorting
            if (sortOrder) {
                filtered = [...filtered].sort((a, b) => {
                    const comparison = a.company_name.localeCompare(b.company_name);
                    return sortOrder === 'asc' ? comparison : -comparison;
                });
            }
        }

        setFilteredData(filtered);
        setCurrentPage(1); // Reset to first page when filtering
    }, [globalSearchTerm, searchTerm, activeFilters, sortOrder, viewMode]);

    // ==========================================
    // EVENT HANDLERS
    // ==========================================

    const handleCompanyAdded = async (newCompany: Company) => {
        setIsLoading(true);
        try {
            const data = await CompanyService.getCompanies();
            setCompanies(data);
            setFilteredData(data);
            toast.success(`Company "${newCompany.company_name}" has been successfully created`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to refresh companies');
            console.error('Error refreshing companies:', err);
        } finally {
            setIsLoading(false);
        }
    };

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

    const handleRowSelect = React.useCallback((selectedRows: Company[]) => {
        setSelectedRows(prev => {
            // Only log if the selection actually changed
            if (JSON.stringify(prev.map(r => r.id)) !== JSON.stringify(selectedRows.map(r => r.id))) {
                console.log('Selected Companys:', selectedRows);
            }
            return selectedRows;
        });
    }, []);

    const selectionActions = {
        onExport: (selectedRows: Company[]) => {
            setCompanysToExport(selectedRows);
            setIsExportDialogOpen(true);
        },
        onPrint: (selectedRows: Company[]) => {
            console.log('Printing Companys:', selectedRows.map(row => row.company_name));
            // Here you would implement the actual print logic
        },
        onDelete: (selectedRows: Company[]) => {
            setCompanysToBulkDelete(selectedRows);
            setIsBulkDeleteDialogOpen(true);
        }
    };

    const handleCompanyEditDrawer = (Company: Company) => {
        setSelectedCompanyForEdit(Company);
        setIsCompanyEditDrawerDrawerOpen(true);
    };

    const handleDeleteCompany = (Company: Company) => {
        setCompanyToDelete(Company);
        setIsDeleteDialogOpen(true);
    };

    const confirmDeleteCompany = () => {
        if (CompanyToDelete) {
            // Here you would implement the actual delete logic
            console.log('Deleting Company:', CompanyToDelete.company_name);
            toast.success(`Company "${CompanyToDelete.company_name}" has been successfully deleted`);
            setIsDeleteDialogOpen(false);
            setCompanyToDelete(null);
        }
    };

    const confirmBulkDeleteCompanys = () => {
        if (CompanysToBulkDelete.length > 0) {
            // Here you would implement the actual bulk delete logic
            console.log('Bulk deleting Companys:', CompanysToBulkDelete.map(Company => Company.company_name));
            const count = CompanysToBulkDelete.length;
            const CompanyNames = CompanysToBulkDelete.map(Company => Company.company_name).join(', ');
            void CompanyNames; // Acknowledge unused variable

            if (count === 1) {
                toast.success(`Company "${CompanysToBulkDelete[0].company_name}" has been successfully deleted`);
            } else {
                toast.success(`${count} Companys have been successfully deleted`);
            }

            // Clear selection after deletion
            setSelectedRows([]);
            setIsBulkDeleteDialogOpen(false);
            setCompanysToBulkDelete([]);
        }
    };

    const handleDuplicateCompany = (Company: Company) => {
        // Here you would implement the actual duplicate logic
        console.log('Duplicating Company:', Company.company_name);
        toast.success(`Company "${Company.company_name}" has been successfully duplicated`);
    };

    // Export functions for different formats
    const exportToCSV = (data: Company[]) => {
        const headers = ['Company ID', 'Company Name', 'Country ID', 'Project Type'];
        const csvContent = [
            headers.join(','),
            ...data.map(Company => [
                Company.id,
                `"${Company.company_name}"`,
                Company.country_id ?? 'Not set',
                Company.project_type
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `Companys_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToExcel = (data: Company[]) => {
        // Create basic Excel-compatible TSV format
        const headers = ['Company ID', 'Company Name', 'Country ID', 'Project Type'];
        const tsvContent = [
            headers.join('\t'),
            ...data.map(Company => [
                Company.id,
                Company.company_name,
                Company.country_id ?? 'Not set',
                Company.project_type
            ].join('\t'))
        ].join('\n');

        const blob = new Blob([tsvContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `Companys_export_${new Date().toISOString().split('T')[0]}.xls`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToPDF = (data: Company[]) => {
        // Create a simple HTML table that can be styled for PDF
        const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Companys Export</title>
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
        <h1>Company Management Export</h1>
        <p>Export Date: ${new Date().toLocaleDateString('en-MY', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
        <p>Total Companys: ${data.length}</p>
        <table>
          <thead>
            <tr>
              <th>Company ID</th>
              <th>Company Name</th>
              <th>Country ID</th>
              <th>Project Type</th>
            </tr>
          </thead>
          <tbody>
            ${data.map(Company => `
              <tr>
                <td>${Company.id}</td>
                <td>${Company.company_name}</td>
                <td>${Company.country_id ?? 'Not set'}</td>
                <td class="project-type-${Company.project_type.toLowerCase()}">${Company.project_type}</td>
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
        link.setAttribute('download', `Companys_export_${new Date().toISOString().split('T')[0]}.html`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExport = (format: string) => {
        if (CompanysToExport.length === 0) return;

        const count = CompanysToExport.length;

        switch (format) {
            case 'csv':
                exportToCSV(CompanysToExport);
                toast.success(`Successfully exported ${count} Company${count !== 1 ? 's' : ''} to CSV format`);
                break;
            case 'excel':
                exportToExcel(CompanysToExport);
                toast.success(`Successfully exported ${count} Company${count !== 1 ? 's' : ''} to Excel format`);
                break;
            case 'pdf':
                exportToPDF(CompanysToExport);
                toast.success(`Successfully exported ${count} Company${count !== 1 ? 's' : ''} to PDF format`);
                break;
            default:
                toast.error('Invalid export format selected');
                return;
        }

        // Close dialog and clear export data
        setIsExportDialogOpen(false);
        setCompanysToExport([]);
        // Clear selection after export
        setSelectedRows([]);
    };

    const actions = {
        view: (row: Company) => {
            console.log('View Company:', row.company_name);
            onCompanySelect?.(row.id);
        },
        edit: (row: Company) => {
            handleCompanyEditDrawer(row);
        },
        duplicate: (row: Company) => {
            handleDuplicateCompany(row);
        },
        delete: (row: Company) => {
            handleDeleteCompany(row);
        },
        more: (row: Company) => {
            console.log('More options for:', row.company_name);
        }
    };

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    // Company images mapping
    const CompanyImages: Record<string, string> = {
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

    // Grid view pagination calculations
    const paginatedData = React.useMemo(() => {
        if (!Array.isArray(filteredData)) return [];
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return filteredData.slice(start, end);
    }, [filteredData, currentPage, itemsPerPage]);

    // Handle grid card selection
    const handleCardSelection = (Company: Company, checked: boolean) => {
        if (checked) {
            setSelectedRows(prev => [...prev, Company]);
        } else {
            setSelectedRows(prev => prev.filter(row => row.id !== Company.id));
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
                    {hasActiveFilters ? 'No Companys found' : 'No Companys available'}
                </h3>
                <p className="text-gray-600 mb-6 max-w-md">
                    {hasActiveFilters
                        ? 'No Companys match your current search criteria. Try adjusting your filters or search terms.'
                        : 'There are currently no Companys in the system. Create your first Company to get started.'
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
                        onClick={() => setIsCompanyAddDrawerDrawerOpen(true)}
                        className="flex items-center gap-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90"
                    >
                        <Plus className="h-4 w-4" />
                        Add new Company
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
                                    checked={paginatedData.length > 0 && paginatedData.every(Company => selectedRows.some(row => row.id === Company.id))}
                                    onCheckedChange={(checked) => {
                                        if (checked) {
                                            // Add all current page items to selection
                                            const newSelections = [...selectedRows];
                                            paginatedData.forEach(Company => {
                                                if (!newSelections.some(row => row.id === Company.id)) {
                                                    newSelections.push(Company);
                                                }
                                            });
                                            setSelectedRows(newSelections);
                                        } else {
                                            // Remove all current page items from selection
                                            const currentPageIds = paginatedData.map(Company => Company.id);
                                            setSelectedRows(prev => prev.filter(row => !currentPageIds.includes(row.id)));
                                        }
                                    }}
                                    className="h-5 w-5 border-gray-300"
                                    title="Select all on current page"
                                />
                            </div>

                            {/* Filters Grid */}
                            <div className="grid grid-cols-5 gap-4 flex-1">
                                {/* Company ID Filter */}
                                <div className="relative">
                                    <Input
                                        type="text"
                                        placeholder="Filter by ID..."
                                        value={activeFilters.id || ''}
                                        onChange={(e) => handleFilterChange('id', e.target.value)}
                                        className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                                    />
                                    {activeFilters.id && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleFilterChange('id', '')}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                                            title="Clear filter"
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    )}
                                </div>

                                {/* Company Name Filter */}
                                <div className="relative">
                                    <Input
                                        type="text"
                                        placeholder="Filter by name..."
                                        value={activeFilters.company_name || ''}
                                        onChange={(e) => handleFilterChange('company_name', e.target.value)}
                                        className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                                    />
                                    {activeFilters.company_name && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleFilterChange('company_name', '')}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                                            title="Clear filter"
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    )}
                                </div>

                                {/* Country ID Filter */}
                                <div className="relative">
                                    <Input
                                        type="text"
                                        placeholder="Filter by country ID..."
                                        value={activeFilters.country_id || ''}
                                        onChange={(e) => handleFilterChange('country_id', e.target.value)}
                                        className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                                    />
                                    {activeFilters.country_id && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleFilterChange('country_id', '')}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                                            title="Clear filter"
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    )}
                                </div>

                                {/* Project Type Filter */}
                                <div>
                                    <Select
                                        value={activeFilters.project_type || 'all'}
                                        onValueChange={(value) => handleFilterChange('project_type', value === 'all' ? '' : value)}
                                    >
                                        <SelectTrigger className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white">
                                            <SelectValue placeholder="All Types" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            <SelectItem value="BOTH">Both</SelectItem>
                                            <SelectItem value="RESIDENTIAL">Residential</SelectItem>
                                            <SelectItem value="COMMERCIAL">Commercial</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Project Type Filter 2 */}
                                <div>
                                    <Select
                                        value={activeFilters.category || 'all'}
                                        onValueChange={(value) => handleFilterChange('category', value === 'all' ? '' : value)}
                                    >
                                        <SelectTrigger className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white">
                                            <SelectValue placeholder="All Types" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            <SelectItem value="BOTH">Both</SelectItem>
                                            <SelectItem value="RESIDENTIAL">Residential</SelectItem>
                                            <SelectItem value="COMMERCIAL">Commercial</SelectItem>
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
                                {paginatedData.map((Company) => {
                                    const isSelected = selectedRows.some(row => row.id === Company.id);

                                    return (
                                        <div
                                            key={Company.id}
                                            className={`relative bg-white rounded-xl border border-blue-100 overflow-hidden hover:shadow-lg transition-shadow duration-200 cursor-pointer ${isSelected ? 'ring-1 ring-primary border-primary' : ''
                                                }`}
                                        >
                                            {/* Image Container with Overlay */}
                                            <div className="relative h-48 overflow-hidden">
                                                <ImageWithFallback
                                                    src={CompanyImages[Company.id] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center'}
                                                    alt={Company.company_name}
                                                    className="w-full h-full object-cover"
                                                />

                                                {/* Overlay with Checkbox and Actions */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                                                    <div className="absolute top-3 left-3">
                                                        <Checkbox
                                                            checked={isSelected}
                                                            onCheckedChange={(checked) => handleCardSelection(Company, !!checked)}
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
                                                                <DropdownMenuItem onClick={() => actions.view(Company)}>
                                                                    <Eye className="h-4 w-4 mr-2" />
                                                                    View
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => actions.edit(Company)}>
                                                                    <Edit className="h-4 w-4 mr-2" />
                                                                    Edit
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => handleDuplicateCompany(Company)}>
                                                                    <Copy className="h-4 w-4 mr-2" />
                                                                    Duplicate
                                                                </DropdownMenuItem>
                                                                <DropdownMenuSeparator />
                                                                <DropdownMenuItem
                                                                    onClick={() => actions.delete(Company)}
                                                                    className="text-red-600 focus:text-red-600 hover:text-red-600"
                                                                >
                                                                    <Trash2 className="h-4 w-4 mr-2 text-red-600" />
                                                                    Delete
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>

                                                    {/* Company Project Type Badge */}
                                                    <div className="absolute bottom-3 left-3 flex gap-2">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${Company.project_type === 'BOTH'
                                                            ? 'bg-blue-100 text-blue-800'
                                                            : Company.project_type === 'RESIDENTIAL'
                                                                ? 'bg-green-100 text-green-800'
                                                                : 'bg-orange-100 text-orange-800'
                                                            }`}>
                                                            {Company.project_type}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="p-4 space-y-3">
                                                {/* Company Name and ID */}
                                                <div
                                                    className="cursor-pointer hover:text-primary transition-colors"
                                                    onClick={() => onCompanySelect?.(Company.id)}
                                                >
                                                    <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                                                        {Company.company_name}
                                                    </h3>
                                                    <p className="text-sm text-gray-500 font-medium">
                                                        {Company.id}{Company.country_id ? ` • Country ID: ${Company.country_id}` : ''}
                                                    </p>
                                                </div>

                                                {/* Country ID */}
                                                <div className="flex items-start gap-2">
                                                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                                    <span className="text-sm text-gray-600 overflow-hidden text-ellipsis" style={{
                                                        display: '-webkit-box',
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: 'vertical'
                                                    }}>
                                                        Country ID: {Company.country_id ?? 'Not set'}
                                                    </span>
                                                </div>

                                                {/* Project Type */}
                                                <div className="flex items-center gap-2">
                                                    <Building className="h-4 w-4 text-gray-400" />
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${Company.project_type === 'BOTH'
                                                        ? 'bg-blue-100 text-blue-800'
                                                        : Company.project_type === 'RESIDENTIAL'
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-orange-100 text-orange-800'
                                                        }`}>
                                                        {Company.project_type}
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
                                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} entries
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
            {/* Error display */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <AlertTriangle className="h-5 w-5 text-red-400" aria-hidden="true" />
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Error fetching companies</h3>
                            <p className="mt-2 text-sm text-red-700">{error}</p>
                            <div className="mt-4">
                                <div className="-mx-2 -my-1.5 flex">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="bg-red-50 text-red-700 hover:bg-red-100"
                                        onClick={() => {
                                            setError(null);
                                            setIsLoading(true);
                                            CompanyService.getCompanies()
                                                .then(data => {
                                                    setCompanies(data);
                                                    setFilteredData(data);
                                                })
                                                .catch(err => setError(err instanceof Error ? err.message : 'Failed to fetch companies'))
                                                .finally(() => setIsLoading(false));
                                        }}
                                    >
                                        <RotateCcw className="h-4 w-4 mr-2" />
                                        Retry
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading state */}
            {isLoading && (
                <div className="flex items-center justify-center py-12">
                    <div className="flex flex-col items-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                        <p className="mt-4 text-gray-600">Loading companies...</p>
                    </div>
                </div>
            )}

            {!isLoading && !error && (
                <div className="flex items-center justify-between">
                    <div>
                        <h1>Company Management</h1>
                        <p className="text-muted-foreground">Manage Company locations and configurations</p>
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
                                onClick={() => setIsCompanyAddDrawerDrawerOpen(true)}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Add
                            </Button>
                        </div>
                    </div>
                </div>

            )}

            {/* Filters Section - Only show for grid view, table has internal filtering */}
            {!isLoading && !error && viewMode === 'grid' && (
                <SearchAndFilter
                    searchTerm={globalSearchTerm}
                    onSearchChange={updateGlobalSearch}
                    searchPlaceholder="Search across all fields (name, type, country, etc.)"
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
                                options: FILTER_OPTIONS.project_type,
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
            {!isLoading && !error && viewMode === 'list' ? (
                <div className="overflow-hidden">
                    <DataTable
                        columns={columns}
                        data={filteredData}
                        onRowSelectionChange={handleRowSelect}
                        searchKey="company_name"
                        searchPlaceholder="Global search across all fields (name, type, country, etc.)"
                        globalSearchTerm={globalSearchTerm}
                        onGlobalSearchChange={updateGlobalSearch}
                        filteredCount={filteredCount}
                        totalCount={totalCount}
                        itemName="companies"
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
            ) : !isLoading && !error && (
                <div className="space-y-0">
                    {renderGridView()}
                </div>
            )}

            {/* Add Company Drawer */}
            <CompanyAddDrawer
                isOpen={isCompanyAddDrawerDrawerOpen}
                onClose={() => setIsCompanyAddDrawerDrawerOpen(false)}
                onCompanyAdded={handleCompanyAdded}
                size="55%"
            />

            {/* Edit Company Drawer */}
            {selectedCompanyForEdit && (
                <CompanyEditDrawer
                    isOpen={isCompanyEditDrawerDrawerOpen}
                    onClose={() => {
                        setIsCompanyEditDrawerDrawerOpen(false);
                        setSelectedCompanyForEdit(null);
                    }}
                    companyData={selectedCompanyForEdit}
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
                            This action would remove the <span className="font-semibold">{CompanyToDelete?.company_name}</span> from Company Management. Would you like to proceed?
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full justify-center">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsDeleteDialogOpen(false);
                                    setCompanyToDelete(null);
                                }}
                                className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmDeleteCompany}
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
                            This action would remove <span className="font-semibold">{CompanysToBulkDelete.length}</span> selected Company{CompanysToBulkDelete.length !== 1 ? 's' : ''} from Company Management. Would you like to proceed?
                        </div>

                        {/* Company List - Show up to 5 Companys, then "and X more" */}
                        {CompanysToBulkDelete.length > 0 && (
                            <div className="max-h-32 overflow-y-auto mb-6 w-full">
                                <div className="text-left bg-gray-50 rounded-lg p-3 border">
                                    <p className="text-sm font-medium text-gray-700 mb-2">Companys to be deleted:</p>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        {CompanysToBulkDelete.slice(0, 5).map((Company) => (
                                            <li key={Company.id} className="flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                                                <span className="truncate">{Company.company_name} ({Company.id})</span>
                                            </li>
                                        ))}
                                        {CompanysToBulkDelete.length > 5 && (
                                            <li className="flex items-center gap-2 text-gray-500 italic">
                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                                                <span>...and {CompanysToBulkDelete.length - 5} more Companys</span>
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
                                    setCompanysToBulkDelete([]);
                                }}
                                className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmBulkDeleteCompanys}
                                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700"
                            >
                                Delete {CompanysToBulkDelete.length} Company{CompanysToBulkDelete.length !== 1 ? 's' : ''}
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
                            Export Companys
                        </DialogTitle>
                    </DialogHeader>

                    <div className="py-4">
                        <p className="text-gray-600 mb-6">
                            Choose a file format to export <span className="font-semibold">{CompanysToExport.length}</span> selected Company{CompanysToExport.length !== 1 ? 's' : ''}:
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
                                setCompanysToExport([]);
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
// END OF Company MANAGEMENT COMPONENT
// ==========================================