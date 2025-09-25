import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import {
  Users,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Mail,
  Phone,
  Settings,
  Edit,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../../../../components/ui/avatar';

export default function AdminPage() {
  const administrators = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@cloudcity.com',
      phone: '+60 12-345 6789',
      role: 'Senior Property Manager',
      department: 'Property Management',
      permissions: ['Full Access', 'User Management', 'Financial Reports'],
      status: 'Active',
      joinDate: '2023-01-15',
      lastLogin: '2024-06-10 09:30 AM'
    },
    {
      id: 2,
      name: 'Sarah Lee',
      email: 'sarah.lee@cloudcity.com',
      phone: '+60 12-234 5678',
      role: 'Assistant Manager',
      department: 'Operations',
      permissions: ['Facility Management', 'Visitor Access', 'Maintenance'],
      status: 'Active',
      joinDate: '2023-03-20',
      lastLogin: '2024-06-10 08:15 AM'
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'michael.chen@cloudcity.com',
      phone: '+60 12-345 7890',
      role: 'Administrator',
      department: 'IT Support',
      permissions: ['System Settings', 'Technical Support'],
      status: 'Active',
      joinDate: '2023-05-10',
      lastLogin: '2024-06-09 05:45 PM'
    },
    {
      id: 4,
      name: 'Emily Wong',
      email: 'emily.wong@cloudcity.com',
      phone: '+60 12-456 7890',
      role: 'Finance Administrator',
      department: 'Finance',
      permissions: ['Financial Reports', 'Billing Management'],
      status: 'Inactive',
      joinDate: '2023-02-28',
      lastLogin: '2024-06-05 02:20 PM'
    }
  ];

  const getStatusBadge = (status: string) => {
    if (status === 'Active') {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>;
    } else {
      return <Badge variant="secondary" className="bg-gray-100 text-gray-800">Inactive</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Administrator Management</h1>
          <p className="text-muted-foreground">Manage building administrators and their access permissions</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Administrator
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Administrators</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{administrators.length}</div>
            <p className="text-xs text-muted-foreground">All users</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">
              {administrators.filter(admin => admin.status === 'Active').length}
            </div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Departments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600">4</div>
            <p className="text-xs text-muted-foreground">Active departments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Pending Invites</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">2</div>
            <p className="text-xs text-muted-foreground">Awaiting response</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Administrator List</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search administrators..."
                  className="pl-10 w-64"
                />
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
            {administrators.map((admin) => (
              <div key={admin.id} className="p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {admin.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <div>
                        <div className="flex items-center space-x-3">
                          <h4 className="font-medium">{admin.name}</h4>
                          {getStatusBadge(admin.status)}
                        </div>
                        <p className="text-sm text-blue-600">{admin.role}</p>
                        <p className="text-sm text-muted-foreground">{admin.department}</p>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {admin.email}
                        </span>
                        <span className="flex items-center">
                          <Phone className="w-3 h-3 mr-1" />
                          {admin.phone}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {admin.permissions.map((permission, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {permission}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <p>Joined: {admin.joinDate} | Last login: {admin.lastLogin}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-1" />
                      Permissions
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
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