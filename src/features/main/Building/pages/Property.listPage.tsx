import {
  Download,
  Edit,
  Eye,
  Grid3X3,
  Home,
  Layers,
  LayoutGrid,
  List,
  MoreHorizontal,
  Plus,
  Printer,
  Search,
  Settings,
  Trash2,
  Users,
  X
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent } from '../../../../components/ui/card';
import { Checkbox } from '../../../../components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { ImageWithFallback } from '../../../../components/ui/ImageWithFallback';
import { Input } from '../../../../components/ui/input';
import { SearchAndFilter } from '../../../../components/ui/search_and_filter';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../../../../components/ui/select';
import { TableListings, type SortConfig, type TableListingsColumn } from '../../../../components/ui/table-listings';
import { PropertyAddDrawer } from '../components/Property.addDrawer';
import { PropertyEditDrawer } from '../components/Property.editDrawer';


interface FilterOption {
  value: string;
  label: string;
}

// Shared Property interface - matches existing property table structure
export interface Property {
  id: string;
  name: string;
  abbreviation: string;
  type: string;
  levels: number;
  units: number;
  occupancy: number;
  occupancyRate: number;
  activationRate: number;
  users: number;
  activation: string;
  status: string;
  address: string;
  rentRange: string;
  manager: string;
  category: string;
  dateAdded: string;
  lastUpdated: string;
  image: string;
}

