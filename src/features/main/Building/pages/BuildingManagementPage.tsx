import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import {
  Building2,
  MapPin,
  Plus,
  ArrowRight,
  Home,
  Layers
} from 'lucide-react';

interface BuildingProps {
  onNavigate?: (page: string) => void;
}

export default function BuildingManagementPage({ onNavigate }: BuildingProps) {
  const handleCardClick = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
    }
  };

  // Mock data for building statistics
  const buildingStats = {
    totalUnits: 450,
    occupiedUnits: 423,
    totalBlocks: 3,
    totalZones: 8
  };

  const subModules = [
    {
      id: 'building-site',
      title: 'Site',
      description: 'Manage all building sites and properties in your portfolio',
      icon: Building2,
      color: 'bg-blue-500',
      pendingCount: 0,
      stats: [
        { label: 'Total Sites', value: '4 properties' },
        { label: 'Active Sites', value: '2 operational' }
      ]
    },
    {
      id: 'building-blocks',
      title: 'Block',
      description: 'Manage building blocks, floors, and structural layouts',
      icon: Layers,
      color: 'bg-green-500',
      pendingCount: 2,
      stats: [
        { label: 'Total Blocks', value: buildingStats.totalBlocks },
        { label: 'Floors', value: '25 per block' }
      ]
    },
    {
      id: 'building-unit',
      title: 'Unit',
      description: 'Manage individual residential and commercial units',
      icon: Home,
      color: 'bg-emerald-500',
      pendingCount: 3,
      stats: [
        { label: 'Total Units', value: buildingStats.totalUnits },
        { label: 'Occupied', value: buildingStats.occupiedUnits }
      ]
    },
    {
      id: 'building-zone',
      title: 'Zone',
      description: 'Configure access zones, facility areas, and restricted regions',
      icon: MapPin,
      color: 'bg-purple-500',
      pendingCount: 2,
      stats: [
        { label: 'Active Zones', value: buildingStats.totalZones },
        { label: 'Access Points', value: 15 }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Building Management</h1>
          <p className="text-muted-foreground">Comprehensive building management system for property administration</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Building
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Units</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{buildingStats.totalUnits}</div>
            <p className="text-xs text-muted-foreground">Residential units</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Occupied Units</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{buildingStats.occupiedUnits}</div>
            <p className="text-xs text-muted-foreground">Currently occupied</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Building Blocks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600">{buildingStats.totalBlocks}</div>
            <p className="text-xs text-muted-foreground">Main structures</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Access Zones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">{buildingStats.totalZones}</div>
            <p className="text-xs text-muted-foreground">Configured zones</p>
          </CardContent>
        </Card>
      </div>

      {/* Sub-modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {subModules.map((module) => (
          <Card
            key={module.id}
            className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            onClick={() => handleCardClick(module.id)}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-lg ${module.color} flex items-center justify-center`}>
                  <module.icon className="w-6 h-6 text-white" />
                </div>
                {module.pendingCount > 0 && (
                  <Badge variant="destructive" className="bg-red-500">
                    {module.pendingCount}
                  </Badge>
                )}
              </div>
              <div>
                <CardTitle className="text-lg">{module.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {module.stats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{stat.label}:</span>
                    <span className="font-medium">{stat.value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-end pt-2">
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                    Manage
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-start space-y-2"
              onClick={() => handleCardClick('building-site')}
            >
              <Building2 className="w-5 h-5 text-blue-600" />
              <div className="text-left">
                <div className="font-medium">Manage Sites</div>
                <div className="text-xs text-muted-foreground">View and manage properties</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-start space-y-2"
              onClick={() => handleCardClick('building-blocks')}
            >
              <Layers className="w-5 h-5 text-green-600" />
              <div className="text-left">
                <div className="font-medium">Manage Blocks</div>
                <div className="text-xs text-muted-foreground">Building structures and floors</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-start space-y-2"
              onClick={() => handleCardClick('building-unit')}
            >
              <Home className="w-5 h-5 text-emerald-600" />
              <div className="text-left">
                <div className="font-medium">Manage Units</div>
                <div className="text-xs text-muted-foreground">Individual unit management</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-start space-y-2"
              onClick={() => handleCardClick('building-zone')}
            >
              <MapPin className="w-5 h-5 text-purple-600" />
              <div className="text-left">
                <div className="font-medium">Configure Zones</div>
                <div className="text-xs text-muted-foreground">Set up access areas</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Building Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Building Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium">Building Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Property Name:</span>
                  <span>TimeTec Cloud City</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Floors:</span>
                  <span>25 floors per block</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Construction Year:</span>
                  <span>2020</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Developer:</span>
                  <span>TimeTec Development Sdn Bhd</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Occupancy Statistics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Occupancy Rate:</span>
                  <span className="text-green-600">94.0%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Available Units:</span>
                  <span>{buildingStats.totalUnits - buildingStats.occupiedUnits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Parking Slots:</span>
                  <span>500 slots</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Commercial Units:</span>
                  <span>12 units</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}