import { AlertTriangle, Download, FileSpreadsheet, FileText, FileX, Grid3X3, List, Plus, RotateCcw, Search } from 'lucide-react';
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
import { DropdownMenuItem } from '../../../../components/ui/dropdown-menu';
import { SearchAndFilter } from '../../../../components/ui/search_and_filter';
import type { SortConfig, TableListingsColumn } from '../../../../components/ui/table-listings';
import { StatusBadge, TableListings } from '../../../../components/ui/table-listings';
import type { CompanyData } from '../dummydata/companyData';
import { mockCompanyData } from '../dummydata/companyData';

interface CompanyManagementProps {
    onCompanySelect?: (companyId: string) => void;
}

export function CompanyManagement({ onCompanySelect: _onCompanySelect }: CompanyManagementProps = {}) {
    const navigate = useNavigate();
    const [filteredData, setFilteredData] = React.useState<CompanyData[]>(mockCompanyData);
    const [currentPage, setCurrentPage] = React.useState(1);
    const [itemsPerPage, setItemsPerPage] = React.useState(20);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [activeFilters, setActiveFilters] = React.useState<Record<string, string>>({});
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [companyToDelete, setCompanyToDelete] = React.useState<CompanyData | null>(null);
    const [isBulkDeleteDialogOpen, setIsBulkDeleteDialogOpen] = React.useState(false);
    const [companiesToBulkDelete, setCompaniesToBulkDelete] = React.useState<CompanyData[]>([]);
    const [isExportDialogOpen, setIsExportDialogOpen] = React.useState(false);
    const [companiesToExport, setCompaniesToExport] = React.useState<CompanyData[]>([]);
    const [viewMode, setViewMode] = React.useState<'list' | 'grid'>('list');
    const [sortOrder, setSortOrder] = React.useState<null | 'asc' | 'desc'>(null);

    // Options arrays
    const industryOptions = [
        { value: "all", label: "All Industries" },
        { value: 'Technology', label: 'Technology' },
        { value: 'Finance', label: 'Finance' },
        { value: 'Manufacturing', label: 'Manufacturing' },
        { value: 'Retail', label: 'Retail' },
        { value: 'Healthcare', label: 'Healthcare' },
        { value: 'Education', label: 'Education' },
        { value: 'Logistics', label: 'Logistics' },
        { value: 'Energy', label: 'Energy' },
        { value: 'Agriculture', label: 'Agriculture' },
        { value: 'Tourism', label: 'Tourism' },
        { value: 'Construction', label: 'Construction' },
        { value: 'Telecommunications', label: 'Telecommunications' }
    ];

    const sizeOptions = [
        { value: "all", label: "All Sizes" },
        { value: "Small", label: "Small" },
        { value: "Medium", label: "Medium" },
        { value: "Large", label: "Large" },
    ];

    const statusOptions = [
        { value: "all", label: "All Status" },
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' }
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
        setFilteredData(mockCompanyData);
        setCurrentPage(1);
    };

    // Counts
    const filteredCount = filteredData.length;
    const totalCount = mockCompanyData.length;

    // Check if filters are active
    const hasActiveFilters = React.useMemo(() => {
        const hasSearchTerm = searchTerm.trim() !== '';
        const hasFilters = Object.entries(activeFilters).some(([, value]) => value && value.trim() !== '' && value !== 'all');
        const hasSorting = sortOrder !== null;

        return hasSearchTerm || hasFilters || hasSorting;
    }, [searchTerm, activeFilters, sortOrder]);

    const columns: TableListingsColumn<CompanyData>[] = [
        {
            key: 'no',
            title: 'No.',
            width: '80px',
            sortable: true,
            render: (value) => (
                <span className="font-medium text-gray-900">
                    {value}
                </span>
            )
        },
        {
            key: 'company_col2',
            title: 'Company Col2',
            width: '130px',
            sortable: true,
            filterType: 'text',
            filterPlaceholder: 'Filter by code...',
            render: (value) => (
                <span className="font-mono text-sm text-gray-900">
                    {value}
                </span>
            )
        },
        {
            key: 'name',
            title: 'Name',
            width: '220px',
            sortable: true,
            filterType: 'text',
            filterPlaceholder: 'Filter by name...',
            render: (value, row) => (
                <div
                    className="text-sm font-semibold leading-tight text-blue-600 transition-colors cursor-pointer hover:text-blue-700"
                    onClick={() => navigate(`/_admin_/building/company/${row.id}/users`)}
                    title="Click to view company users"
                >
                    {value}
                </div>
            )
        },
        {
            key: 'company_col4',
            title: 'Company Col4',
            width: '150px',
            sortable: true,
            filterType: 'select',
            filterPlaceholder: 'All Industries',
            filterOptions: [
                { value: 'Technology', label: 'Technology' },
                { value: 'Finance', label: 'Finance' },
                { value: 'Manufacturing', label: 'Manufacturing' },
                { value: 'Retail', label: 'Retail' },
                { value: 'Healthcare', label: 'Healthcare' },
                { value: 'Education', label: 'Education' },
                { value: 'Logistics', label: 'Logistics' },
                { value: 'Energy', label: 'Energy' },
                { value: 'Agriculture', label: 'Agriculture' },
                { value: 'Tourism', label: 'Tourism' },
                { value: 'Construction', label: 'Construction' },
                { value: 'Telecommunications', label: 'Telecommunications' }
            ],
            render: (value) => {
                const getIndustryColor = (industry: string) => {
                    switch (industry) {
                        case 'Technology':
                            return 'bg-blue-100 text-blue-800 border-blue-200';
                        case 'Finance':
                            return 'bg-green-100 text-green-800 border-green-200';
                        case 'Manufacturing':
                            return 'bg-orange-100 text-orange-800 border-orange-200';
                        case 'Retail':
                            return 'bg-purple-100 text-purple-800 border-purple-200';
                        case 'Healthcare':
                            return 'bg-red-100 text-red-800 border-red-200';
                        case 'Education':
                            return 'bg-indigo-100 text-indigo-800 border-indigo-200';
                        case 'Logistics':
                            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
                        case 'Energy':
                            return 'bg-emerald-100 text-emerald-800 border-emerald-200';
                        case 'Agriculture':
                            return 'bg-lime-100 text-lime-800 border-lime-200';
                        case 'Tourism':
                            return 'bg-cyan-100 text-cyan-800 border-cyan-200';
                        case 'Construction':
                            return 'bg-stone-100 text-stone-800 border-stone-200';
                        case 'Telecommunications':
                            return 'bg-violet-100 text-violet-800 border-violet-200';
                        default:
                            return 'bg-gray-100 text-gray-800 border-gray-200';
                    }
                };

                return (
                    <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getIndustryColor(value)}`}>
                        {value}
                    </span>
                );
            }
        },
        {
            key: 'company_col5',
            title: 'Company Col5',
            width: '140px',
            sortable: true,
            filterType: 'text',
            filterPlaceholder: 'Filter by location...',
            render: (value) => (
                <span className="text-sm text-gray-700">{value}</span>
            )
        },
        {
            key: 'company_col6',
            title: 'Company Col6',
            width: '120px',
            sortable: true,
            render: (value) => (
                <span className="text-sm text-gray-700">{value}</span>
            )
        },
        {
            key: 'company_col7',
            title: 'Company Col7',
            width: '120px',
            sortable: true,
            filterType: 'select',
            filterPlaceholder: 'All Status',
            filterOptions: [
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' }
            ],
            render: (value) => (
                <StatusBadge status={value} />
            )
        },
        {
            key: 'company_col8',
            title: 'Company Col8',
            width: '120px',
            sortable: true,
            render: (value) => (
                <span className="text-sm text-gray-700">{value}</span>
            )
        },
        {
            key: 'company_col9',
            title: 'Company Col9',
            width: '140px',
            sortable: true,
            render: (value) => (
                <span className="text-sm text-gray-700">{value}</span>
            )
        },
        {
            key: 'company_col10',
            title: 'Company Col10',
            width: '120px',
            sortable: true,
            filterType: 'select',
            filterPlaceholder: 'All Sizes',
            filterOptions: [
                { value: 'Small', label: 'Small' },
                { value: 'Medium', label: 'Medium' },
                { value: 'Large', label: 'Large' }
            ],
            render: (value) => {
                const getSizeColor = (size: string) => {
                    switch (size) {
                        case 'Small':
                            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
                        case 'Medium':
                            return 'bg-blue-100 text-blue-800 border-blue-200';
                        case 'Large':
                            return 'bg-green-100 text-green-800 border-green-200';
                        default:
                            return 'bg-gray-100 text-gray-800 border-gray-200';
                    }
                };

                return (
                    <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getSizeColor(value)}`}>
                        {value}
                    </span>
                );
            }
        },
        {
            key: 'company_col11',
            title: 'Company Col11',
            width: '120px',
            sortable: true,
            render: (value) => (
                <span className="text-sm text-gray-700">{value}</span>
            )
        },
        {
            key: 'company_col12',
            title: 'Company Col12',
            width: '120px',
            sortable: true,
            render: (value) => (
                <span className="text-sm text-gray-700">{value}</span>
            )
        },
        {
            key: 'company_col13',
            title: 'Company Col13',
            width: '120px',
            sortable: true,
            render: (value) => {
                const getTierColor = (tier: string) => {
                    switch (tier) {
                        case 'Premium':
                            return 'bg-purple-100 text-purple-800 border-purple-200';
                        case 'Standard':
                            return 'bg-blue-100 text-blue-800 border-blue-200';
                        case 'Basic':
                            return 'bg-gray-100 text-gray-800 border-gray-200';
                        default:
                            return 'bg-gray-100 text-gray-800 border-gray-200';
                    }
                };

                return (
                    <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getTierColor(value)}`}>
                        {value}
                    </span>
                );
            }
        }
    ];

    // Apply both filtering and sorting
    React.useEffect(() => {
        let filtered = mockCompanyData;

        // Apply search term
        if (searchTerm && searchTerm.trim() !== '') {
            filtered = filtered.filter(company =>
                company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                company.company_col2.toLowerCase().includes(searchTerm.toLowerCase()) ||
                company.company_col4.toLowerCase().includes(searchTerm.toLowerCase()) ||
                company.company_col5.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply filters
        if (activeFilters.industry && activeFilters.industry.trim() !== '') {
            filtered = filtered.filter(company => company.company_col4 === activeFilters.industry);
        }

        if (activeFilters.status && activeFilters.status.trim() !== '') {
            filtered = filtered.filter(company => company.company_col7 === activeFilters.status);
        }

        if (activeFilters.size && activeFilters.size.trim() !== '') {
            filtered = filtered.filter(company => company.company_col10 === activeFilters.size);
        }

        // Apply column-specific filters
        if (activeFilters.company_col2 && activeFilters.company_col2.trim() !== '') {
            filtered = filtered.filter(company =>
                company.company_col2.toLowerCase().includes(activeFilters.company_col2.toLowerCase())
            );
        }

        if (activeFilters.name && activeFilters.name.trim() !== '') {
            filtered = filtered.filter(company =>
                company.name.toLowerCase().includes(activeFilters.name.toLowerCase())
            );
        }

        if (activeFilters.company_col5 && activeFilters.company_col5.trim() !== '') {
            filtered = filtered.filter(company =>
                company.company_col5.toLowerCase().includes(activeFilters.company_col5.toLowerCase())
            );
        }

        // Apply sorting
        if (sortOrder) {
            filtered = [...filtered].sort((a, b) => {
                const comparison = a.name.localeCompare(b.name);
                return sortOrder === 'asc' ? comparison : -comparison;
            });
        }

        setFilteredData(filtered);
        setCurrentPage(1);
    }, [searchTerm, activeFilters, sortOrder]);

    // Remove unused function for now - the TableListings component handles filters internally
    // const handleFilterChange = (filterKey: string, value: string) => {
    //   const actualValue = value === 'all' ? '' : value;
    //   if (filterKey === 'search') {
    //     setSearchTerm(actualValue);
    //   } else {
    //     setActiveFilters(prev => ({ ...prev, [filterKey]: actualValue }));
    //   }
    // };

    const handleSort = (newSortConfig: SortConfig[]) => {
        console.log('Sort config changed:', newSortConfig);
    };

    const handleRowSelect = (selectedRows: CompanyData[]) => {
        console.log('Selected companies:', selectedRows);
    };

    const selectionActions = {
        onExport: (selectedRows: CompanyData[]) => {
            setCompaniesToExport(selectedRows);
            setIsExportDialogOpen(true);
        },
        onPrint: (selectedRows: CompanyData[]) => {
            console.log('Printing companies:', selectedRows.map(row => row.name));
        },
        onDelete: (selectedRows: CompanyData[]) => {
            setCompaniesToBulkDelete(selectedRows);
            setIsBulkDeleteDialogOpen(true);
        }
    };

    // const handleEditCompany = (company: CompanyData) => {
    //     console.log('Edit company:', company.name);
    //     toast.success(`Opening edit form for "${company.name}"`);
    // };

    // const handleDeleteCompany = (company: CompanyData) => {
    //     setCompanyToDelete(company);
    //     setIsDeleteDialogOpen(true);
    // };

    const confirmDeleteCompany = () => {
        if (companyToDelete) {
            console.log('Deleting company:', companyToDelete.name);
            toast.success(`Company "${companyToDelete.name}" has been successfully deleted`);
            setIsDeleteDialogOpen(false);
            setCompanyToDelete(null);
        }
    };

    const confirmBulkDeleteCompanies = () => {
        if (companiesToBulkDelete.length > 0) {
            console.log('Bulk deleting companies:', companiesToBulkDelete.map(company => company.name));
            const count = companiesToBulkDelete.length;

            if (count === 1) {
                toast.success(`Company "${companiesToBulkDelete[0].name}" has been successfully deleted`);
            } else {
                toast.success(`${count} companies have been successfully deleted`);
            }

            setIsBulkDeleteDialogOpen(false);
            setCompaniesToBulkDelete([]);
        }
    };

    // const handleDuplicateCompany = (company: CompanyData) => {
    //     console.log('Duplicating company:', company.name);
    //     toast.success(`Company "${company.name}" has been successfully duplicated`);
    // };

    // Export functions for different formats
    const exportToCSV = (data: CompanyData[]) => {
        const headers = ['No.', 'Company Col2', 'Name', 'Company Col4', 'Company Col5', 'Company Col6', 'Company Col7', 'Company Col8', 'Company Col9', 'Company Col10', 'Company Col11', 'Company Col12', 'Company Col13'];
        const csvContent = [
            headers.join(','),
            ...data.map(company => [
                company.no,
                company.company_col2,
                `"${company.name}"`,
                company.company_col4,
                company.company_col5,
                company.company_col6,
                company.company_col7,
                company.company_col8,
                company.company_col9,
                company.company_col10,
                company.company_col11,
                company.company_col12,
                company.company_col13
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `companies_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToExcel = (data: CompanyData[]) => {
        const headers = ['No.', 'Company Col2', 'Name', 'Company Col4', 'Company Col5', 'Company Col6', 'Company Col7', 'Company Col8', 'Company Col9', 'Company Col10', 'Company Col11', 'Company Col12', 'Company Col13'];
        const tsvContent = [
            headers.join('\t'),
            ...data.map(company => [
                company.no,
                company.company_col2,
                company.name,
                company.company_col4,
                company.company_col5,
                company.company_col6,
                company.company_col7,
                company.company_col8,
                company.company_col9,
                company.company_col10,
                company.company_col11,
                company.company_col12,
                company.company_col13
            ].join('\t'))
        ].join('\n');

        const blob = new Blob([tsvContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `companies_export_${new Date().toISOString().split('T')[0]}.xls`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToPDF = (data: CompanyData[]) => {
        const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Companies Export</title>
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
        <h1>Company Management Export</h1>
        <p>Export Date: ${new Date().toLocaleDateString('en-MY', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
        <p>Total Companies: ${data.length}</p>
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Company Col2</th>
              <th>Name</th>
              <th>Company Col4</th>
              <th>Company Col5</th>
              <th>Company Col6</th>
              <th>Company Col7</th>
              <th>Company Col8</th>
              <th>Company Col9</th>
              <th>Company Col10</th>
              <th>Company Col11</th>
              <th>Company Col12</th>
              <th>Company Col13</th>
            </tr>
          </thead>
          <tbody>
            ${data.map(company => `
              <tr>
                <td>${company.no}</td>
                <td>${company.company_col2}</td>
                <td>${company.name}</td>
                <td>${company.company_col4}</td>
                <td>${company.company_col5}</td>
                <td>${company.company_col6}</td>
                <td class="status-${company.company_col7.toLowerCase()}">${company.company_col7}</td>
                <td>${company.company_col8}</td>
                <td>${company.company_col9}</td>
                <td>${company.company_col10}</td>
                <td>${company.company_col11}</td>
                <td>${company.company_col12}</td>
                <td>${company.company_col13}</td>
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
        link.setAttribute('download', `companies_export_${new Date().toISOString().split('T')[0]}.html`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExport = (format: string) => {
        if (companiesToExport.length === 0) return;

        const count = companiesToExport.length;

        switch (format) {
            case 'csv':
                exportToCSV(companiesToExport);
                toast.success(`Successfully exported ${count} compan${count !== 1 ? 'ies' : 'y'} to CSV format`);
                break;
            case 'excel':
                exportToExcel(companiesToExport);
                toast.success(`Successfully exported ${count} compan${count !== 1 ? 'ies' : 'y'} to Excel format`);
                break;
            case 'pdf':
                exportToPDF(companiesToExport);
                toast.success(`Successfully exported ${count} compan${count !== 1 ? 'ies' : 'y'} to PDF format`);
                break;
            default:
                toast.error('Invalid export format selected');
                return;
        }

        setIsExportDialogOpen(false);
        setCompaniesToExport([]);
    };

    const actions = {
        view: () => { },
        edit: () => { },
        duplicate: () => { },
        delete: () => { },
        more: () => (
            <>
                <DropdownMenuItem disabled>Edit</DropdownMenuItem>
                <DropdownMenuItem disabled>Duplicate</DropdownMenuItem>
                <DropdownMenuItem disabled>Delete</DropdownMenuItem>
            </>
        )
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
                    {hasActiveFilters ? 'No companies found' : 'No companies available'}
                </h3>
                <p className="max-w-md mb-6 text-gray-600">
                    {hasActiveFilters
                        ? 'No companies match your current search criteria. Try adjusting your filters or search terms.'
                        : 'There are currently no companies in the system. Create your first company to get started.'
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
                        onClick={() => toast.info('Add company functionality would be implemented here')}
                        className="flex items-center gap-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90"
                    >
                        <Plus className="w-4 h-4" />
                        Add new company
                    </Button>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-[#2B7FFF]">Company Management</h1>
                    <p className="text-muted-foreground">Manage company information and configurations</p>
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
                            onClick={() => toast.info('Add company functionality would be implemented here')}
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add
                        </Button>
                    </div>
                </div>
            </div>

            {/* Filters Section */}
            <SearchAndFilter
                searchTerm={searchTerm}
                onSearchChange={updateSearch}
                searchPlaceholder="Search by name, code, industry, or location"
                quickFilters={[
                    {
                        value: activeFilters.industry || "all",
                        options: industryOptions,
                        onChange: (value) => updateFilter("industry", value),
                        placeholder: "Industry",
                    },
                    {
                        value: activeFilters.size || "all",
                        options: sizeOptions,
                        onChange: (value) => updateFilter("size", value),
                        placeholder: "Size",
                    },
                ]}
                filteredCount={filteredCount}
                totalCount={totalCount}
                itemName="companies"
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
                            This action would remove the <span className="font-semibold">{companyToDelete?.name}</span> from Company Management. Would you like to proceed?
                        </div>

                        <div className="flex justify-center w-full gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsDeleteDialogOpen(false);
                                    setCompanyToDelete(null);
                                }}
                                className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmDeleteCompany}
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
                            This action would remove <span className="font-semibold">{companiesToBulkDelete.length}</span> selected compan{companiesToBulkDelete.length !== 1 ? 'ies' : 'y'} from Company Management. Would you like to proceed?
                        </div>

                        {companiesToBulkDelete.length > 0 && (
                            <div className="w-full mb-6 overflow-y-auto max-h-32">
                                <div className="p-3 text-left border rounded-lg bg-gray-50">
                                    <p className="mb-2 text-sm font-medium text-gray-700">Companies to be deleted:</p>
                                    <ul className="space-y-1 text-sm text-gray-600">
                                        {companiesToBulkDelete.slice(0, 5).map((company) => (
                                            <li key={company.id} className="flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                                                <span className="truncate">{company.name} ({company.company_col2})</span>
                                            </li>
                                        ))}
                                        {companiesToBulkDelete.length > 5 && (
                                            <li className="flex items-center gap-2 italic text-gray-500">
                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                                                <span>...and {companiesToBulkDelete.length - 5} more companies</span>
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
                                    setCompaniesToBulkDelete([]);
                                }}
                                className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmBulkDeleteCompanies}
                                className="px-6 py-2 text-white bg-red-600 border-red-600 hover:bg-red-700 hover:border-red-700"
                            >
                                Delete {companiesToBulkDelete.length} Compan{companiesToBulkDelete.length !== 1 ? 'ies' : 'y'}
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
                            Export Companies
                        </DialogTitle>
                    </DialogHeader>

                    <div className="py-4">
                        <p className="mb-6 text-gray-600">
                            Choose a file format to export <span className="font-semibold">{companiesToExport.length}</span> selected compan{companiesToExport.length !== 1 ? 'ies' : 'y'}:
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
                                setCompaniesToExport([]);
                            }}
                            className="px-6 py-2 text-gray-700 border-gray-300 hover:bg-gray-50"
                        >
                            Cancel
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
