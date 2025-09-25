import {
  Activity,
  Cog,
  Download,
  Edit,
  Eye,
  Grid3X3,
  List,
  MoreHorizontal,
  Plus,
  Printer,
  Trash2,
  X
} from 'lucide-react';
import { useState } from 'react';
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
import { TableListings, type TableListingsColumn } from '../../../../components/ui/table-listings';
import { useDataTable } from '../../../../components/ui/use-data-table';
import { useSearchAndFilter } from '../../../../components/ui/use-search-and-filter';
import { LevelAddDrawer } from '../components/Level.addDrawer';
import { LevelEditDrawer } from '../components/Level.editDrawer';


interface FilterOption {
  value: string;
  label: string;
}

interface Level {
  id: string;
  levelNumber: string;
  levelName: string;
  buildingName: string;
  buildingId: string;
  totalUnits: number;
  occupiedUnits: number;
  availableUnits: number;
  floorArea: string;
  ceiling: string;
  access: 'Lift Only' | 'Stairs Only' | 'Lift & Stairs' | 'Ground Level';
  amenities: string[];
  status: 'Active' | 'Under Renovation' | 'Maintenance' | 'Inactive';
  type: 'Residential' | 'Commercial' | 'Parking' | 'Amenity' | 'Service';
  primaryUse: 'Residential' | 'Parking' | 'Retail' | 'Mixed';
  composition: {
    [key: string]: number;
  };
  manager: string;
  lastInspection: string;
  occupancyRate: number;
  image: string;
}

