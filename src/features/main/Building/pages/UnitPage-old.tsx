import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import {
  Home,
  Plus,
  Search,
  Edit,
  Trash2,
  Users,
  Key,
  DollarSign,
  Calendar,
  MapPin,
  Filter,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Building2
} from 'lucide-react';
import { useState } from 'react';

// Mock data for units
const mockUnits = [
  {
    id: 1,
    unitNumber: 'A-01-01',
    block: 'Block A',
    floor: 1,
    type: 'Studio',
    size: 650,
    status: 'Occupied',
    tenant: 'John Smith',
    monthlyRent: 1200,
    leaseStart: '2024-01-15',
    leaseEnd: '2024-12-15',
    keyStatus: 'Issued',
    lastMaintenance: '2024-04-20'
  },
  {
    id: 2,
    unitNumber: 'A-01-02',
    block: 'Block A',
    floor: 1,
    type: '1 Bedroom',
    size: 850,
    status: 'Available',
    tenant: null,
    monthlyRent: 1500,
    leaseStart: null,
    leaseEnd: null,
    keyStatus: 'Available',
    lastMaintenance: '2024-05-10'
  },
  {
    id: 3,
    unitNumber: 'A-02-05',
    block: 'Block A',
    floor: 2,
    type: '2 Bedroom',
    size: 1200,
    status: 'Occupied',
    tenant: 'Sarah Johnson',
    monthlyRent: 2000,
    leaseStart: '2023-08-01',
    leaseEnd: '2025-07-31',
    keyStatus: 'Issued',
    lastMaintenance: '2024-03-15'
  },
  {
    id: 4,
    unitNumber: 'B-03-08',
    block: 'Block B',
    floor: 3,
    type: '3 Bedroom',
    size: 1500,
    status: 'Maintenance',
    tenant: null,
    monthlyRent: 2500,
    leaseStart: null,
    leaseEnd: null,
    keyStatus: 'Restricted',
    lastMaintenance: '2024-06-01'
  },
  {
    id: 5,
    unitNumber: 'B-05-12',
    block: 'Block B',
    floor: 5,
    type: '2 Bedroom',
    size: 1100,
    status: 'Reserved',
    tenant: 'Michael Chen',
    monthlyRent: 1800,
    leaseStart: '2024-07-01',
    leaseEnd: '2025-06-30',
    keyStatus: 'Pending',
    lastMaintenance: '2024-05-25'
  },
  {
    id: 6,
    unitNumber: 'C-10-15',
    block: 'Block C',
    floor: 10,
    type: 'Penthouse',
    size: 2500,
    status: 'Occupied',
    tenant: 'David Wilson',
    monthlyRent: 4500,
    leaseStart: '2023-12-01',
    leaseEnd: '2025-11-30',
    keyStatus: 'Issued',
    lastMaintenance: '2024-02-28'
  }
];

