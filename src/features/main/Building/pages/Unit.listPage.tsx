import {
  Archive,
  Copy,
  Download,
  FileText,
  History,
  MapPin,
  MoreHorizontal,
  Plus,
  QrCode,
  Settings,
  Trash2
} from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../../../../components/ui/dropdown-menu';
import { SearchAndFilter } from '../../../../components/ui/search_and_filter';
import type { TableListingsColumn } from '../../../../components/ui/table-listings';
import { StatusBadge, TableListings } from '../../../../components/ui/table-listings';
import { AddUnit } from '../components/Unit.addDrawer';
import { EditUnit } from '../components/Unit.editDrawer';

interface FilterOption {
  value: string;
  label: string;
}

interface UnitData {
  id: string;
  unitId: string;
  unitName: string;
  unitType: string;
  property: string;
  level: string;
  costCenter: string;
  occupancyStatus: string;
  tags: string;
  leasable: string;
  status: string;
  lastUpdatedOn?: string;
  lastUpdatedBy?: string;
  remark?: string;
}

interface UnitListPageProps {
  onUnitSelect?: (unitId: string) => void;
  onUnitTemplateConfig?: () => void;
}

// Mock data for Malaysian units with simplified unit names
const mockUnitData: UnitData[] = [
  {
    id: '1',
    unitId: 'A-15-08',
    unitName: 'Resident Unit A',
    unitType: 'Parcel Unit',
    property: 'Tower A Block',
    level: '15',
    costCenter: 'CC001',
    occupancyStatus: 'Owner',
    tags: 'AirBnB',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '2',
    unitId: 'B-08-12',
    unitName: 'Resident Unit A',
    unitType: 'Parcel Unit',
    property: 'Block B',
    level: '8',
    costCenter: 'CC002',
    occupancyStatus: 'Tenant',
    tags: '',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '3',
    unitId: 'Shop G-15',
    unitName: 'Shop G-15',
    unitType: 'Facility Area',
    property: 'Retail Podium',
    level: 'Ground',
    costCenter: 'CC003',
    occupancyStatus: 'Sublet',
    tags: 'Auction',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '4',
    unitId: 'AM-3-01',
    unitName: 'Badminton Court 1',
    unitType: 'Common Area',
    property: 'Amenity Block',
    level: '3',
    costCenter: 'CC004',
    occupancyStatus: 'Shared Use',
    tags: '',
    leasable: 'No',
    status: 'Active'
  },
  {
    id: '5',
    unitId: 'AD-G-01',
    unitName: 'Advertisement Kiosk',
    unitType: 'Ad Space Area',
    property: 'Main Lobby',
    level: 'Ground',
    costCenter: 'CC005',
    occupancyStatus: 'Vacant',
    tags: 'Auction',
    leasable: 'Yes',
    status: 'Deleted'
  },
  {
    id: '6',
    unitId: 'P-B2-345',
    unitName: 'Resident Parking',
    unitType: 'Parking Area',
    property: 'Basement Parking',
    level: 'B2',
    costCenter: 'CC006',
    occupancyStatus: 'Owner',
    tags: '',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '7',
    unitId: 'C-12-05',
    unitName: 'Resident Unit B',
    unitType: 'Parcel Unit',
    property: 'Cassia Block',
    level: '12',
    costCenter: 'CC007',
    occupancyStatus: 'Employee',
    tags: 'AirBnB',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '8',
    unitId: 'SR-B1-08',
    unitName: 'Storage Room B1-08',
    unitType: 'Standalone Area',
    property: 'Service Block',
    level: 'B1',
    costCenter: 'CC008',
    occupancyStatus: 'Under Maintenance',
    tags: '',
    leasable: 'No',
    status: 'Under Review'
  },
  {
    id: '9',
    unitId: 'Lot 12A',
    unitName: 'Lot 101',
    unitType: 'Open Area',
    property: 'Industrial Zone A',
    level: 'Ground',
    costCenter: 'CC009',
    occupancyStatus: 'Reserved',
    tags: '',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '10',
    unitId: 'LH-2-15',
    unitName: 'Function Room 1',
    unitType: 'Facility Area',
    property: 'Academic Block',
    level: '2',
    costCenter: 'CC010',
    occupancyStatus: 'Restricted Access',
    tags: '',
    leasable: 'No',
    status: 'Active'
  },
  {
    id: '11',
    unitId: 'R-05-18',
    unitName: 'Developer Unit A',
    unitType: 'Parcel Unit',
    property: 'Residency Tower',
    level: '5',
    costCenter: 'CC011',
    occupancyStatus: 'Pending Handover',
    tags: '',
    leasable: 'Yes',
    status: 'Pending Verification'
  },
  {
    id: '12',
    unitId: 'W-3-302',
    unitName: 'W-3-302',
    unitType: 'Facility Area',
    property: 'Medical Block',
    level: '3',
    costCenter: 'CC012',
    occupancyStatus: 'Record Purpose',
    tags: '',
    leasable: 'No',
    status: 'Archived'
  },
  {
    id: '13',
    unitId: 'GYM-16-01',
    unitName: 'Gym Facility',
    unitType: 'Common Area',
    property: 'Amenity Level',
    level: '16',
    costCenter: 'CC013',
    occupancyStatus: 'Shared Use',
    tags: '',
    leasable: 'No',
    status: 'Active'
  },
  {
    id: '14',
    unitId: 'PH-22-01',
    unitName: 'Developer Unit B',
    unitType: 'Parcel Unit',
    property: 'Penthouse Block',
    level: '22',
    costCenter: 'CC014',
    occupancyStatus: 'Owner',
    tags: 'AirBnB, Auction',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '15',
    unitId: 'OS-45-01',
    unitName: 'Lift Lobby GF',
    unitType: 'Facility Area',
    property: 'Office Tower',
    level: 'Ground',
    costCenter: 'CC015',
    occupancyStatus: 'Shared Use',
    tags: '',
    leasable: 'No',
    status: 'Active'
  },
  {
    id: '16',
    unitId: 'VP-B1-25',
    unitName: 'Visitor Parking',
    unitType: 'Parking Area',
    property: 'Basement Parking',
    level: 'B1',
    costCenter: 'CC016',
    occupancyStatus: 'Shared Use',
    tags: '',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '17',
    unitId: 'A-01-01',
    unitName: 'A-01-01',
    unitType: 'Parcel Unit',
    property: 'Tower A Block',
    level: '1',
    costCenter: 'CC017',
    occupancyStatus: 'Owner',
    tags: '',
    leasable: 'Yes',
    status: 'Active'
  },
  {
    id: '18',
    unitId: 'A-01-02',
    unitName: 'A-01-02',
    unitType: 'Parcel Unit',
    property: 'Tower A Block',
    level: '1',
    costCenter: 'CC018',
    occupancyStatus: 'Tenant',
    tags: '',
    leasable: 'Yes',
    status: 'Inactive'
  },
  // Additional deleted/archived units for History tab
  {
    id: '19',
    unitId: 'OLD-G-03',
    unitName: 'Old Restaurant Space',
    unitType: 'Facility Area',
    property: 'Ground Retail',
    level: 'Ground',
    costCenter: 'CC019',
    occupancyStatus: 'Vacant',
    tags: 'Renovation',
    leasable: 'Yes',
    status: 'Deleted',
    lastUpdatedOn: '15/11/2024',
    lastUpdatedBy: 'Ahmad Rahman',
    remark: 'Removed due to renovation project'
  },
  {
    id: '20',
    unitId: 'B-25-15',
    unitName: 'B-25-15',
    unitType: 'Parcel Unit',
    property: 'Block B',
    level: '25',
    costCenter: 'CC020',
    occupancyStatus: 'Owner',
    tags: '',
    leasable: 'Yes',
    status: 'Archived',
    lastUpdatedOn: '08/11/2024',
    lastUpdatedBy: 'Sarah Lee',
    remark: 'Unit merged with adjacent property'
  },
  {
    id: '21',
    unitId: 'TMP-B1-12',
    unitName: 'Temporary Storage',
    unitType: 'Standalone Area',
    property: 'Basement Level',
    level: 'B1',
    costCenter: 'CC021',
    occupancyStatus: 'Vacant',
    tags: '',
    leasable: 'No',
    status: 'Deleted',
    lastUpdatedOn: '28/10/2024',
    lastUpdatedBy: 'Raj Kumar',
    remark: 'Temporary unit no longer needed'
  },
  {
    id: '22',
    unitId: 'P-L5-88',
    unitName: 'Premium Parking L5-88',
    unitType: 'Parking Area',
    property: 'Premium Parking',
    level: '5',
    costCenter: 'CC022',
    occupancyStatus: 'Owner',
    tags: 'Premium',
    leasable: 'Yes',
    status: 'Archived',
    lastUpdatedOn: '22/10/2024',
    lastUpdatedBy: 'Lim Wei Ming',
    remark: 'Parking space reconfiguration'
  },
  {
    id: '23',
    unitId: 'EX-2-10',
    unitName: 'Exhibition Hall 2',
    unitType: 'Common Area',
    property: 'Event Center',
    level: '2',
    costCenter: 'CC023',
    occupancyStatus: 'Shared Use',
    tags: 'Events',
    leasable: 'No',
    status: 'Deleted',
    lastUpdatedOn: '18/10/2024',
    lastUpdatedBy: 'Dr. Anita Devi',
    remark: 'Facility closed permanently'
  }
];

