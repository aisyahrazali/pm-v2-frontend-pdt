import {
  ArrowRightLeft,
  ChevronLeft,
  Edit,
  FileText,
  History,
  Home,
  MoreHorizontal,
  QrCode,
  ShieldOff,
  Users
} from "lucide-react";
import React, { useState } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../../components/ui/dropdown-menu";
import { Switch } from "../../../../components/ui/switch";
import { PropertyCombinedStatisticsTab } from "../components/Property.CombinedStatisticsTab";
import { PropertyEditDrawer } from "../components/Property.editDrawer";
import { PropertyLevelUnitsTab } from "../components/Property.LevelUnitsTab";
import { PropertyOverviewTab } from "../components/Property.OverviewTab";
import { PropertySystemTab } from "../components/Property.SystemTab";
import type { Property } from "../pages/Property.listPage";

interface PropertyDetailProps {
  propertyId: string;
  onBack: () => void;
}

export function PropertyDetail({
  propertyId,
  onBack,
}: PropertyDetailProps) {
  // Tab navigation state
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Edit Property drawer state
  const [isPropertyEditDrawerOpen, setIsPropertyEditDrawerOpen] = useState(false);

  // Property data state for updates
  const [propertyData, setPropertyData] = useState<PropertyWithFacilities | null>(null);

  // Add property field for consistency with the existing typing
  interface PropertyWithFacilities extends Property {
    facilities: number;
  }

  // Mock property data - in a real app, this would come from an API
  const mockPropertyData: PropertyWithFacilities[] = [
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
      facilities: 12,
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
      facilities: 18,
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
      facilities: 8,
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
      facilities: 15,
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
      facilities: 10,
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
      facilities: 25,
    },
  ];

  // Find the current property
  const currentProperty = propertyId ?
    mockPropertyData.find(property => property.id === propertyId) :
    mockPropertyData[0]; // Default to first property if no ID provided

  // If property not found, use fallback data
  const property = currentProperty || {
    id: "000",
    name: "Skyline Residences",
    abbreviation: "SR-000",
    type: "Residential",
    levels: 20,
    units: 400,
    occupancy: 380,
    occupancyRate: 95,
    activationRate: 90,
    users: 950,
    activation: "2024-01-01",
    status: "Active",
    address: "Unknown Location",
    rentRange: "$1,500 - $3,000",
    manager: "Unknown Manager",
    category: "Residential",
    dateAdded: "2024-01-01",
    lastUpdated: "2024-08-11",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
    facilities: 20,
  };

  // Use updated property data or original property data
  const displayProperty = propertyData || property;

  // Handler for property update
  const handlePropertyUpdate = (updatedProperty: PropertyWithFacilities) => {
    setPropertyData(updatedProperty);
    console.log('Property updated:', updatedProperty);
  };

  // Calculate property statistics
  const propertyStats = React.useMemo(() => {
    const occupancyRate = 87.5;
    const totalRevenue = 145000;
    const maintenanceRequests = 8;
    const activeUsers = Math.floor(displayProperty.units * 0.75); // 75% of units have active users
    const activeUnits = Math.floor(displayProperty.units * 0.83); // 83% of units are active

    return {
      totalUnits: parseInt(displayProperty.units.toString()),
      occupancyRate,
      totalRevenue,
      maintenanceRequests,
      facilitiesCount: parseInt(displayProperty.facilities.toString()),
      activeUsers,
      activeUnits
    };
  }, [displayProperty]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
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
                {displayProperty.name}
              </h1>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>{displayProperty.address}</span>
              <span>•</span>
              <Badge variant="outline" className="text-xs text-blue-700 border-blue-200 bg-blue-50">
                {displayProperty.type}
              </Badge>
              <span>•</span>
              <Badge variant="outline" className={`text-xs ${displayProperty.status === 'Active'
                ? 'bg-green-50 text-green-700 border-green-200'
                : displayProperty.status === 'Under Construction'
                  ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                  : 'bg-gray-50 text-gray-700 border-gray-200'
                }`}>
                {displayProperty.status}
              </Badge>
            </div>
          </div>
        </div>

        {/* Action Buttons - positioned inline with title */}
        <div className="flex items-center gap-3">

          <Button
            variant="outline"
            className="text-[#2B7FFF] border-[#2B7FFF]/30 hover:bg-[#2B7FFF]/5 bg-white/70 backdrop-blur-sm font-medium transition-all duration-200 flex items-center gap-2"
            onClick={() => console.log('QR Code functionality not yet implemented')}
          >
            <QrCode className="w-4 h-4" />
            QR Code
          </Button>

          <Button
            className="bg-[#2B7FFF] hover:bg-[#2B7FFF]/90 text-white transition-all duration-200 font-medium flex items-center gap-2"
            onClick={() => setIsPropertyEditDrawerOpen(true)}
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
                onClick={() => console.log('Change Property Manager')}
              >
                <ArrowRightLeft className="w-4 h-4 text-[#2B7FFF]" />
                <span>Change Manager</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Property History')}
              >
                <History className="w-4 h-4 text-[#2B7FFF]" />
                <span>Property History</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Generate report')}
              >
                <FileText className="w-4 h-4 text-[#2B7FFF]" />
                <span>Generate Report</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="flex items-center justify-between hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={(e) => e.preventDefault()}
              >
                <div className="flex items-center space-x-2">
                  <ShieldOff className="w-4 h-4 text-[#2B7FFF]" />
                  <span>Disable Property</span>
                </div>
                <Switch
                  defaultChecked={property.status === 'Active'}
                  className="w-6 h-4"
                  onClick={(e) => e.stopPropagation()}
                />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {/* Total Units Card */}
        <div className="p-6 transition-shadow duration-200 bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-md">
              <Home className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Total Units</div>
              <div className="text-2xl font-bold text-gray-900">{propertyStats.totalUnits}</div>
            </div>
          </div>
        </div>

        {/* Occupancy Rate Card */}
        <div className="p-6 transition-shadow duration-200 bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-md">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Occupancy Rate</div>
              <div className="text-2xl font-bold text-gray-900">{propertyStats.occupancyRate}%</div>
            </div>
          </div>
        </div>

        {/* Active User Card */}
        <div className="p-6 transition-shadow duration-200 bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-md">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Active User</div>
              <div className="text-2xl font-bold text-gray-900">{propertyStats.activeUsers}</div>
            </div>
          </div>
        </div>

        {/* Active Unit Card */}
        <div className="p-6 transition-shadow duration-200 bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-md">
              <Home className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Active Unit</div>
              <div className="text-2xl font-bold text-gray-900">{propertyStats.activeUnits}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <nav className="flex space-x-8 border-b border-gray-200 dark:border-gray-700" aria-label="Property Tabs">
        {[
          {
            id: "overview",
            label: "Overview",
          },
          {
            id: "statistics",
            label: "Level & Units",
          },
          {
            id: "building",
            label: "Analytics & Heatmap",
          },
          {
            id: "system",
            label: "System",
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${activeTab === tab.id
              ? "border-blue-500 text-blue-600 dark:text-blue-400"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "overview" && <PropertyOverviewTab property={displayProperty} />}
        {activeTab === "statistics" && <PropertyLevelUnitsTab property={displayProperty} />}
        {activeTab === "building" && <PropertyCombinedStatisticsTab property={displayProperty} />}
        {activeTab === "system" && <PropertySystemTab property={displayProperty} onBack={onBack} />}
      </div>

      {/* Edit Property Drawer */}
      <PropertyEditDrawer
        isOpen={isPropertyEditDrawerOpen}
        onClose={() => setIsPropertyEditDrawerOpen(false)}
        propertyData={displayProperty}
        onPropertyUpdated={handlePropertyUpdate}
        size="55%"
      />
    </div>
  );
}