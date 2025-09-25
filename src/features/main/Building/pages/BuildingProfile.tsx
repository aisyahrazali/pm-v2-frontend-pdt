import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import {
  Building2,
  MapPin,
  Plus,
  Edit,
  Eye,
  Search,
  Filter
} from 'lucide-react';

const buildingProfiles = [
  {
    id: 1,
    name: 'Skyline Towers',
    type: 'Residential',
    address: '123 Marina Bay, Singapore',
    totalBlocks: 3,
    totalUnits: 450,
    occupiedUnits: 392,
    managementCompany: 'Property Plus Pte Ltd',
    status: 'active'
  },
  {
    id: 2,
    name: 'Commercial Hub',
    type: 'Commercial',
    address: '456 Business District, Singapore',
    totalBlocks: 1,
    totalUnits: 120,
    occupiedUnits: 98,
    managementCompany: 'CommercialCare Ltd',
    status: 'active'
  },
  {
    id: 3,
    name: 'Green Valley Mall',
    type: 'Mall',
    address: '789 Shopping Avenue, Singapore',
    totalBlocks: 2,
    totalUnits: 85,
    occupiedUnits: 78,
    managementCompany: 'Retail Management Solutions',
    status: 'active'
  }
];

export default function BuildingProfile() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Building Profile</h1>
          <p className="text-muted-foreground">Manage building information, types, and basic property details</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Building
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="w-5 h-5" />
              <span>Building Profiles</span>
            </CardTitle>
            <div className="flex space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search buildings..." className="pl-9 w-64" />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {buildingProfiles.map((building) => (
              <div key={building.id} className="p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg">{building.name}</h3>
                      <Badge
                        variant={building.type === 'Residential' ? 'default' : building.type === 'Commercial' ? 'secondary' : 'outline'}
                        className={
                          building.type === 'Residential' ? 'bg-blue-100 text-blue-800' :
                            building.type === 'Commercial' ? 'bg-green-100 text-green-800' :
                              'bg-purple-100 text-purple-800'
                        }
                      >
                        {building.type}
                      </Badge>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {building.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {building.address}
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Blocks:</span>
                        <span className="ml-2">{building.totalBlocks}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Total Units:</span>
                        <span className="ml-2">{building.totalUnits}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Occupied:</span>
                        <span className="ml-2 text-green-600">{building.occupiedUnits}/{building.totalUnits}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Management: {building.managementCompany}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}