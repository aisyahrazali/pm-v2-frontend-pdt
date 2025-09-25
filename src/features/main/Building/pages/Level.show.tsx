import {
  Activity,
  ArrowRightLeft,
  Building2,
  ChevronLeft,
  Edit,
  FileText,
  History,
  Home,
  MoreHorizontal,
  QrCode,
  Settings,
  ShieldOff,
  StickyNote,
  Users,
  Zap
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../../../../components/ui/dropdown-menu';
import { ImageWithFallback } from '../../../../components/ui/ImageWithFallback';
import { Switch } from '../../../../components/ui/switch';
import type { TableListingsColumn } from '../../../../components/ui/table-listings';
import { StatusBadge, TableListings } from '../../../../components/ui/table-listings';
import { LevelEditDrawer } from '../components/Level.editDrawer';

interface LevelDetailProps {
  levelId: string;
  onBack: () => void;
}

interface UnitData {
  id: string;
  unitNumber: string;
  type: string;
  size: string;
  status: string;
  tenant: string;
  monthlyRent: number;
  leaseStart: string;
  leaseEnd: string;
}

// Mock unit data for the level
const mockUnitData: UnitData[] = [
  {
    id: '1',
    unitNumber: 'G-01',
    type: 'Retail Shop',
    size: '1,200 sq ft',
    status: 'Occupied',
    tenant: 'Café Delicious',
    monthlyRent: 4500,
    leaseStart: '2023-01-01',
    leaseEnd: '2025-12-31'
  },
  {
    id: '2',
    unitNumber: 'G-02',
    type: 'Retail Shop',
    size: '800 sq ft',
    status: 'Available',
    tenant: '-',
    monthlyRent: 3200,
    leaseStart: '-',
    leaseEnd: '-'
  },
  {
    id: '3',
    unitNumber: 'G-03',
    type: 'Restaurant',
    size: '2,000 sq ft',
    status: 'Occupied',
    tenant: 'Nasi Lemak Corner',
    monthlyRent: 8500,
    leaseStart: '2024-03-15',
    leaseEnd: '2026-03-14'
  },
  {
    id: '4',
    unitNumber: 'G-04',
    type: 'Retail Shop',
    size: '900 sq ft',
    status: 'Occupied',
    tenant: 'Fashion Boutique',
    monthlyRent: 3800,
    leaseStart: '2023-07-01',
    leaseEnd: '2025-06-30'
  },
  {
    id: '5',
    unitNumber: 'G-05',
    type: 'Service Counter',
    size: '400 sq ft',
    status: 'Maintenance',
    tenant: 'Banking Services',
    monthlyRent: 2200,
    leaseStart: '2024-01-01',
    leaseEnd: '2024-12-31'
  }
];

// Mock level data
const getLevelData = (levelId: string) => {
  const levelDataMap: { [key: string]: any } = {
    '1': {
      levelName: 'Ground Floor - Retail Podium',
      buildingName: 'Pavilion Residences',
      propertyName: 'Tower A - Residential Block',
      levelNumber: 'G',
      type: 'Commercial',
      primaryUse: 'Retail & F&B',
      access: 'Public Access',
      ceiling: '4.5m',
      floorArea: '12,500 sq ft',
      manager: 'Sarah Lee',
      status: 'Active',
      totalUnits: 24,
      availableUnits: 3,
      occupiedUnits: 21,
      occupancyRate: 87.5,
      totalUsers: 156,
      activationRate: 92.3,
      lastInspection: '2024-11-15',
      nextInspection: '2025-02-15',
      image: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=800&h=400&fit=crop',
      floorPlan: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=800&h=600&fit=crop',
      description: 'The ground floor retail podium serves as the commercial heart of Pavilion Residences, featuring high-ceiling spaces perfect for retail outlets, restaurants, and service establishments. With excellent foot traffic from both residents and visitors, this level offers prime commercial opportunities in one of Kuala Lumpur\'s most prestigious locations.',
      composition: {
        'Retail Shops': 15,
        'Restaurants': 5,
        'Service Counters': 3,
        'Storage Areas': 1
      },
      features: [
        'High ceiling design (4.5m)',
        'Natural lighting with large windows',
        'Centralized air conditioning system',
        'Fire safety compliance',
        'Disabled-friendly access',
        'CCTV surveillance coverage',
        'Emergency evacuation routes',
        'Utility connections ready'
      ],
      amenities: [
        'Public Restrooms',
        'ATM Services',
        'Information Counter',
        'Seating Areas',
        'WiFi Coverage',
        'Security Desk',
        'Loading Bay Access',
        'Parking Validation'
      ],
      specifications: {
        'Floor Load Capacity': '5 kN/m²',
        'Ceiling Height': '4.5 meters',
        'Air Conditioning': 'VRV System',
        'Electrical Supply': '3-phase, 415V',
        'Fire Rating': '2-hour fire resistance',
        'Water Supply': 'Pressurized system',
        'Internet': 'Fiber optic ready',
        'Waste Management': 'Centralized collection'
      },
      maintenanceSchedule: {
        'Air Conditioning Service': 'Monthly',
        'Fire System Inspection': 'Quarterly',
        'Electrical Safety Check': 'Bi-annually',
        'Plumbing Maintenance': 'As required',
        'Cleaning Service': 'Daily',
        'Security System Check': 'Monthly'
      },
      emergencyProcedures: {
        'Fire Emergency': 'Activate alarm, evacuate via emergency exits, gather at assembly point in car park area.',
        'Medical Emergency': 'Call 999, provide first aid if trained, clear access for emergency services.',
        'Security Incident': 'Alert security immediately, avoid confrontation, evacuate if necessary.',
        'Utility Failure': 'Report to building management, use emergency lighting, avoid elevators during power outage.',
        'Flood/Water Damage': 'Turn off electrical supply to affected area, contact maintenance team immediately.'
      }
    }
  };

  return levelDataMap[levelId] || levelDataMap['1'];
};

// Unit table columns
const unitColumns: TableListingsColumn<UnitData>[] = [
  {
    key: 'unitNumber',
    title: 'Unit Number',
    sortable: true,
  },
  {
    key: 'type',
    title: 'Type',
    sortable: true,
  },
  {
    key: 'size',
    title: 'Size',
    sortable: false,
  },
  {
    key: 'status',
    title: 'Status',
    sortable: true,
    render: (value: string) => (
      <StatusBadge
        status={value}
        variant={value === 'Occupied' ? 'success' : value === 'Available' ? 'default' : 'warning'}
      />
    )
  },
  {
    key: 'tenant',
    title: 'Tenant',
    sortable: true,
  },
  {
    key: 'monthlyRent',
    title: 'Monthly Rent',
    sortable: true,
    render: (value: number) => `RM ${value.toLocaleString()}`
  },
  {
    key: 'leaseEnd',
    title: 'Lease End',
    sortable: true,
    render: (value: string) => value === '-' ? '-' : new Date(value).toLocaleDateString('en-GB')
  }
];

// Unit list data and configuration

export function LevelDetail({ levelId, onBack }: LevelDetailProps) {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isLevelEditDrawerOpen, setIsLevelEditDrawerOpen] = useState(false);
  const levelData = getLevelData(levelId);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="flex items-center border-gray-300"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl text-h1-gradient">
                {levelData.levelName}
              </h1>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>Level {levelData.levelNumber} • {levelData.buildingName}</span>
              <span>•</span>
              <Badge variant="outline" className="text-xs text-green-700 border-green-200 bg-green-50">
                {levelData.status}
              </Badge>
              <span>•</span>
              <Badge variant="outline" className="text-xs text-blue-700 border-blue-200 bg-blue-50">
                {levelData.type}
              </Badge>
            </div>
          </div>
        </div>

        {/* Action Buttons - positioned inline with title */}
        <div className="flex items-center gap-3">

          <Button
            variant="outline"
            className="text-[#2B7FFF] border-[#2B7FFF]/30 hover:bg-[#2B7FFF]/5 bg-white/70 backdrop-blur-sm font-medium transition-all duration-200 flex items-center gap-2"
            onClick={() => console.log('QR Code functionality will be implemented')}
          >
            <QrCode className="w-4 h-4" />
            QR Code
          </Button>

          <Button
            className="bg-[#2B7FFF] hover:bg-[#2B7FFF]/90 text-white transition-all duration-200 font-medium flex items-center gap-2"
            onClick={() => setIsLevelEditDrawerOpen(true)}
          >
            <Edit className="w-4 h-4" />
            Edit
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="text-gray-600 transition-all duration-200 border border-gray-300 hover:bg-gray-100"
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 bg-white/95 backdrop-blur-sm border-gray-200/50"
            >
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Change level manager')}
              >
                <ArrowRightLeft className="w-4 h-4 text-[#2B7FFF]" />
                <span>Change Level Manager</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Level history functionality will be implemented')}
              >
                <History className="w-4 h-4 text-[#2B7FFF]" />
                <span>Level History</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Generate report')}
              >
                <FileText className="w-4 h-4 text-[#2B7FFF]" />
                <span>Report</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="flex items-center justify-between hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={(e) => e.preventDefault()}
              >
                <div className="flex items-center space-x-2">
                  <ShieldOff className="w-4 h-4 text-[#2B7FFF]" />
                  <span>Disable Level</span>
                </div>
                <Switch
                  defaultChecked={false}
                  onClick={(e) => e.stopPropagation()}
                />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Quick Stats Cards - Updated with dynamic data */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {/* Total Units Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-md">
              <Home className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Total Units</div>
              <div className="text-2xl font-bold text-gray-900">{levelData.totalUnits}</div>
            </div>
          </div>
        </div>

        {/* Occupancy Rate Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-red-100 rounded-md">
              <Users className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Occupancy Rate</div>
              <div className="text-2xl font-bold text-gray-900">{levelData.occupancyRate}%</div>
            </div>
          </div>
        </div>

        {/* Total Users Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-md">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Total Users</div>
              <div className="text-2xl font-bold text-gray-900">{levelData.totalUsers}</div>
            </div>
          </div>
        </div>

        {/* Activation Rate Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-md">
              <Zap className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Activation Rate</div>
              <div className="text-2xl font-bold text-gray-900">{levelData.activationRate || '92'}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <nav className="flex space-x-8" aria-label="Tabs">
            {[
              {
                id: "overview",
                label: "Overview",
              },
              {
                id: "units",
                label: `Units (${mockUnitData.length})`,
              },
              {
                id: "maintenance",
                label: "Maintenance",
              },
              {
                id: "documents",
                label: "Documents",
              },
              {
                id: "notes",
                label: "Notes",
              },
              {
                id: "activity-logs",
                label: "Activity Logs",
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

      {/* Tab Content */}
      <div className="space-y-4">
        {/* Overview Tab Content */}
        {selectedTab === "overview" && (
          <div className="space-y-6">
            {/* First Row - Level Information and Quick Info */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Level Information */}
              <Card className="border-blue-100">
                <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
                  <CardTitle className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Level Information</h3>
                      <p className="mt-1 text-muted-foreground">Level details and basic information</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Level Image */}
                  <div className="w-full">
                    <div className="relative overflow-hidden border border-gray-200 rounded-lg cursor-pointer group">
                      <ImageWithFallback
                        src={levelData.image}
                        alt={`${levelData.levelName} view`}
                        className="object-cover w-full h-64 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Level Description */}
                  <div>
                    <label className="text-sm font-medium text-gray-500">Description</label>
                    <p className="mt-1 text-base leading-relaxed text-gray-900">{levelData.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Info & Unit Composition */}
              <Card className="border-blue-100">
                <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
                  <CardTitle className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Quick Info & Composition</h3>
                      <p className="mt-1 text-muted-foreground">Key metrics and unit breakdown</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Quick Info Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                        <Building2 className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="text-left">
                        <h4 className="text-[14px] font-semibold text-gray-900">Level Details</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Physical specifications</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 ml-11 gap-x-4 gap-y-3">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Level Number</label>
                        <p className="text-base text-gray-900">{levelData.levelNumber}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Type</label>
                        <p className="text-base text-gray-900">{levelData.type}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Primary Use</label>
                        <p className="text-base text-gray-900">{levelData.primaryUse}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Ceiling Height</label>
                        <p className="text-base text-gray-900">{levelData.ceiling}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Floor Area</label>
                        <p className="text-base text-gray-900">{levelData.floorArea}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Last Inspection</label>
                        <p className="text-base text-gray-900">
                          {new Date(levelData.lastInspection).toLocaleDateString('en-GB')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Separator line with horizontal spacing */}
                  <div className="border-b border-gray-200"></div>

                  {/* Unit Composition Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg">
                        <Home className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="text-left">
                        <h4 className="text-[14px] font-semibold text-gray-900">Unit Composition</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Breakdown of unit types</p>
                      </div>
                    </div>
                    <div className="space-y-3 ml-11">
                      {Object.entries(levelData.composition).map(([type, count]) => (
                        <div key={type} className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{type}</span>
                          <span className="font-medium">{String(count)} units</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Units Tab Content */}
        {selectedTab === "units" && (
          <div className="space-y-6">
            <TableListings
              data={mockUnitData}
              columns={unitColumns}
            />
          </div>
        )}

        {/* Maintenance Tab Content */}
        {selectedTab === "maintenance" && (
          <Card className="bg-white border-blue-100">
            <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                    <Settings className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3>Maintenance Management</h3>
                    <p className="text-muted-foreground mt-0.5">Level maintenance scheduling and tracking</p>
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <Settings className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="mb-2 text-lg font-medium text-gray-900">Maintenance System Coming Soon</h3>
              <p className="mb-4 text-gray-600">Comprehensive maintenance scheduling, work order management, and preventive maintenance tracking will be available soon.</p>
              <div className="max-w-md p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
                <h4 className="mb-2 font-medium text-blue-900">Planned Features:</h4>
                <ul className="space-y-1 text-sm text-left text-blue-800">
                  <li>• Preventive maintenance scheduling</li>
                  <li>• Work order creation and tracking</li>
                  <li>• Equipment maintenance history</li>
                  <li>• Technician assignment and notifications</li>
                  <li>• Maintenance cost tracking and reporting</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Documents Tab Content */}
        {selectedTab === "documents" && (
          <Card className="bg-white border-blue-100">
            <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3>Documents & Attachments</h3>
                    <p className="text-muted-foreground mt-0.5">Level documentation and file management</p>
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="mb-2 text-lg font-medium text-gray-900">Document Management Coming Soon</h3>
              <p className="mb-4 text-gray-600">Comprehensive document storage, version control, and file sharing capabilities for level management will be available soon.</p>
              <div className="max-w-md p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
                <h4 className="mb-2 font-medium text-blue-900">Planned Features:</h4>
                <ul className="space-y-1 text-sm text-left text-blue-800">
                  <li>• Secure document upload and storage</li>
                  <li>• Version control and document history</li>
                  <li>• Category-based file organization</li>
                  <li>• Bulk download and export options</li>
                  <li>• Document sharing with tenants and staff</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notes Tab Content */}
        {selectedTab === "notes" && (
          <Card className="bg-white border-blue-100">
            <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                    <StickyNote className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3>Notes & Observations</h3>
                    <p className="text-muted-foreground mt-0.5">Level notes and important observations</p>
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <StickyNote className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="mb-2 text-lg font-medium text-gray-900">Notes System Coming Soon</h3>
              <p className="mb-4 text-gray-600">Comprehensive note-taking and observation tracking system for level management will be available soon.</p>
              <div className="max-w-md p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
                <h4 className="mb-2 font-medium text-blue-900">Planned Features:</h4>
                <ul className="space-y-1 text-sm text-left text-blue-800">
                  <li>• Rich text note creation and editing</li>
                  <li>• Note categorization and tagging</li>
                  <li>• Photo attachments and annotations</li>
                  <li>• Collaborative notes with team members</li>
                  <li>• Note search and filtering capabilities</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Activity Logs Tab Content */}
        {selectedTab === "activity-logs" && (
          <Card className="bg-white border-blue-100">
            <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3>Activity Logs & Audit Trail</h3>
                    <p className="text-muted-foreground mt-0.5">Level activity tracking and system logs</p>
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <Activity className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="mb-2 text-lg font-medium text-gray-900">Activity Logging Coming Soon</h3>
              <p className="mb-4 text-gray-600">Comprehensive activity tracking and audit trail system for level management operations will be available soon.</p>
              <div className="max-w-md p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
                <h4 className="mb-2 font-medium text-blue-900">Planned Features:</h4>
                <ul className="space-y-1 text-sm text-left text-blue-800">
                  <li>• Real-time activity monitoring</li>
                  <li>• User action audit trails</li>
                  <li>• System change logs and history</li>
                  <li>• Automated alert notifications</li>
                  <li>• Activity reporting and analytics</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Edit Level Drawer */}
      <LevelEditDrawer
        isOpen={isLevelEditDrawerOpen}
        onClose={() => setIsLevelEditDrawerOpen(false)}
        levelData={levelData}
      />
    </div>
  );
}