export default function LevelListPage() {
  const navigate = useNavigate();
  // View mode state
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Selection state for grid view
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);

  // Grid filter state for levels
  const [levelGridFilters, setLevelGridFilters] = useState<Record<string, string>>({});

  // Add Level drawer state
  const [isLevelAddDrawerOpen, setIsLevelAddDrawerOpen] = useState(false);

  // Edit Level drawer state
  const [isLevelEditDrawerOpen, setIsLevelEditDrawerOpen] = useState(false);
  const [selectedLevelForEdit, setSelectedLevelForEdit] = useState<Level | null>(null);

  // Function to handle opening the edit drawer
  const handleEditLevel = (level: Level) => {
    setSelectedLevelForEdit(level);
    setIsLevelEditDrawerOpen(true);
  };

  // Function to handle closing the edit drawer
  const handleCloseEditDrawer = () => {
    setIsLevelEditDrawerOpen(false);
    setSelectedLevelForEdit(null);
  };

  // Sample levels data - using actual property names from PropertyPage
  const levels: Level[] = [
    {
      id: '1',
      levelNumber: 'G',
      levelName: 'Ground Floor',
      buildingName: 'Sunset Towers',
      buildingId: '001',
      totalUnits: 6,
      occupiedUnits: 5,
      availableUnits: 1,
      occupancyRate: 83,
      floorArea: '2,500 sq ft',
      ceiling: '12 ft',
      access: 'Ground Level',
      amenities: ['Reception', 'Mail Room', 'Security'],
      status: 'Active',
      type: 'Commercial',
      primaryUse: 'Retail',
      composition: {
        'Retail': 4,
        'Storage': 2
      },
      manager: 'John Smith',
      lastInspection: '2024-03-15',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop'
    },
    {
      id: '2',
      levelNumber: '1',
      levelName: 'First Floor',
      buildingName: 'Sunset Towers',
      buildingId: '001',
      totalUnits: 4,
      occupiedUnits: 4,
      availableUnits: 0,
      occupancyRate: 100,
      floorArea: '3,200 sq ft',
      ceiling: '10 ft',
      access: 'Lift & Stairs',
      amenities: ['Gym', 'Pool', 'Lounge'],
      status: 'Active',
      type: 'Amenity',
      primaryUse: 'Mixed',
      composition: {
        'Amenities': 4
      },
      manager: 'John Smith',
      lastInspection: '2024-03-10',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      levelNumber: '2',
      levelName: 'Second Floor',
      buildingName: 'Sunset Towers',
      buildingId: '001',
      totalUnits: 8,
      occupiedUnits: 7,
      availableUnits: 1,
      occupancyRate: 88,
      floorArea: '4,800 sq ft',
      ceiling: '9 ft',
      access: 'Lift & Stairs',
      amenities: ['Balcony Access'],
      status: 'Active',
      type: 'Residential',
      primaryUse: 'Residential',
      composition: {
        'Residential': 8
      },
      manager: 'John Smith',
      lastInspection: '2024-03-12',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    },
    {
      id: '4',
      levelNumber: 'B1',
      levelName: 'Basement Level 1',
      buildingName: 'Marina Bay Condos',
      buildingId: '002',
      totalUnits: 50,
      occupiedUnits: 45,
      availableUnits: 5,
      occupancyRate: 90,
      floorArea: '8,000 sq ft',
      ceiling: '8 ft',
      access: 'Lift Only',
      amenities: ['Car Wash', 'Storage'],
      status: 'Active',
      type: 'Parking',
      primaryUse: 'Parking',
      composition: {
        'Parking': 45,
        'Storage': 5
      },
      manager: 'Sarah Johnson',
      lastInspection: '2024-03-08',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    {
      id: '5',
      levelNumber: '15',
      levelName: 'Level 15',
      buildingName: 'Marina Bay Condos',
      buildingId: '002',
      totalUnits: 6,
      occupiedUnits: 6,
      availableUnits: 0,
      occupancyRate: 100,
      floorArea: '3,600 sq ft',
      ceiling: '9.5 ft',
      access: 'Lift Only',
      amenities: ['Sky Garden', 'Observatory'],
      status: 'Active',
      type: 'Residential',
      primaryUse: 'Residential',
      composition: {
        'Residential': 6
      },
      manager: 'Sarah Johnson',
      lastInspection: '2024-03-14',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop'
    },
    {
      id: '6',
      levelNumber: '20',
      levelName: 'Level 20',
      buildingName: 'Oak Street Plaza',
      buildingId: '003',
      totalUnits: 4,
      occupiedUnits: 2,
      availableUnits: 2,
      occupancyRate: 50,
      floorArea: '5,200 sq ft',
      ceiling: '11 ft',
      access: 'Lift Only',
      amenities: ['Conference Room', 'Pantry'],
      status: 'Under Renovation',
      type: 'Commercial',
      primaryUse: 'Mixed',
      composition: {
        'Office': 3,
        'Storage': 1
      },
      manager: 'Mike Chen',
      lastInspection: '2024-02-28',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop'
    },
    {
      id: '7',
      levelNumber: '10',
      levelName: 'Level 10',
      buildingName: 'Garden View Apartments',
      buildingId: '004',
      totalUnits: 12,
      occupiedUnits: 11,
      availableUnits: 1,
      occupancyRate: 92,
      floorArea: '6,000 sq ft',
      ceiling: '9 ft',
      access: 'Lift & Stairs',
      amenities: ['Garden Terrace', 'BBQ Area'],
      status: 'Active',
      type: 'Residential',
      primaryUse: 'Residential',
      composition: {
        'Residential': 12
      },
      manager: 'Emma Davis',
      lastInspection: '2024-03-19',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    },
    {
      id: '8',
      levelNumber: '12',
      levelName: 'Level 12',
      buildingName: 'Metro Business Center',
      buildingId: '005',
      totalUnits: 3,
      occupiedUnits: 2,
      availableUnits: 1,
      occupancyRate: 67,
      floorArea: '4,500 sq ft',
      ceiling: '10 ft',
      access: 'Lift Only',
      amenities: ['Business Lounge', 'Meeting Rooms'],
      status: 'Active',
      type: 'Commercial',
      primaryUse: 'Mixed',
      composition: {
        'Office': 2,
        'Meeting Room': 1
      },
      manager: 'David Wilson',
      lastInspection: '2024-03-21',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop'
    },
    {
      id: '9',
      levelNumber: '45',
      levelName: 'Level 45',
      buildingName: 'Cloud Nine Towers',
      buildingId: '006',
      totalUnits: 30,
      occupiedUnits: 26,
      availableUnits: 4,
      occupancyRate: 87,
      floorArea: '12,000 sq ft',
      ceiling: '10 ft',
      access: 'Lift Only',
      amenities: ['Sky Lounge', 'Observation Deck'],
      status: 'Active',
      type: 'Residential',
      primaryUse: 'Residential',
      composition: {
        'Residential': 30
      },
      manager: 'Alexandra Chen',
      lastInspection: '2024-03-23',
      image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=300&fit=crop'
    }
  ];

  // Search and filter state for levels
  const {
    searchTerm: levelSearchTerm,
    updateSearch: updateLevelSearch,
    filters: levelFilters,
    updateFilter: updateLevelFilter,
    clearFilters: clearLevelFilters,
    hasActiveFilters: hasActiveLevelFilters,
    filteredData: filteredLevels,
    filteredCount: levelFilteredCount,
    totalCount: levelTotalCount,
  } = useSearchAndFilter({
    data: levels,
    searchFields: ['levelName', 'levelNumber', 'buildingName', 'buildingId', 'manager'],
    filterFields: ['status', 'access', 'buildingId'],
  });

  // Data table state for levels
  const levelDataTable = useDataTable({
    data: filteredLevels,
    itemsPerPage: 10,
  });

  // Filter options for levels
  const levelStatusOptions: FilterOption[] = [
    { value: 'all', label: 'All Status' },
    { value: 'Active', label: 'Active' },
    { value: 'Under Renovation', label: 'Under Renovation' },
    { value: 'Maintenance', label: 'Maintenance' },
    { value: 'Inactive', label: 'Inactive' }
  ];

  const accessOptions: FilterOption[] = [
    { value: 'all', label: 'All Access' },
    { value: 'Lift Only', label: 'Lift Only' },
    { value: 'Stairs Only', label: 'Stairs Only' },
    { value: 'Lift & Stairs', label: 'Lift & Stairs' },
    { value: 'Ground Level', label: 'Ground Level' }
  ];

  const buildingOptions: FilterOption[] = [
    { value: 'all', label: 'All Properties' },
    { value: '001', label: 'Sunset Towers' },
    { value: '002', label: 'Marina Bay Condos' },
    { value: '003', label: 'Oak Street Plaza' },
    { value: '004', label: 'Garden View Apartments' },
    { value: '005', label: 'Metro Business Center' },
    { value: '006', label: 'Cloud Nine Towers' }
  ];

  // Grid filter handlers for levels
  const handleLevelGridFilterChange = (key: string, value: string) => {
    setLevelGridFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearLevelGridFilters = () => {
    setLevelGridFilters({});
  };

  const hasLevelGridFilters = Object.values(levelGridFilters).some(value => value && value.trim() !== '');

  // Level table columns using TableListings format
  const levelColumns: TableListingsColumn<Level>[] = [
    {
      key: 'levelNumber',
      title: 'Level',
      width: '140px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Filter by level...',
      render: (value, row) => (
        <div>
          <div className="text-sm font-semibold leading-tight text-gray-900">{row.levelName}</div>
          <div className="text-xs text-gray-500 font-medium mt-0.5">{value}</div>
        </div>
      )
    },
    {
      key: 'buildingName',
      title: 'Property',
      width: '160px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Filter by property...',
      render: (value, row) => (
        <div>
          <button
            onClick={() => navigate(`/property-view-${row.buildingId.toLowerCase()}`)}
            className="text-sm font-semibold leading-tight text-blue-600 transition-colors cursor-pointer hover:text-blue-700 underline-offset-2 hover:underline"
            title="Click to view property details"
          >
            {value}
          </button>
          <div className="text-xs text-gray-500 font-medium mt-0.5">({row.buildingId})</div>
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
        { value: 'Parking', label: 'Parking' },
        { value: 'Amenity', label: 'Amenity' },
        { value: 'Service', label: 'Service' }
      ],
      render: (value) => {
        const getTypeColor = (type: string) => {
          switch (type) {
            case 'Residential':
              return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Commercial':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'Parking':
              return 'bg-gray-100 text-gray-800 border-gray-200';
            case 'Amenity':
              return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Service':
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
      key: 'composition',
      title: 'Unit Composition',
      width: '180px',
      sortable: false,
      filterType: 'text',
      filterPlaceholder: 'Filter by composition...',
      render: (_value, row) => (
        <div className="flex flex-wrap gap-1">
          {Object.entries(row.composition).map(([type, count]) => (
            <Badge
              key={type}
              variant="secondary"
              className="text-xs px-1.5 py-0.5 bg-gray-50 text-gray-700 border border-gray-200"
            >
              {type} · {count}
            </Badge>
          ))}
        </div>
      )
    },
    {
      key: 'totalUnits',
      title: 'Units',
      width: '80px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Min units...',
      render: (value) => (
        <span className="text-sm font-semibold text-gray-900">{value}</span>
      )
    },
    {
      key: 'occupancyRate',
      title: 'Occupancy',
      width: '100px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Min rate...',
      render: (value) => (
        <div className="text-center">
          <span className="text-sm font-semibold text-gray-900">{value}%</span>
        </div>
      )
    },
    {
      key: 'status',
      title: 'Status',
      width: '120px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All Status',
      filterOptions: [
        { value: 'Active', label: 'Active' },
        { value: 'Under Renovation', label: 'Under Renovation' },
        { value: 'Maintenance', label: 'Maintenance' },
        { value: 'Inactive', label: 'Inactive' }
      ],
      render: (value) => {
        const getStatusColor = (status: string) => {
          switch (status) {
            case 'Active':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'Under Renovation':
              return 'bg-blue-100 text-blue-800 border-blue-200';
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

  // Table actions for levels
  const levelActions = {
    view: (level: Level) => navigate(`/level-view-${level.id}`),
    edit: (level: Level) => handleEditLevel(level),
    delete: (level: Level) => console.log('Delete level:', level.levelName),
  };

  // Selection actions for levels
  const levelSelectionActions = {
    onExport: (selectedRows: Level[]) => console.log('Export Selected Levels:', selectedRows),
    onPrint: (selectedRows: Level[]) => console.log('Print Selected Levels:', selectedRows),
    onDelete: (selectedRows: Level[]) => console.log('Delete Selected Levels:', selectedRows)
  };

  // Helper functions for grid view
  const handleSelectLevel = (levelId: string) => {
    setSelectedLevels((prev) =>
      prev.includes(levelId)
        ? prev.filter((id) => id !== levelId)
        : [...prev, levelId]
    );
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Residential':
        return 'text-blue-600 border-blue-200';
      case 'Commercial':
        return 'text-green-600 border-green-200';
      case 'Parking':
        return 'text-gray-600 border-gray-200';
      case 'Amenity':
        return 'text-purple-600 border-purple-200';
      case 'Service':
        return 'text-orange-600 border-orange-200';
      default:
        return 'text-gray-600 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'text-green-600 border-green-200';
      case 'Under Renovation':
        return 'text-blue-600 border-blue-200';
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
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-h1-gradient">
            Level Management
          </h1>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="text-sm text-muted-foreground sm:text-base">
            Manage building levels, floors, and areas within each building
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
                <Cog className="w-4 h-4 mr-2" />
                Level Type
              </Button>
              <Button
                size="sm"
                className="w-fit"
                onClick={() => setIsLevelAddDrawerOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>
          </div>
        </div>
      </div>

      <SearchAndFilter
        searchTerm={levelSearchTerm}
        onSearchChange={updateLevelSearch}
        searchPlaceholder="Search by keywords"
        quickFilters={[
          {
            value: levelFilters.status || 'all',
            options: levelStatusOptions,
            onChange: (value) => updateLevelFilter('status', value),
            placeholder: 'All Status'
          }
        ]}
        filteredCount={levelFilteredCount}
        totalCount={levelTotalCount}
        itemName="levels"
        advancedFilters={{
          itemsPerPage: {
            value: levelDataTable.itemsPerPage.toString(),
            onChange: (value) => levelDataTable.handleItemsPerPageChange(parseInt(value))
          },
          customFilters: [
            {
              value: levelFilters.access || 'all',
              onChange: (value) => updateLevelFilter('access', value),
              options: accessOptions,
              placeholder: 'Select access type'
            },
            {
              value: levelFilters.buildingId || 'all',
              onChange: (value) => updateLevelFilter('buildingId', value),
              options: buildingOptions,
              placeholder: 'Select building'
            }
          ]
        }}
        onClearFilters={clearLevelFilters}
        hasActiveFilters={hasActiveLevelFilters}
        className="mb-4"
      />

      {/* Data Display - Table or Grid */}
      <div className="space-y-3">
        {viewMode === 'list' ? (
          <div className="table-container">
            <div
              className="w-full pb-2 overflow-x-auto scrollbar-thin"
              style={{
                scrollbarGutter: 'stable',
                overscrollBehaviorX: 'contain',
              }}
            >
              <div className="min-w-full" style={{ width: 'max-content' }}>
                <TableListings
                  data={levelDataTable.data}
                  columns={levelColumns}
                  onRowSelect={(selectedRows) => console.log('Selected levels:', selectedRows)}
                  onSort={(sortConfig) => console.log('Level sort config:', sortConfig)}
                  pagination={{
                    currentPage: levelDataTable.currentPage,
                    totalPages: levelDataTable.totalPages,
                    totalItems: levelFilteredCount,
                    itemsPerPage: levelDataTable.itemsPerPage,
                    onPageChange: levelDataTable.handlePageChange,
                    onItemsPerPageChange: levelDataTable.handleItemsPerPageChange
                  }}
                  actions={levelActions}
                  selectionActions={levelSelectionActions}
                  enableColumnFilters={true}
                />
              </div>
            </div>
          </div>
        ) : (
          // Grid View
          <div className="space-y-3">
            {/* Grid Results Header */}
            {selectedLevels.length > 0 && (
              <div className="px-6 py-3 mx-0 transition-all duration-300 ease-in-out border border-blue-200 rounded-lg bg-blue-50 print-hide">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <span className="text-sm font-medium text-blue-800">
                      {selectedLevels.length} level(s) selected
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => console.log('Export Selected')}
                      className="w-8 h-8 p-0 text-blue-600 border-blue-300 hover:bg-blue-100"
                      title="Export Selected"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => console.log('Print Selected')}
                      className="w-8 h-8 p-0 text-blue-600 border-blue-300 hover:bg-blue-100"
                      title="Print Selected"
                    >
                      <Printer className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => console.log('Delete Selected')}
                      className="w-8 h-8 p-0"
                      title="Delete Selected"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedLevels([])}
                      className="w-8 h-8 p-0 text-gray-500 hover:text-gray-700"
                      title="Clear Selection"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Grid Container with white background */}
            <div className="overflow-hidden bg-white border border-blue-100 rounded-lg">
              {/* Filter Row for Grid View */}
              <div className="px-6 py-3 border-b bg-gradient-to-r from-blue-50/40 via-blue-100/25 to-blue-50/40 border-gray-200/60">
                <div className="flex items-center gap-4">
                  {/* Left side: Checkbox and Filters */}
                  <div className="flex items-center flex-1 gap-4">
                    {/* Select All Checkbox */}
                    <div className="flex items-center">
                      <Checkbox
                        checked={levelDataTable.data.length > 0 && levelDataTable.data.every(level => selectedLevels.includes(level.id))}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            // Add all current page items to selection
                            const newSelections = [...selectedLevels];
                            levelDataTable.data.forEach(level => {
                              if (!newSelections.includes(level.id)) {
                                newSelections.push(level.id);
                              }
                            });
                            setSelectedLevels(newSelections);
                          } else {
                            // Remove all current page items from selection
                            const currentPageIds = levelDataTable.data.map(level => level.id);
                            setSelectedLevels(prev => prev.filter(id => !currentPageIds.includes(id)));
                          }
                        }}
                        className="w-5 h-5 border-gray-300"
                        title="Select all on current page"
                      />
                    </div>

                    {/* Filters Grid */}
                    <div className="grid flex-1 grid-cols-5 gap-4">
                      {/* Level Name Filter */}
                      <div className="relative">
                        <Input
                          type="text"
                          placeholder="Filter by level..."
                          value={levelGridFilters.levelName || ''}
                          onChange={(e) => handleLevelGridFilterChange('levelName', e.target.value)}
                          className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                        />
                        {levelGridFilters.levelName && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLevelGridFilterChange('levelName', '')}
                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                            title="Clear filter"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        )}
                      </div>

                      {/* Property Filter */}
                      <div>
                        <Select
                          value={levelGridFilters.property || 'all'}
                          onValueChange={(value) => handleLevelGridFilterChange('property', value === 'all' ? '' : value)}
                        >
                          <SelectTrigger className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white">
                            <SelectValue placeholder="All Properties" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Properties</SelectItem>
                            <SelectItem value="Sunset Towers">Sunset Towers</SelectItem>
                            <SelectItem value="Marina Bay Condos">Marina Bay Condos</SelectItem>
                            <SelectItem value="Oak Street Plaza">Oak Street Plaza</SelectItem>
                            <SelectItem value="Garden View Apartments">Garden View Apartments</SelectItem>
                            <SelectItem value="Metro Business Center">Metro Business Center</SelectItem>
                            <SelectItem value="Cloud Nine Towers">Cloud Nine Towers</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Type Filter */}
                      <div>
                        <Select
                          value={levelGridFilters.type || 'all'}
                          onValueChange={(value) => handleLevelGridFilterChange('type', value === 'all' ? '' : value)}
                        >
                          <SelectTrigger className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white">
                            <SelectValue placeholder="All Types" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="Residential">Residential</SelectItem>
                            <SelectItem value="Commercial">Commercial</SelectItem>
                            <SelectItem value="Parking">Parking</SelectItem>
                            <SelectItem value="Amenity">Amenity</SelectItem>
                            <SelectItem value="Service">Service</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Status Filter */}
                      <div>
                        <Select
                          value={levelGridFilters.status || 'all'}
                          onValueChange={(value) => handleLevelGridFilterChange('status', value === 'all' ? '' : value)}
                        >
                          <SelectTrigger className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white">
                            <SelectValue placeholder="All Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Under Renovation">Under Renovation</SelectItem>
                            <SelectItem value="Maintenance">Maintenance</SelectItem>
                            <SelectItem value="Inactive">Inactive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Min Units Filter */}
                      <div className="relative">
                        <Input
                          type="number"
                          placeholder="Min units..."
                          value={levelGridFilters.minUnits || ''}
                          onChange={(e) => handleLevelGridFilterChange('minUnits', e.target.value)}
                          className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
                        />
                        {levelGridFilters.minUnits && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLevelGridFilterChange('minUnits', '')}
                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                            title="Clear filter"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right side: Clear Filters Button */}
                  <div className="flex items-center">
                    {hasLevelGridFilters && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearLevelGridFilters}
                        className="px-3 text-xs text-gray-500 rounded-md h-9 hover:text-gray-700 hover:bg-gray-100"
                        title="Clear all filters"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Grid Content */}
              <div className="p-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                  {levelDataTable.data.map((level: Level) => (
                    <Card
                      key={level.id}
                      className="overflow-hidden transition-all duration-200 bg-white border border-gray-200 cursor-pointer hover:shadow-md"
                    >
                      {/* Level Image */}
                      <div className="relative h-32 overflow-hidden">
                        <ImageWithFallback
                          src={level.image}
                          alt={`${level.levelName} image`}
                          className="object-cover w-full h-full transition-transform duration-200 hover:scale-105"
                        />
                        <div
                          className="absolute top-2 left-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Checkbox
                            checked={selectedLevels.includes(level.id)}
                            onCheckedChange={() => handleSelectLevel(level.id)}
                            className="bg-white border-2 border-white shadow-sm"
                          />
                        </div>
                        <div
                          className="absolute top-2 right-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center gap-1">
                            <Badge
                              className={`text-xs px-2 py-0.5 ${getTypeColor(level.type)} shadow-sm bg-white/90`}
                            >
                              {level.type}
                            </Badge>
                            <Badge
                              variant="outline"
                              className={`${getStatusColor(level.status)} text-xs px-2 py-0.5 font-medium shadow-sm bg-white/90`}
                            >
                              {level.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="absolute bottom-2 right-2">
                          <DropdownMenu>
                            <DropdownMenuTrigger className="inline-flex items-center justify-center w-6 h-6 text-gray-600 transition-colors rounded-md bg-white/90 hover:bg-white">
                              <MoreHorizontal className="w-4 h-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => console.log('View layout:', level.levelName)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Layout
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => console.log('View heatmap:', level.levelName)}>
                                <Activity className="w-4 h-4 mr-2" />
                                Heatmap
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEditLevel(level)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Level
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => console.log('Delete level:', level.levelName)}
                                className="text-red-600"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Level
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>

                      {/* Level Details */}
                      <CardContent className="p-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-semibold truncate" title={level.levelName}>
                              {level.levelName}
                            </h3>
                            <span className="text-xs text-muted-foreground">
                              {level.levelNumber}
                            </span>
                          </div>

                          <button
                            onClick={() => navigate(`/property-view-${level.buildingId.toLowerCase()}`)}
                            className="w-full text-left"
                          >
                            <p className="text-xs text-blue-600 truncate hover:text-blue-700 underline-offset-1 hover:underline" title={level.buildingName}>
                              {level.buildingName}
                            </p>
                          </button>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Units:</span>
                              <span className="font-medium">{level.totalUnits}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Occupancy:</span>
                              <span className="font-medium">{level.occupancyRate}%</span>
                            </div>
                          </div>

                          <div className="text-xs">
                            <span className="text-muted-foreground">Area: </span>
                            <span className="font-medium">{level.floorArea}</span>
                          </div>

                          <div className="mt-2">
                            <div className="flex flex-wrap gap-1">
                              {Object.entries(level.composition).slice(0, 2).map(([type, count]) => (
                                <Badge
                                  key={type}
                                  variant="secondary"
                                  className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 border border-gray-200"
                                >
                                  {type} · {count}
                                </Badge>
                              ))}
                              {Object.keys(level.composition).length > 2 && (
                                <Badge
                                  variant="secondary"
                                  className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 border border-gray-200"
                                >
                                  +{Object.keys(level.composition).length - 2}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Level Drawer */}
      <LevelAddDrawer
        isOpen={isLevelAddDrawerOpen}
        onClose={() => setIsLevelAddDrawerOpen(false)}
      />
      {/* Edit Level Drawer */}
      {selectedLevelForEdit && (
        <LevelEditDrawer
          isOpen={isLevelEditDrawerOpen}
          onClose={handleCloseEditDrawer}
          levelData={selectedLevelForEdit}
        />
      )}
    </div>
  );
}