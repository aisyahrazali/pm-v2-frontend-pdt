import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import {
  Users,
  Search,
  Plus,
  Filter,
  Download,
  MoreHorizontal,
  UserCheck,
  UserX,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User
} from 'lucide-react';

const residentsData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    unit: 'A-12-05',
    email: 'sarah.johnson@email.com',
    phone: '+60 12-345-6789',
    status: 'Active',
    moveInDate: '2023-01-15',
    type: 'Owner'
  },
  {
    id: 2,
    name: 'Michael Chen',
    unit: 'B-08-12',
    email: 'michael.chen@email.com',
    phone: '+60 19-876-5432',
    status: 'Active',
    moveInDate: '2022-11-20',
    type: 'Tenant'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    unit: 'C-15-08',
    email: 'emily.rodriguez@email.com',
    phone: '+60 16-234-5678',
    status: 'Inactive',
    moveInDate: '2023-06-10',
    type: 'Owner'
  },
  {
    id: 4,
    name: 'David Wong',
    unit: 'A-05-15',
    email: 'david.wong@email.com',
    phone: '+60 17-345-6789',
    status: 'Active',
    moveInDate: '2023-03-08',
    type: 'Tenant'
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    unit: 'B-20-03',
    email: 'lisa.anderson@email.com',
    phone: '+60 18-456-7890',
    status: 'Pending',
    moveInDate: '2024-01-15',
    type: 'Owner'
  }
];

export default function ResidentPage() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedStatus, setSelectedStatus] = React.useState('All');

  const filteredResidents = residentsData.filter(resident => {
    const matchesSearch = resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resident.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resident.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || resident.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-600 text-white">Active</Badge>;
      case 'Inactive':
        return <Badge variant="secondary">Inactive</Badge>;
      case 'Pending':
        return <Badge className="bg-yellow-500 text-white">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    return type === 'Owner'
      ? <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">Owner</Badge>
      : <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-300">Tenant</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Resident Management</h1>
          <p className="text-muted-foreground">Manage property residents and their information</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Resident
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Residents</p>
                <p className="text-3xl font-bold">{residentsData.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Residents</p>
                <p className="text-3xl font-bold text-green-600">
                  {residentsData.filter(r => r.status === 'Active').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Owners</p>
                <p className="text-3xl font-bold text-blue-600">
                  {residentsData.filter(r => r.type === 'Owner').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tenants</p>
                <p className="text-3xl font-bold text-purple-600">
                  {residentsData.filter(r => r.type === 'Tenant').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <UserX className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search residents by name, unit, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="border border-input bg-background px-3 py-2 text-sm rounded-md"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Residents Table */}
      <Card>
        <CardHeader>
          <CardTitle>Residents ({filteredResidents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredResidents.map((resident) => (
              <div key={resident.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium">
                    {resident.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{resident.name}</h4>
                      {getTypeBadge(resident.type)}
                      {getStatusBadge(resident.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>Unit {resident.unit}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        <span>{resident.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        <span>{resident.phone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Moved in: {new Date(resident.moveInDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}