export default function PropertyListPage() {
  const navigate = useNavigate();
  // View mode state
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Selection state for grid view
  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);

  // Add drawer state
  const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);

  // Edit drawer state
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [selectedPropertyForEdit, setSelectedPropertyForEdit] = useState<Property | null>(null);

  // Sample property data
  const mockPropertyData: Property[] = [
    {
      id: "001",
      name: "Sunset Towers",
      abbreviation: "ST-001",
      type: "Residential",
      levels: 25,
      units: 120,
      occupancy: 95,
      occupancyRate: 92,
      activationRate: 78,
      users: 285,
      activation: "2024-01-15",
      status: "Active",
      address: "123 Main Street, Downtown",
      rentRange: "$1,200 - $2,500",
      manager: "John Smith",
      category: "Residential",
      dateAdded: "2024-01-15",
      lastUpdated: "2024-03-20",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
    },
    {
      id: "002",
      name: "Marina Bay Condos",
      abbreviation: "MBC-002",
      type: "Residential",
      levels: 18,
      units: 85,
      occupancy: 88,
      occupancyRate: 88,
      activationRate: 85,
      users: 210,
      activation: "2024-02-01",
      status: "Active",
      address: "456 Bay View Drive, Waterfront",
      rentRange: "$2,000 - $4,500",
      manager: "Sarah Johnson",
      category: "Luxury",
      dateAdded: "2024-02-10",
      lastUpdated: "2024-03-18",
      image: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=400&h=300&fit=crop",
    },
    {
      id: "003",
      name: "Oak Street Plaza",
      abbreviation: "OSP-003",
      type: "Commercial",
      levels: 12,
      units: 45,
      occupancy: 0,
      occupancyRate: 0,
      activationRate: 0,
      users: 0,
      activation: "Pending",
      status: "Under Construction",
      address: "789 Oak Street, Business District",
      rentRange: "$3,500 - $8,000",
      manager: "Mike Chen",
      category: "Commercial",
      dateAdded: "2024-03-01",
      lastUpdated: "2024-03-22",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop",
    },
    {
      id: "004",
      name: "Garden View Apartments",
      abbreviation: "GVA-004",
      type: "Residential",
      levels: 15,
      units: 200,
      occupancy: 92,
      occupancyRate: 94,
      activationRate: 82,
      users: 485,
      activation: "2023-11-20",
      status: "Active",
      address: "321 Garden Lane, Suburbs",
      rentRange: "$900 - $1,800",
      manager: "Emma Davis",
      category: "Residential",
      dateAdded: "2023-11-20",
      lastUpdated: "2024-03-19",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    },
    {
      id: "005",
      name: "Metro Business Center",
      abbreviation: "MBC-005",
      type: "Commercial",
      levels: 20,
      units: 60,
      occupancy: 75,
      occupancyRate: 75,
      activationRate: 68,
      users: 340,
      activation: "2024-01-30",
      status: "Active",
      address: "555 Commerce Blvd, Financial District",
      rentRange: "$4,000 - $12,000",
      manager: "David Wilson",
      category: "Commercial",
      dateAdded: "2024-01-30",
      lastUpdated: "2024-03-21",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop",
    },
    {
      id: "006",
      name: "Cloud Nine Towers",
      abbreviation: "CNT-006",
      type: "Residential",
      levels: 50,
      units: 1500,
      occupancy: 1320,
      occupancyRate: 88,
      activationRate: 85,
      users: 3250,
      activation: "2024-02-15",
      status: "Active",
      address: "1001 Skyline Avenue, Metropolitan Center",
      rentRange: "$1,800 - $6,500",
      manager: "Alexandra Chen",
      category: "Luxury",
      dateAdded: "2024-02-15",
      lastUpdated: "2024-03-23",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=300&fit=crop",
    },
  ];

  // Table state
  const [filteredData, setFilteredData] = useState<Property[]>(mockPropertyData);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [_sortConfig, setSortConfig] = useState<SortConfig[]>([]);
  const [_selectedRows, setSelectedRows] = useState<Property[]>([]);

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
    setSortConfig([]);
    setFilteredData(mockPropertyData);
    setCurrentPage(1);
  };

  // Counts
  const filteredCount = filteredData.length;
  const totalCount = mockPropertyData.length;

  // Check if filters are active
  const hasActiveFilters = useMemo(() => {
    const hasSearchTerm = searchTerm.trim() !== '';
    const hasFilters = Object.entries(activeFilters).some(([_key, value]) => value && value.trim() !== '' && value !== 'all');

    return hasSearchTerm || hasFilters;
  }, [searchTerm, activeFilters]);

  // Apply filtering
  React.useEffect(() => {
    let filtered = mockPropertyData;

    // Apply search term
    if (searchTerm && searchTerm.trim() !== '') {
      filtered = filtered.filter(property =>
        property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.abbreviation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply name filter
    if (activeFilters.name && activeFilters.name.trim() !== '') {
      filtered = filtered.filter(property =>
        property.name.toLowerCase().includes(activeFilters.name.toLowerCase()) ||
        property.abbreviation.toLowerCase().includes(activeFilters.name.toLowerCase())
      );
    }

    // Apply type filter
    if (activeFilters.type && activeFilters.type.trim() !== '') {
      filtered = filtered.filter(property => property.type === activeFilters.type);
    }

    // Apply levels filter (min levels)
    if (activeFilters.levels && activeFilters.levels.trim() !== '') {
      const minLevels = parseInt(activeFilters.levels);
      if (!isNaN(minLevels)) {
        filtered = filtered.filter(property => property.levels >= minLevels);
      }
    }

    // Apply units filter (min units)
    if (activeFilters.units && activeFilters.units.trim() !== '') {
      const minUnits = parseInt(activeFilters.units);
      if (!isNaN(minUnits)) {
        filtered = filtered.filter(property => property.units >= minUnits);
      }
    }

    // Apply users filter (min users)
    if (activeFilters.users && activeFilters.users.trim() !== '') {
      const minUsers = parseInt(activeFilters.users);
      if (!isNaN(minUsers)) {
        filtered = filtered.filter(property => property.users >= minUsers);
      }
    }

    // Apply occupancy rate filter (min occupancy %)
    if (activeFilters.occupancyRate && activeFilters.occupancyRate.trim() !== '') {
      const minOccupancy = parseFloat(activeFilters.occupancyRate);
      if (!isNaN(minOccupancy)) {
        filtered = filtered.filter(property => property.occupancyRate >= minOccupancy);
      }
    }

    // Apply status filter
    if (activeFilters.status && activeFilters.status.trim() !== '') {
      filtered = filtered.filter(property => property.status === activeFilters.status);
    }

    // Apply category filter
    if (activeFilters.category && activeFilters.category.trim() !== '') {
      filtered = filtered.filter(property => property.category === activeFilters.category);
    }

    // Apply date range filter (mock implementation)
    if (activeFilters.dateRange && activeFilters.dateRange.trim() !== '') {
      // Mock implementation - in real app you'd filter by actual dates
      filtered = filtered.filter(() => true); // Keep all for demo
    }

    setFilteredData(filtered);
    setCurrentPage(1);
  }, [searchTerm, activeFilters]);

  // Filter options
  const typeOptions: FilterOption[] = [
    { value: 'all', label: 'All Types' },
    { value: 'Residential', label: 'Residential' },
    { value: 'Commercial', label: 'Commercial' },
    { value: 'Mixed-use', label: 'Mixed-use' },
    { value: 'Office', label: 'Office' },
  ];

  const categoryOptions: FilterOption[] = [
    { value: 'all', label: 'All Categories' },
    { value: 'Residential', label: 'Residential' },
    { value: 'Commercial', label: 'Commercial' },
    { value: 'Luxury', label: 'Luxury' },
    { value: 'Affordable', label: 'Affordable' },
  ];

  const propertyOptions: FilterOption[] = [
    { value: 'all', label: 'All Properties' },
    ...mockPropertyData.map((property) => ({
      value: property.id,
      label: property.name,
    })),
  ];

  // Table columns
  const columns: TableListingsColumn<Property>[] = [
    {
      key: 'name',
      title: 'Property Name',
      width: '220px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Filter by name...',
      render: (value, row) => (
        <div>
          <div
            className="text-sm font-semibold leading-tight text-gray-900 transition-colors cursor-pointer hover:text-primary"
            onClick={() => navigate(`/property-detail-${row.id}`)}
            title="Click to view property details"
          >
            {value}
          </div>
          <div className="text-xs text-gray-500 font-medium mt-0.5">({row.abbreviation})</div>
        </div>
      )
    },
    {
      key: 'type',
      title: 'Type',
      width: '120px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All Types',
      filterOptions: [
        { value: 'Residential', label: 'Residential' },
        { value: 'Commercial', label: 'Commercial' },
        { value: 'Mixed-use', label: 'Mixed-use' },
        { value: 'Office', label: 'Office' }
      ],
      render: (value) => {
        const getTypeColor = (type: string) => {
          switch (type) {
            case 'Residential':
              return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Commercial':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'Mixed-use':
              return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Office':
              return 'bg-orange-100 text-orange-800 border-orange-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        return (
          <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getTypeColor(value)}`}>
            {value}
          </span>
        );
      }
    },
    {
      key: 'levels',
      title: 'Levels',
      width: '100px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Min levels...',
      render: (value) => (
        <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
          <Layers className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'units',
      title: 'Units',
      width: '130px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Min units...',
      render: (value, row) => {
        const availableUnits = row.units - Math.round((row.units * row.occupancyRate) / 100);
        return (
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900">
              {value.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500">
              Available: {availableUnits.toLocaleString()}
            </span>
          </div>
        );
      }
    },
    {
      key: 'users',
      title: 'Users',
      width: '100px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Min users...',
      render: (value) => (
        <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
          <Users className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
          <span>{value.toLocaleString()}</span>
        </div>
      )
    },
    {
      key: 'occupancyRate',
      title: 'Occupancy',
      width: '110px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Min %...',
      render: (value) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-900">{value}%</span>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
            <div
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-200"
              style={{ width: `${Math.min(value, 100)}%` }}
            ></div>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      title: 'Status',
      width: '130px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All Status',
      filterOptions: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
        { value: 'Under Construction', label: 'Under Construction' },
        { value: 'Maintenance', label: 'Maintenance' }
      ],
      render: (value) => {
        const getStatusColor = (status: string) => {
          switch (status) {
            case 'Active':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'Under Construction':
              return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Maintenance':
              return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'Inactive':
              return 'bg-red-100 text-red-800 border-red-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        return (
          <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getStatusColor(value)}`}>
            {value}
          </span>
        );
      }
    }
  ];

  // Table actions - Updated to include property detail navigation and edit functionality
  const tableActions = {
    view: (property: Property) => navigate(`/property-detail-${property.id}`),
    edit: (property: Property) => {
      setSelectedPropertyForEdit(property);
      setIsEditDrawerOpen(true);
    },
    delete: (property: Property) => console.log('Delete property:', property.name),
  };

  // Selection actions
  const selectionActions = {
    onExport: (selectedRows: Property[]) => {
      console.log('Exporting properties:', selectedRows.map(row => row.name));
    },
    onPrint: (selectedRows: Property[]) => {
      console.log('Printing properties:', selectedRows.map(row => row.name));
    },
    onDelete: (selectedRows: Property[]) => {
      console.log('Deleting properties:', selectedRows.map(row => row.name));
    }
  };

  const handleRowSelect = (selectedRows: Property[]) => {
    setSelectedRows(selectedRows);
    console.log('Selected properties:', selectedRows);
  };

  const handleSort = (newSortConfig: SortConfig[]) => {
    setSortConfig(newSortConfig);
    console.log('Sort config changed:', newSortConfig);
  };

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredData.length);
  const paginatedData = filteredData.slice(startIndex, endIndex);

  const pagination = {
    currentPage,
    totalPages,
    totalItems: filteredData.length,
    itemsPerPage,
    onPageChange: (page: number) => setCurrentPage(page),
    onItemsPerPageChange: (items: number) => {
      setItemsPerPage(items);
      setCurrentPage(1);
    }
  };

  // Helper functions for grid view
  const handleSelectProperty = (propertyId: string) => {
    setSelectedProperties((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId],
    );
  };

  const handleFilterChange = (filterKey: string, value: string) => {
    const actualValue = value === 'all' ? '' : value;
    setActiveFilters(prev => {
      const newFilters = { ...prev };
      if (actualValue === '') {
        delete newFilters[filterKey];
      } else {
        newFilters[filterKey] = actualValue;
      }
      return newFilters;
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Residential':
        return 'text-blue-600 border-blue-200';
      case 'Commercial':
        return 'text-green-600 border-green-200';
      case 'Mixed-use':
        return 'text-purple-600 border-purple-200';
      default:
        return 'text-gray-600 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'text-green-600 border-green-200';
      case 'Under Construction':
        return 'text-yellow-600 border-yellow-200';
      case 'Maintenance':
        return 'text-orange-600 border-orange-200';
      case 'Inactive':
        return 'text-red-600 border-red-200';
      default:
        return 'text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Add Property Drawer */}
      <PropertyAddDrawer
        isOpen={isAddDrawerOpen}
        onClose={() => setIsAddDrawerOpen(false)}
      />

      {/* Edit Property Drawer */}
      <PropertyEditDrawer
        isOpen={isEditDrawerOpen}
        onClose={() => {
          setIsEditDrawerOpen(false);
          setSelectedPropertyForEdit(null);
        }}
        propertyData={selectedPropertyForEdit}
        onPropertyUpdated={(updatedProperty) => {
          console.log('Property updated:', updatedProperty);
          // In a real app, you would update the property in your data store
          setIsEditDrawerOpen(false);
          setSelectedPropertyForEdit(null);
        }}
      />

      {/* Page Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-[#2B7FFF]">
            Property Management
          </h1>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="text-sm text-muted-foreground sm:text-base">
            Manage individual properties and their details
          </p>
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            {/* View Toggle */}
            <div className="flex items-center overflow-hidden border rounded-lg border-border w-fit">
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="h-8 px-3 border-0 rounded-none"
              >
                <List className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-8 px-3 border-0 rounded-none"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigate('/level-type-management')}
                className="border-gray-300 w-fit"
              >
                <Settings className="w-4 h-4 mr-2" />
                Level Type
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigate('/unit-template-configuration')}
                className="border-gray-300 w-fit"
              >
                <Settings className="w-4 h-4 mr-2" />
                Unit Type
              </Button>
              <Button
                size="sm"
                className="w-fit"
                onClick={() => setIsAddDrawerOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <SearchAndFilter
        searchTerm={searchTerm}
        onSearchChange={updateSearch}
        searchPlaceholder="Search by name, abbreviation, type..."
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
            options: typeOptions,
            onChange: (value) => updateFilter("type", value),
            placeholder: "Type",
          },
        ]}
        filteredCount={filteredCount}
        totalCount={totalCount}
        itemName="properties"
        advancedFilters={{
          itemsPerPage: {
            value: itemsPerPage.toString(),
            onChange: (value) => setItemsPerPage(parseInt(value)),
          },
          propertyFilter: {
            value: activeFilters.property || "all",
            onChange: (value) => updateFilter("property", value),
            options: propertyOptions,
          },
          customFilters: [
            {
              value: activeFilters.category || "all",
              onChange: (value) => updateFilter("category", value),
              options: categoryOptions,
              placeholder: "Select category",
            },
          ],
        }}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        className="mb-4"
      />

      {/* Data Display - Table or Grid */}
      <div className="space-y-3">
        {viewMode === "list" ? (
          <TableListings
            data={paginatedData}
            columns={columns}
            onRowSelect={handleRowSelect}
            onSort={handleSort}
            pagination={pagination}
            actions={tableActions}
            selectionActions={selectionActions}
            enableColumnFilters={true}
          />
        ) : (
          // Grid View
          <div className="space-y-3">
            {/* Grid Results Header - matches DataTable styling */}
            {selectedProperties.length > 0 && (
              <div className="px-6 py-3 mx-0 transition-all duration-300 ease-in-out border border-blue-200 rounded-lg bg-blue-50 print-hide">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <span className="text-sm font-medium text-blue-800">
                      {selectedProperties.length} item(s) selected
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => console.log("Export Selected")}
                      className="w-8 h-8 p-0 text-blue-600 border-blue-300 hover:bg-blue-100"
                      title="Export Selected"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => console.log("Print Selected")}
                      className="w-8 h-8 p-0 text-blue-600 border-blue-300 hover:bg-blue-100"
                      title="Print Selected"
                    >
                      <Printer className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => console.log("Delete Selected")}
                      className="w-8 h-8 p-0"
                      title="Delete Selected"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedProperties([])}
                      className="w-8 h-8 p-0 text-gray-500 hover:text-gray-700"
                      title="Clear Selection"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Grid Filters - Using SearchAndFilter styling */}
            <div className="space-y-4">
              {/* Grid Search and Filter Row */}
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                {/* Search Input */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute w-4 h-4 transform -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Filter properties in grid..."
                    value={activeFilters.name || ''}
                    onChange={(e) => handleFilterChange('name', e.target.value)}
                    className="transition-colors duration-200 bg-white border-gray-300 pl-9 pr-9 hover:border-blue-400 focus:border-blue-500 text-selection-enabled"
                  />
                  {activeFilters.name && (
                    <button
                      onClick={() => handleFilterChange('name', '')}
                      className="absolute w-4 h-4 text-gray-400 transition-colors duration-200 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Quick Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    value={activeFilters.type || 'all'}
                    onValueChange={(value) => handleFilterChange('type', value === 'all' ? '' : value)}
                  >
                    <SelectTrigger className="w-auto min-w-[140px] bg-white border-gray-300 hover:border-blue-400 transition-colors duration-200">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Residential">Residential</SelectItem>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                      <SelectItem value="Mixed-use">Mixed-use</SelectItem>
                      <SelectItem value="Office">Office</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select
                    value={activeFilters.status || 'all'}
                    onValueChange={(value) => handleFilterChange('status', value === 'all' ? '' : value)}
                  >
                    <SelectTrigger className="w-auto min-w-[140px] bg-white border-gray-300 hover:border-blue-400 transition-colors duration-200">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="Under Construction">Under Construction</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Clear Filters Button */}
                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Clear
                    </Button>
                  )}
                </div>
              </div>

              {/* Results Summary */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div>
                  Showing <span className="font-medium text-foreground">{filteredCount}</span> of{' '}
                  <span className="font-medium text-foreground">{totalCount}</span> properties
                  {hasActiveFilters && (
                    <span className="ml-2 text-blue-600">
                      (filtered)
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Grid Layout with White Background Container */}
            <div className="bg-white border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700">
              {/* Grid Content */}
              <div className="p-4 bg-white dark:bg-gray-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-1 sm:gap-1.5 lg:gap-2">
                  {paginatedData.map((property: Property) => (
                    <Card
                      key={property.id}
                      className="min-w-full overflow-hidden transition-all duration-200 bg-white border border-gray-200 cursor-pointer hover:shadow-md dark:bg-gray-800 dark:border-gray-700 w-fit"
                    >
                      {/* Property Image */}
                      <div className="relative overflow-hidden h-28 sm:h-32 lg:h-36">
                        <ImageWithFallback
                          src={property.image}
                          alt={`${property.name} property image`}
                          className="object-cover w-full h-full transition-transform duration-200 hover:scale-105"
                        />
                        <div
                          className="absolute top-1 sm:top-1.5 left-1 sm:left-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Checkbox
                            checked={selectedProperties.includes(
                              property.id,
                            )}
                            onCheckedChange={() =>
                              handleSelectProperty(property.id)
                            }
                            className="bg-white dark:bg-gray-800 border-2 border-white shadow-sm w-3.5 h-3.5 sm:w-4 sm:h-4"
                          />
                        </div>
                        <div
                          className="absolute top-1 sm:top-1.5 right-1 sm:right-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-2">
                            <div className="flex items-center gap-1">
                              <Badge
                                className={`text-[9px] sm:text-[10px] px-1 py-0.5 ${getTypeColor(property.type)} shadow-sm bg-white/90 dark:bg-gray-800/90`}
                              >
                                <span className="hidden sm:inline">
                                  {property.type}
                                </span>
                                <span className="sm:hidden">
                                  {property.type.charAt(0)}
                                </span>
                              </Badge>
                              <Badge
                                variant="outline"
                                className={`${getStatusColor(property.status)} text-[9px] sm:text-[10px] px-1 py-0.5 font-medium shadow-sm bg-white/90 dark:bg-gray-800/90`}
                              >
                                <span className="hidden sm:inline">
                                  {property.status}
                                </span>
                                <span className="sm:hidden">
                                  {property.status === "Active"
                                    ? "A"
                                    : property.status ===
                                      "Under Construction"
                                      ? "UC"
                                      : property.status.charAt(0)}
                                </span>
                              </Badge>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger className="inline-flex items-center justify-center w-4 h-4 p-0 text-sm font-medium transition-colors border border-white rounded shadow-sm sm:h-5 sm:w-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-white/90 dark:bg-gray-800/90 hover:bg-accent hover:text-accent-foreground">
                                <MoreHorizontal className="h-2 w-2 sm:h-2.5 sm:w-2.5" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent
                                align="end"
                                className="w-36 sm:w-40"
                              >
                                <DropdownMenuItem
                                  className="flex items-center space-x-2 text-xs cursor-pointer sm:text-sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedPropertyForEdit(property);
                                    setIsEditDrawerOpen(true);
                                  }}
                                >
                                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                                  <span>Edit Property</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center space-x-2 text-xs sm:text-sm">
                                  <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                                  <span>View Details</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center space-x-2 text-xs sm:text-sm">
                                  <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                                  <span>Manage Users</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center space-x-2 text-xs text-red-600 sm:text-sm">
                                  <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                  <span>Delete Property</span>
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>

                      {/* Property Information */}
                      <CardContent className="px-1.5 sm:px-2 pt-1.5 pb-1.5 sm:pb-2">
                        <div className="flex items-center justify-between mb-1">
                          <h3
                            className="font-medium text-gray-900 dark:text-gray-100 truncate text-[10px] sm:text-xs flex-1 cursor-pointer hover:text-primary transition-colors"
                            onClick={() => navigate(`/property-detail-${property.id}`)}
                            title="Click to view property details"
                          >
                            {property.name}
                          </h3>
                          <span className="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400 font-medium ml-1">
                            {property.abbreviation}
                          </span>
                        </div>

                        <div className="grid grid-cols-4 gap-0.5 sm:gap-1">
                          <div className="text-center p-0.5 sm:p-1 bg-gray-50 dark:bg-gray-700 rounded">
                            <div className="flex flex-col items-center justify-center mb-0.5">
                              <Layers className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-gray-500 mb-0.5" />
                              <span className="text-[8px] sm:text-[9px] font-medium text-gray-600 dark:text-gray-300">
                                Levels
                              </span>
                            </div>
                            <div className="text-[10px] sm:text-xs font-semibold text-gray-900 dark:text-gray-100">
                              {property.levels}
                            </div>
                          </div>
                          <div className="text-center p-0.5 sm:p-1 bg-gray-50 dark:bg-gray-700 rounded">
                            <div className="flex flex-col items-center justify-center mb-0.5">
                              <LayoutGrid className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-gray-500 mb-0.5" />
                              <span className="text-[8px] sm:text-[9px] font-medium text-gray-600 dark:text-gray-300">
                                Units
                              </span>
                            </div>
                            <div className="text-[10px] sm:text-xs font-semibold text-gray-900 dark:text-gray-100">
                              <span className="sm:hidden">
                                {property.units > 999
                                  ? `${Math.round(property.units / 1000)}k`
                                  : property.units}
                              </span>
                              <span className="hidden sm:inline">
                                {property.units.toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <div className="text-center p-0.5 sm:p-1 bg-gray-50 dark:bg-gray-700 rounded">
                            <div className="flex flex-col items-center justify-center mb-0.5">
                              <Home className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-gray-500 mb-0.5" />
                              <span className="text-[8px] sm:text-[9px] font-medium text-gray-600 dark:text-gray-300">
                                Available
                              </span>
                            </div>
                            <div className="text-[10px] sm:text-xs font-semibold text-gray-900 dark:text-gray-100">
                              {(() => {
                                const availableUnits = property.units - Math.round((property.units * property.occupancyRate) / 100);
                                return (
                                  <span>
                                    <span className="sm:hidden">
                                      {availableUnits > 999
                                        ? `${Math.round(availableUnits / 1000)}k`
                                        : availableUnits}
                                    </span>
                                    <span className="hidden sm:inline">
                                      {availableUnits.toLocaleString()}
                                    </span>
                                  </span>
                                );
                              })()}
                            </div>
                          </div>
                          <div className="text-center p-0.5 sm:p-1 bg-gray-50 dark:bg-gray-700 rounded">
                            <div className="flex flex-col items-center justify-center mb-0.5">
                              <Users className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-gray-500 mb-0.5" />
                              <span className="text-[8px] sm:text-[9px] font-medium text-gray-600 dark:text-gray-300">
                                Users
                              </span>
                            </div>
                            <div className="text-[10px] sm:text-xs font-semibold text-gray-900 dark:text-gray-100">
                              <span className="sm:hidden">
                                {property.users > 999
                                  ? `${Math.round(property.users / 1000)}k`
                                  : property.users}
                              </span>
                              <span className="hidden sm:inline">
                                {property.users.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Occupancy and Activation Rates */}
                        <div className="mt-1 sm:mt-1.5 pt-1 sm:pt-1.5 border-t border-gray-100 dark:border-gray-600 space-y-0.5 sm:space-y-1">
                          <div>
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-[9px] sm:text-[10px] font-medium text-gray-600 dark:text-gray-300">
                                Occupancy
                              </span>
                              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-900 dark:text-gray-100">
                                {property.occupancyRate}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1 sm:h-1.5">
                              <div
                                className="bg-blue-500 h-1 sm:h-1.5 rounded-full transition-all duration-200"
                                style={{
                                  width: `${Math.min(property.occupancyRate, 100)}%`,
                                }}
                              ></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-[9px] sm:text-[10px] font-medium text-gray-600 dark:text-gray-300">
                                Activation
                              </span>
                              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-900 dark:text-gray-100">
                                {property.activationRate}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1 sm:h-1.5">
                              <div
                                className="bg-green-500 h-1 sm:h-1.5 rounded-full transition-all duration-200"
                                style={{
                                  width: `${Math.min(property.activationRate, 100)}%`,
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center pt-2 sm:pt-3">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-2 text-xs sm:text-sm sm:px-3"
                  >
                    <span className="hidden sm:inline">
                      Previous
                    </span>
                    <span className="sm:hidden">Prev</span>
                  </Button>
                  <span className="px-2 text-xs text-gray-600 sm:text-sm sm:px-4">
                    <span className="hidden sm:inline">
                      Page {currentPage} of {totalPages}
                    </span>
                    <span className="sm:hidden">
                      {currentPage}/{totalPages}
                    </span>
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-2 text-xs sm:text-sm sm:px-3"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <span className="sm:hidden">Next</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}