export default function UnitListPage({ onUnitSelect, onUnitTemplateConfig }: UnitListPageProps = {}) {
  const [filteredData, setFilteredData] = React.useState<UnitData[]>(mockUnitData);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [itemsPerPage, setItemsPerPage] = React.useState(20);
  const [filterValues, setFilterValues] = React.useState<Record<string, string>>({});
  const [selectedTab, setSelectedTab] = React.useState<string>('parcel-unit');
  const [showAddUnit, setShowAddUnit] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [showEditUnit, setShowEditUnit] = React.useState(false);
  const [editingUnit, setEditingUnit] = React.useState<UnitData | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
  const [unitToDelete, setUnitToDelete] = React.useState<UnitData | null>(null);

  // Define all possible columns
  const allColumns: TableListingsColumn<UnitData>[] = [
    {
      key: 'unitId',
      title: 'Unit ID',
      width: '110px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value) => (
        <span className="text-gray-900">
          {value}
        </span>
      )
    },
    {
      key: 'unitName',
      title: 'Unit Name',
      width: '250px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value, row) => (
        <div
          className="text-sm font-semibold leading-tight text-gray-900 transition-colors cursor-pointer hover:text-primary"
          onClick={() => onUnitSelect?.(row.id)}
          title="Click to view unit details"
        >
          {value}
        </div>
      )
    },
    {
      key: 'unitType',
      title: 'Unit Type',
      width: '140px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All Types',
      filterOptions: [
        { value: 'Parcel Unit', label: 'Parcel Unit' },
        { value: 'Facility Area', label: 'Facility Area' },
        { value: 'Common Area', label: 'Common Area' },
        { value: 'Ad Space Area', label: 'Ad Space Area' },
        { value: 'Parking Area', label: 'Parking Area' },
        { value: 'Standalone Area', label: 'Standalone Area' },
        { value: 'Open Area', label: 'Open Area' }
      ],
      render: (value) => {
        const getTypeColor = (type: string) => {
          switch (type) {
            case 'Parcel Unit':
              return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Facility Area':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'Common Area':
              return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Ad Space Area':
              return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'Parking Area':
              return 'bg-cyan-100 text-cyan-800 border-cyan-200';
            case 'Standalone Area':
              return 'bg-pink-100 text-pink-800 border-pink-200';
            case 'Open Area':
              return 'bg-yellow-100 text-yellow-800 border-yellow-200';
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
      key: 'property',
      title: 'Property',
      width: '160px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value, row) => (
        <div>
          <div className="text-sm font-semibold leading-tight text-gray-900">{value}</div>
          <div className="text-xs text-gray-500 font-medium mt-0.5">Level: {row.level}</div>
        </div>
      )
    },
    {
      key: 'costCenter',
      title: 'Cost Center',
      width: '120px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value) => (
        <span className="text-sm font-medium text-gray-700">{value}</span>
      )
    },
    {
      key: 'occupancyStatus',
      title: 'Occupancy Status',
      width: '150px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All Status',
      filterOptions: [
        { value: 'Owner', label: 'Owner' },
        { value: 'Sublet', label: 'Sublet' },
        { value: 'Employee', label: 'Employee' },
        { value: 'Tenant', label: 'Tenant' },
        { value: 'Vacant', label: 'Vacant' },
        { value: 'Under Maintenance', label: 'Under Maintenance' },
        { value: 'Reserved', label: 'Reserved' },
        { value: 'Shared Use', label: 'Shared Use' },
        { value: 'Restricted Access', label: 'Restricted Access' },
        { value: 'Pending Handover', label: 'Pending Handover' },
        { value: 'Record Purpose', label: 'Record Purpose' }
      ],
      render: (value) => {
        const getOccupancyColor = (status: string) => {
          switch (status) {
            case 'Owner':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'Tenant':
              return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Sublet':
              return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Employee':
              return 'bg-indigo-100 text-indigo-800 border-indigo-200';
            case 'Vacant':
              return 'bg-gray-100 text-gray-800 border-gray-200';
            case 'Under Maintenance':
              return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'Reserved':
              return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Shared Use':
              return 'bg-teal-100 text-teal-800 border-teal-200';
            case 'Restricted Access':
              return 'bg-red-100 text-red-800 border-red-200';
            case 'Pending Handover':
              return 'bg-amber-100 text-amber-800 border-amber-200';
            case 'Record Purpose':
              return 'bg-slate-100 text-slate-800 border-slate-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        return (
          <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getOccupancyColor(value)}`}>
            {value}
          </span>
        );
      }
    },
    {
      key: 'tags',
      title: 'Tags',
      width: '120px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value) => {
        if (!value || value.trim() === '') {
          return <span className="text-sm text-gray-400">-</span>;
        }

        const tags = value.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag);

        return (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag: string, index: number) => (
              <span
                key={index}
                className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 border border-blue-200"
              >
                {tag}
              </span>
            ))}
          </div>
        );
      }
    },
    {
      key: 'leasable',
      title: 'Leasable',
      width: '100px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All',
      filterOptions: [
        { value: 'Yes', label: 'Yes' },
        { value: 'No', label: 'No' }
      ],
      render: (value) => (
        <span className="text-sm text-gray-700">
          {value}
        </span>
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
        { value: 'Under Review', label: 'Under Review' },
        { value: 'Pending Verification', label: 'Pending Verification' },
        { value: 'Archived', label: 'Archived' },
        { value: 'Deleted', label: 'Deleted' }
      ],
      render: (value) => (
        <StatusBadge status={value} />
      )
    },
    {
      key: 'lastUpdatedOn',
      title: 'Last Updated On',
      width: '140px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value) => (
        <span className="text-sm text-gray-700">
          {value || '-'}
        </span>
      )
    },
    {
      key: 'lastUpdatedBy',
      title: 'Last Updated By',
      width: '160px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value) => (
        <span className="text-sm font-medium text-gray-700">
          {value || '-'}
        </span>
      )
    },
    {
      key: 'remark',
      title: 'Remark',
      width: '200px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: '',
      render: (value) => (
        <span className="text-sm text-gray-700" title={value}>
          {value || '-'}
        </span>
      )
    }
  ];

  // Filter columns based on selected tab
  const columns = React.useMemo(() => {
    if (selectedTab === 'parcel-unit') {
      return allColumns.filter(column =>
        !['lastUpdatedOn', 'lastUpdatedBy', 'remark'].includes(column.key)
      );
    } else if (selectedTab === 'other-area') {
      return allColumns.filter(column =>
        !['lastUpdatedOn', 'lastUpdatedBy', 'remark'].includes(column.key)
      );
    } else if (selectedTab === 'history') {
      return allColumns.filter(column =>
        !['costCenter', 'occupancyStatus', 'tags', 'leasable'].includes(column.key)
      );
    }
    return allColumns;
  }, [selectedTab]);

  // Mock data for filter options
  const propertyOptions: FilterOption[] = [
    { value: 'all', label: 'All Properties' },
    { value: 'tower-a-block', label: 'Tower A Block' },
    { value: 'block-b', label: 'Block B' },
    { value: 'retail-podium', label: 'Retail Podium' },
    { value: 'amenity-block', label: 'Amenity Block' },
    { value: 'main-lobby', label: 'Main Lobby' },
    { value: 'basement-parking', label: 'Basement Parking' },
    { value: 'cassia-block', label: 'Cassia Block' },
    { value: 'service-block', label: 'Service Block' },
    { value: 'industrial-zone-a', label: 'Industrial Zone A' },
    { value: 'academic-block', label: 'Academic Block' },
    { value: 'residency-tower', label: 'Residency Tower' },
    { value: 'medical-block', label: 'Medical Block' },
    { value: 'amenity-level', label: 'Amenity Level' },
    { value: 'penthouse-block', label: 'Penthouse Block' },
    { value: 'office-tower', label: 'Office Tower' }
  ];

  const floorRangeOptions: FilterOption[] = [
    { value: 'all', label: 'All Floor Ranges' },
    { value: 'basement', label: 'Basement (B1-B3)' },
    { value: 'ground', label: 'Ground Floor (G)' },
    { value: 'low', label: 'Low Floor (1-10)' },
    { value: 'mid', label: 'Mid Floor (11-20)' },
    { value: 'high', label: 'High Floor (21-30)' },
    { value: 'premium', label: 'Premium Floor (31+)' }
  ];

  const billingStatusOptions: FilterOption[] = [
    { value: 'all', label: 'All Billing Status' },
    { value: 'current', label: 'Current' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'pending', label: 'Pending' },
    { value: 'paid', label: 'Paid' },
    { value: 'exempted', label: 'Exempted' }
  ];

  // Helper functions for SearchAndFilter
  const updateSearch = (value: string) => {
    setSearchTerm(value);
  };

  const updateFilter = (key: string, value: string) => {
    const actualValue = value === 'all' ? '' : value;
    setFilterValues(prev => {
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
    setFilterValues({});
    setCurrentPage(1);
  };

  const hasActiveFilters = React.useMemo(() => {
    const hasSearchTerm = searchTerm.trim() !== '';
    const hasFilters = Object.entries(filterValues).some(([, value]) => {
      return value && value.trim() !== '' && value !== 'all';
    });
    return hasSearchTerm || hasFilters;
  }, [searchTerm, filterValues]);

  const filteredCount = filteredData.length;
  const totalCount = mockUnitData.length;

  // Apply filtering
  React.useEffect(() => {
    let filtered = mockUnitData;

    // Apply tab filtering first
    if (selectedTab === 'parcel-unit') {
      filtered = filtered.filter(unit => unit.unitType === 'Parcel Unit' && unit.status !== 'Deleted' && unit.status !== 'Archived');
    } else if (selectedTab === 'other-area') {
      filtered = filtered.filter(unit => unit.unitType !== 'Parcel Unit' && unit.status !== 'Deleted' && unit.status !== 'Archived');
    } else if (selectedTab === 'history') {
      filtered = filtered.filter(unit => unit.status === 'Deleted' || unit.status === 'Archived');
    }

    // Apply search term
    if (searchTerm && searchTerm.trim() !== '') {
      filtered = filtered.filter(unit =>
        unit.unitName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unit.unitId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unit.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unit.costCenter.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unit.tags.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply property filter
    if (filterValues.property && filterValues.property.trim() !== '') {
      const selectedProperty = propertyOptions.find(opt => opt.value === filterValues.property);
      if (selectedProperty && selectedProperty.value !== 'all') {
        filtered = filtered.filter(unit =>
          unit.property.toLowerCase().includes(selectedProperty.label.toLowerCase())
        );
      }
    }

    // Apply floor range filter
    if (filterValues.floorRange && filterValues.floorRange.trim() !== '') {
      filtered = filtered.filter(unit => {
        const level = unit.level.toLowerCase();
        switch (filterValues.floorRange) {
          case 'basement':
            return level.includes('b') || level.includes('basement');
          case 'ground':
            return level === 'ground' || level === 'g';
          case 'low':
            const lowNum = parseInt(level);
            return !isNaN(lowNum) && lowNum >= 1 && lowNum <= 10;
          case 'mid':
            const midNum = parseInt(level);
            return !isNaN(midNum) && midNum >= 11 && midNum <= 20;
          case 'high':
            const highNum = parseInt(level);
            return !isNaN(highNum) && highNum >= 21 && highNum <= 30;
          case 'premium':
            const premiumNum = parseInt(level);
            return !isNaN(premiumNum) && premiumNum >= 31;
          default:
            return true;
        }
      });
    }

    // Apply billing status filter
    if (filterValues.billingStatus && filterValues.billingStatus.trim() !== '') {
      filtered = filtered.filter(unit => {
        const unitId = unit.unitId.toLowerCase();
        let mockBillingStatus = 'current';

        if (unitId.includes('a-') || unitId.includes('ph-')) {
          mockBillingStatus = 'paid';
        } else if (unitId.includes('b-') || unitId.includes('c-')) {
          mockBillingStatus = 'current';
        } else if (unitId.includes('shop') || unitId.includes('ad-')) {
          mockBillingStatus = 'overdue';
        } else if (unitId.includes('sr-') || unitId.includes('lot')) {
          mockBillingStatus = 'pending';
        } else if (unit.unitType === 'Common Area' || unit.unitType === 'Facility Area') {
          mockBillingStatus = 'exempted';
        }

        return mockBillingStatus === filterValues.billingStatus;
      });
    }

    setFilteredData(filtered);
    setCurrentPage(1);
  }, [searchTerm, filterValues, selectedTab]);

  const selectionActions = {
    onExport: (selectedRows: UnitData[]) => {
      console.log('Exporting units:', selectedRows.map(row => row.unitName));
    },
    onPrint: (selectedRows: UnitData[]) => {
      console.log('Printing units:', selectedRows.map(row => row.unitName));
    },
    onDelete: (selectedRows: UnitData[]) => {
      console.log('Deleting units:', selectedRows.map(row => row.unitName));
    }
  };

  // Handler functions for edit and delete
  const handleEditUnit = (unit: UnitData) => {
    setEditingUnit(unit);
    setShowEditUnit(true);
  };

  const handleDeleteUnit = (unit: UnitData) => {
    setUnitToDelete(unit);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (unitToDelete) {
      // Update filteredData based on current tab
      setFilteredData(prev => prev.filter(unit => unit.id !== unitToDelete.id));

      // Show success toast
      toast.success(`Unit "${unitToDelete.unitName}" has been deleted successfully`);

      // Close dialog and reset state
      setShowDeleteDialog(false);
      setUnitToDelete(null);
    }
  };

  // Helper function to convert UnitData to EditUnitFormData
  const convertToEditFormData = (unitData: UnitData): any => {
    return {
      unitId: unitData.unitId,
      unitName: unitData.unitName,
      unitDescription: '', // Default empty since UnitData doesn't have this
      unitType: unitData.unitType,
      propertyId: '', // Default empty since UnitData doesn't have this
      level: unitData.level,
      status: unitData.status,
      occupancyStatus: unitData.occupancyStatus,
      tags: unitData.tags ? unitData.tags.split(',').map((tag: string) => tag.trim()) : [],
      unitTypeFields: {}, // Default empty object
      advancedConfig: {
        assignEmployees: false,
        assignResidents: false,
        assignTenants: false,
        ebillingModule: false,
        accessModule: false,
        maintenanceModule: false,
        facilityModule: false,
        tenantModule: false,
        visitorModule: false,
        qrCodeRequired: false,
        visibleForUsers: true,
      }
    };
  };

  // Helper function to convert EditUnitFormData back to UnitData
  const convertFromEditFormData = (formData: any, originalUnit: UnitData): UnitData => {
    return {
      ...originalUnit,
      unitId: formData.unitId,
      unitName: formData.unitName,
      unitType: formData.unitType,
      level: formData.level,
      status: formData.status,
      occupancyStatus: formData.occupancyStatus,
      tags: formData.tags.join(', '),
    };
  };

  const handleEditUnitSave = (formData: any) => {
    if (!editingUnit) return;

    // Convert form data back to UnitData format
    const updatedUnit = convertFromEditFormData(formData, editingUnit);

    // Update the unit with audit trail
    const finalUpdatedUnit: UnitData = {
      ...updatedUnit,
      lastUpdatedOn: new Date().toLocaleDateString('en-GB'),
      lastUpdatedBy: 'Current User'
    };

    // Update filteredData
    setFilteredData(prev => prev.map(unit =>
      unit.id === finalUpdatedUnit.id ? finalUpdatedUnit : unit
    ));

    // Show success toast
    toast.success(`Unit "${finalUpdatedUnit.unitName}" has been updated successfully`);

    // Close drawer and reset state
    setShowEditUnit(false);
    setEditingUnit(null);
  };

  const actions = {
    view: (row: UnitData) => {
      onUnitSelect?.(row.id);
    },
    edit: (row: UnitData) => {
      handleEditUnit(row);
    },
    delete: (row: UnitData) => {
      handleDeleteUnit(row);
    },
    more: (row: UnitData) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="w-8 h-8 p-0 transition-all duration-200 hover:bg-gray-100"
          >
            <MoreHorizontal className="w-4 h-4 text-gray-600" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-48 bg-white/95 backdrop-blur-sm border-gray-200/50"
        >
          <DropdownMenuItem
            className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
            onClick={() => {
              console.log('Duplicate unit:', row.unitName);
            }}
          >
            <Copy className="w-4 h-4 text-[#2B7FFF]" />
            <span>Duplicate Unit</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
            onClick={() => {
              console.log('View QR Code for:', row.unitName);
            }}
          >
            <QrCode className="w-4 h-4 text-[#2B7FFF]" />
            <span>Generate QR Code</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
            onClick={() => {
              console.log('View location for:', row.unitName);
            }}
          >
            <MapPin className="w-4 h-4 text-[#2B7FFF]" />
            <span>View Location</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
            onClick={() => {
              console.log('View history for:', row.unitName);
            }}
          >
            <History className="w-4 h-4 text-[#2B7FFF]" />
            <span>Unit History</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
            onClick={() => {
              console.log('Generate report for:', row.unitName);
            }}
          >
            <FileText className="w-4 h-4 text-[#2B7FFF]" />
            <span>Generate Report</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
            onClick={() => {
              console.log('Export data for:', row.unitName);
            }}
          >
            <Download className="w-4 h-4 text-[#2B7FFF]" />
            <span>Export Data</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {row.status !== 'Archived' && (
            <DropdownMenuItem
              className="flex items-center space-x-2 transition-colors cursor-pointer hover:bg-orange-50"
              onClick={() => {
                console.log('Archive unit:', row.unitName);
              }}
            >
              <Archive className="w-4 h-4 text-orange-600" />
              <span className="text-orange-600">Archive Unit</span>
            </DropdownMenuItem>
          )}
          {row.status !== 'Deleted' && (
            <DropdownMenuItem
              className="flex items-center space-x-2 transition-colors cursor-pointer hover:bg-red-50"
              onClick={() => {
                console.log('Delete unit:', row.unitName);
              }}
            >
              <Trash2 className="w-4 h-4 text-red-600" />
              <span className="text-red-600">Delete Unit</span>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  // Get counts for tab labels
  const parcelUnitCount = mockUnitData.filter(unit => unit.unitType === 'Parcel Unit' && unit.status !== 'Deleted' && unit.status !== 'Archived').length;
  const otherAreaCount = mockUnitData.filter(unit => unit.unitType !== 'Parcel Unit' && unit.status !== 'Deleted' && unit.status !== 'Archived').length;
  const historyCount = mockUnitData.filter(unit => unit.status === 'Deleted' || unit.status === 'Archived').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Unit Management</h1>
          <p className="text-muted-foreground">Manage individual unit information and configurations</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="text-gray-600 border-gray-300 hover:text-gray-800 hover:bg-gray-100"
            onClick={onUnitTemplateConfig}
          >
            <Settings className="w-4 h-4 mr-2" />
            Unit Type
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={() => setShowAddUnit(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <nav className="flex space-x-8" aria-label="Tabs">
            {[
              {
                id: "parcel-unit",
                label: `Parcel Unit (${parcelUnitCount})`,
              },
              {
                id: "other-area",
                label: `Other Area (${otherAreaCount})`,
              },
              {
                id: "history",
                label: `History (${historyCount})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${selectedTab === tab.id
                  ? "border-[#2B7FFF] text-[#2B7FFF]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-500 dark:hover:text-gray-300"
                  }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Search and Filter */}
      <SearchAndFilter
        searchTerm={searchTerm}
        onSearchChange={updateSearch}
        searchPlaceholder="Search units, names, or IDs..."
        quickFilters={[
          {
            value: filterValues.property || "all",
            options: propertyOptions,
            onChange: (value) => updateFilter("property", value),
            placeholder: "Property",
          },
          {
            value: filterValues.floorRange || "all",
            options: floorRangeOptions,
            onChange: (value) => updateFilter("floorRange", value),
            placeholder: "Floor Range",
          },
        ]}
        filteredCount={filteredCount}
        totalCount={totalCount}
        itemName="units"
        advancedFilters={{
          itemsPerPage: {
            value: itemsPerPage.toString(),
            onChange: (value) => setItemsPerPage(parseInt(value)),
          },
          customFilters: [
            {
              value: filterValues.billingStatus || "all",
              onChange: (value) => updateFilter("billingStatus", value),
              options: billingStatusOptions,
              placeholder: "Billing Status",
            },
          ],
        }}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        className="mb-4"
      />

      {/* Table Listings */}
      <TableListings
        data={filteredData}
        columns={columns}
        onRowSelect={(selectedRows) => console.log('Selected units:', selectedRows)}
        onSort={(sortConfig) => console.log('Unit sort config:', sortConfig)}
        pagination={{
          currentPage,
          totalPages,
          totalItems: filteredData.length,
          itemsPerPage,
          onPageChange: setCurrentPage,
          onItemsPerPageChange: setItemsPerPage
        }}
        actions={actions}
        selectionActions={selectionActions}
        enableColumnFilters={true}
      />

      {/* Add Unit Drawer */}
      <AddUnit
        isOpen={showAddUnit}
        onClose={() => setShowAddUnit(false)}
        size="lg"
      />

      {/* Edit Unit Drawer */}
      {editingUnit && (
        <EditUnit
          isOpen={showEditUnit}
          onClose={() => {
            setShowEditUnit(false);
            setEditingUnit(null);
          }}
          unitData={convertToEditFormData(editingUnit)}
          onSave={handleEditUnitSave}
          size="lg"
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent aria-describedby="delete-unit-description">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Unit</AlertDialogTitle>
            <AlertDialogDescription id="delete-unit-description">
              Are you sure you want to delete unit <strong>"{unitToDelete?.unitName}"</strong> (ID: {unitToDelete?.unitId})?
              <br />
              <br />
              This action will mark the unit as deleted and move it to the History section. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => {
              setShowDeleteDialog(false);
              setUnitToDelete(null);
            }}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
            >
              Delete Unit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}