export default function UnitPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBlock, setSelectedBlock] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredUnits = mockUnits.filter(unit => {
    const matchesSearch = unit.unitNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (unit.tenant && unit.tenant.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesBlock = selectedBlock === 'All' || unit.block === selectedBlock;
    const matchesStatus = selectedStatus === 'All' || unit.status === selectedStatus;
    return matchesSearch && matchesBlock && matchesStatus;
  });

  const getUnitStats = () => {
    return {
      totalUnits: mockUnits.length,
      occupiedUnits: mockUnits.filter(u => u.status === 'Occupied').length,
      availableUnits: mockUnits.filter(u => u.status === 'Available').length,
      maintenanceUnits: mockUnits.filter(u => u.status === 'Maintenance').length,
      avgRent: Math.round(mockUnits.reduce((sum, unit) => sum + unit.monthlyRent, 0) / mockUnits.length)
    };
  };

  const stats = getUnitStats();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Occupied':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'Available':
        return <Home className="w-4 h-4 text-blue-500" />;
      case 'Maintenance':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'Reserved':
        return <Key className="w-4 h-4 text-purple-500" />;
      default:
        return <XCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Occupied':
        return <Badge className="text-green-800 bg-green-100 border-green-200">Occupied</Badge>;
      case 'Available':
        return <Badge className="text-blue-800 bg-blue-100 border-blue-200">Available</Badge>;
      case 'Maintenance':
        return <Badge className="text-yellow-800 bg-yellow-100 border-yellow-200">Maintenance</Badge>;
      case 'Reserved':
        return <Badge className="text-purple-800 bg-purple-100 border-purple-200">Reserved</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getKeyStatusBadge = (keyStatus: string) => {
    switch (keyStatus) {
      case 'Issued':
        return <Badge variant="outline" className="text-green-600 border-green-300">Issued</Badge>;
      case 'Available':
        return <Badge variant="outline" className="text-blue-600 border-blue-300">Available</Badge>;
      case 'Pending':
        return <Badge variant="outline" className="text-yellow-600 border-yellow-300">Pending</Badge>;
      case 'Restricted':
        return <Badge variant="outline" className="text-red-600 border-red-300">Restricted</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Unit Management</h1>
          <p className="text-muted-foreground">Manage individual residential and commercial units</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add New Unit
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Units</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{stats.totalUnits}</div>
            <p className="text-xs text-muted-foreground">All units</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Occupied</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{stats.occupiedUnits}</div>
            <p className="text-xs text-muted-foreground">Currently occupied</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{stats.availableUnits}</div>
            <p className="text-xs text-muted-foreground">Ready for rent</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Maintenance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600">{stats.maintenanceUnits}</div>
            <p className="text-xs text-muted-foreground">Under maintenance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Avg. Rent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">${stats.avgRent}</div>
            <p className="text-xs text-muted-foreground">Per month</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter Units
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                <Input
                  placeholder="Search by unit number or tenant name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {['All', 'Block A', 'Block B', 'Block C'].map((block) => (
                <Button
                  key={block}
                  variant={selectedBlock === block ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedBlock(block)}
                >
                  {block}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              {['All', 'Occupied', 'Available', 'Maintenance', 'Reserved'].map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Units List */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredUnits.map((unit) => (
          <Card key={unit.id} className="transition-all duration-200 hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                    <Home className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{unit.unitNumber}</CardTitle>
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Building2 className="w-3 h-3" />
                      {unit.block} • Floor {unit.floor}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(unit.status)}
                  {getStatusBadge(unit.status)}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Unit Details */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="font-medium">{unit.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Size:</span>
                    <span className="font-medium">{unit.size} sq ft</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <DollarSign className="w-3 h-3" />
                      Rent:
                    </span>
                    <span className="font-medium">${unit.monthlyRent}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Key className="w-3 h-3" />
                      Key:
                    </span>
                    <span>{getKeyStatusBadge(unit.keyStatus)}</span>
                  </div>
                </div>

                {/* Tenant Information */}
                {unit.tenant ? (
                  <div className="pt-3 space-y-2 text-sm border-t">
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Users className="w-3 h-3" />
                        Tenant:
                      </span>
                      <span className="font-medium">{unit.tenant}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        Lease:
                      </span>
                      <span className="text-xs">{unit.leaseStart} to {unit.leaseEnd}</span>
                    </div>
                  </div>
                ) : (
                  <div className="pt-3 text-sm border-t">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-medium text-blue-600">Available for lease</span>
                    </div>
                  </div>
                )}

                {/* Maintenance Info */}
                <div className="pt-3 text-sm border-t">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Maintenance:</span>
                    <span>{unit.lastMaintenance}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    <MapPin className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUnits.length === 0 && (
        <Card>
          <CardContent className="py-8 text-center">
            <Home className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="mb-2 text-lg font-medium text-gray-900">No units found</h3>
            <p className="text-muted-foreground">No units match your current search criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}