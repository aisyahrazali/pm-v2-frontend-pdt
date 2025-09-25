import {
  Briefcase,
  Building2,
  Calendar,
  FileText,
  Flag,
  Mail,
  Phone,
  Plus,
  Search,
  User,
  UserCheck,
  UserCircle,
  Users,
  Wrench,
  X
} from 'lucide-react';
import React from 'react';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Input } from '../../../../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../../components/ui/select';
import { Separator } from '../../../../components/ui/separator';
import { getStatusBadge } from '../assets/Unit.helpers';

// Helper function for occupant type color coding
const getOccupantTypeBadge = (type: string) => {
  const colorMap: Record<string, string> = {
    'Family Member': 'bg-blue-50 text-blue-700 border-blue-200',
    'Domestic Worker': 'bg-green-50 text-green-700 border-green-200',
    'Pet': 'bg-amber-50 text-amber-700 border-amber-200',
    'Caregiver': 'bg-purple-50 text-purple-700 border-purple-200',
    'Guest': 'bg-orange-50 text-orange-700 border-orange-200'
  };

  return colorMap[type] || 'bg-gray-50 text-gray-700 border-gray-200';
};

// Helper function for resident type color coding  
const getResidentTypeBadge = (type: string) => {
  const colorMap: Record<string, string> = {
    'Unit Owner': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Unit Member': 'bg-teal-50 text-teal-700 border-teal-200'
  };

  return colorMap[type] || 'bg-slate-50 text-slate-700 border-slate-200';
};

interface TabContentOccupancyProps {
  occupantsSearchTerm: string;
  setOccupantsSearchTerm: (term: string) => void;
  occupantsTypeFilter: string;
  setOccupantsTypeFilter: (filter: string) => void;
}

// Individual search and filter states for each card
interface CardSearchState {
  searchTerm: string;
  filterType: string;
}

// Enhanced mock data with structured resident types and more tenant data
const enhancedMockData = {
  residents: [
    {
      id: 1,
      name: 'Ahmad Ibrahim bin Hassan',
      phone: '+60 12-345 6789',
      email: 'ahmad.ibrahim@gmail.com',
      icNumber: '850215-08-1234',
      ownershipPercentage: 60,
      isPrimary: true,
      type: 'Unit Owner',
      status: 'Active',
      joinDate: '15/01/2022',
      address: 'No. 123, Jalan Harmoni 3, Shah Alam, Selangor'
    },
    {
      id: 2,
      name: 'Siti Aisyah binti Ahmad',
      phone: '+60 19-876 5432',
      email: 'siti.aisyah@gmail.com',
      icNumber: '881205-08-5678',
      ownershipPercentage: 40,
      isPrimary: false,
      type: 'Unit Member',
      status: 'Active',
      joinDate: '15/01/2022',
      address: 'No. 123, Jalan Harmoni 3, Shah Alam, Selangor'
    },
    {
      id: 3,
      name: 'Nurul Hafiza binti Ahmad',
      phone: '+60 17-234 5678',
      email: 'nurul.hafiza@gmail.com',
      icNumber: '041115-08-9012',
      ownershipPercentage: 0,
      isPrimary: false,
      type: 'Unit Member',
      status: 'Active',
      joinDate: '20/06/2023',
      address: 'No. 123, Jalan Harmoni 3, Shah Alam, Selangor'
    }
  ],
  tenants: [
    {
      id: 1,
      name: 'Lim Wei Ming',
      phone: '+60 16-789 0123',
      email: 'weiming.lim@gmail.com',
      leaseStart: '01/03/2024',
      leaseEnd: '28/02/2026',
      monthlyRent: 'RM 2,800',
      status: 'Active',
      isPrimary: true,
      emergencyContact: 'Mrs. Lim Sook Hua',
      emergencyPhone: '+60 12-567 8901',
      occupation: 'Software Engineer',
      employer: 'TechCorp Malaysia'
    },
    {
      id: 2,
      name: 'Chen Li Hua',
      phone: '+60 18-456 7890',
      email: 'lihua.chen@gmail.com',
      leaseStart: '01/03/2024',
      leaseEnd: '28/02/2026',
      monthlyRent: 'RM 2,800',
      status: 'Active',
      isPrimary: false,
      emergencyContact: 'Mr. Chen Wei Dong',
      emergencyPhone: '+60 19-345 6789',
      occupation: 'Marketing Manager',
      employer: 'Creative Solutions Sdn Bhd'
    },
    {
      id: 3,
      name: 'Raj Kumar a/l Suresh',
      phone: '+60 12-678 9012',
      email: 'raj.kumar@gmail.com',
      leaseStart: '15/07/2023',
      leaseEnd: '14/07/2025',
      monthlyRent: 'RM 2,500',
      status: 'Active',
      isPrimary: false,
      emergencyContact: 'Mrs. Priya Devi',
      emergencyPhone: '+60 17-890 1234',
      occupation: 'Financial Consultant',
      employer: 'Alpha Finance Group'
    }
  ],
  employees: [
    {
      id: 'EMP101',
      name: 'Ahmad Maintenance',
      role: 'Technician',
      phone: '+603-2168-9001',
      email: 'ahmad.maint@pavilion.com.my',
      status: 'Active',
      department: 'Technical Services',
      joinDate: '01/06/2020',
      supervisor: 'Encik Ramli Hassan'
    },
    {
      id: 'EMP102',
      name: 'Siti Cleaner',
      role: 'Housekeeper',
      phone: '+603-2168-9002',
      email: 'siti.clean@pavilion.com.my',
      status: 'Active',
      department: 'Housekeeping Services',
      joinDate: '15/03/2021',
      supervisor: 'Puan Aminah Ibrahim'
    },
    {
      id: 'EMP103',
      name: 'Rahman Security',
      role: 'Security',
      phone: '+603-2168-9003',
      email: 'rahman.sec@pavilion.com.my',
      status: 'Active',
      department: 'Security Services',
      joinDate: '10/08/2019',
      supervisor: 'Encik Azman Yusof'
    }
  ],
  occupants: [
    {
      name: 'Muhammad Danial bin Ahmad',
      type: 'Family Member',
      relationship: 'Son',
      icNumber: '101025-08-9012',
      age: '13 years old',
      notes: 'Secondary school student'
    },
    {
      name: 'Maria Santos',
      type: 'Domestic Worker',
      relationship: 'Helper',
      passport: 'P1234567',
      nationality: 'Philippines',
      notes: 'Full-time domestic helper, work permit valid until Dec 2025'
    },
    {
      name: 'Fluffy',
      type: 'Pet',
      relationship: 'Cat',
      description: 'Persian Cat, White',
      age: '3 years old',
      notes: 'Vaccinated, registered with building management'
    },
    {
      name: 'Mrs. Lim Ah Choo',
      type: 'Caregiver',
      relationship: 'Elderly Care',
      icNumber: '550315-08-7890',
      nationality: 'Malaysian',
      notes: 'Part-time caregiver for elderly residents'
    },
    {
      name: 'John Smith',
      type: 'Guest',
      relationship: 'Long-term Guest',
      passport: 'GB123456789',
      nationality: 'United Kingdom',
      notes: 'Business associate staying for 3 months'
    }
  ]
};

export function TabContentOccupancy({
  occupantsSearchTerm,
  setOccupantsSearchTerm,
  occupantsTypeFilter,
  setOccupantsTypeFilter
}: TabContentOccupancyProps) {
  const [residentsState, setResidentsState] = React.useState<CardSearchState>({ searchTerm: '', filterType: 'all' });
  const [tenantsState, setTenantsState] = React.useState<CardSearchState>({ searchTerm: '', filterType: 'all' });
  const [employeesState, setEmployeesState] = React.useState<CardSearchState>({ searchTerm: '', filterType: 'all' });
  // Use the props for occupants state instead of local state
  const occupantsState = {
    searchTerm: occupantsSearchTerm,
    filterType: occupantsTypeFilter
  };

  // Filter functions for each card
  const filterResidents = (residents: typeof enhancedMockData.residents) => {
    return residents.filter(resident => {
      if (!residentsState.searchTerm && residentsState.filterType === 'all') return true;

      const matchesSearch = !residentsState.searchTerm ||
        resident.name.toLowerCase().includes(residentsState.searchTerm.toLowerCase()) ||
        resident.email.toLowerCase().includes(residentsState.searchTerm.toLowerCase()) ||
        resident.phone.toLowerCase().includes(residentsState.searchTerm.toLowerCase()) ||
        resident.icNumber.toLowerCase().includes(residentsState.searchTerm.toLowerCase());

      const matchesType = residentsState.filterType === 'all' ||
        (residentsState.filterType === 'unit-owner' && resident.type === 'Unit Owner') ||
        (residentsState.filterType === 'unit-member' && resident.type === 'Unit Member');

      return matchesSearch && matchesType;
    });
  };

  const filterTenants = (tenants: typeof enhancedMockData.tenants) => {
    return tenants.filter(tenant => {
      if (!tenantsState.searchTerm && tenantsState.filterType === 'all') return true;

      const matchesSearch = !tenantsState.searchTerm ||
        tenant.name.toLowerCase().includes(tenantsState.searchTerm.toLowerCase()) ||
        tenant.email.toLowerCase().includes(tenantsState.searchTerm.toLowerCase()) ||
        tenant.phone.toLowerCase().includes(tenantsState.searchTerm.toLowerCase()) ||
        tenant.monthlyRent.toLowerCase().includes(tenantsState.searchTerm.toLowerCase()) ||
        tenant.occupation.toLowerCase().includes(tenantsState.searchTerm.toLowerCase()) ||
        tenant.employer.toLowerCase().includes(tenantsState.searchTerm.toLowerCase());

      const matchesType = tenantsState.filterType === 'all' ||
        (tenantsState.filterType === 'primary' && tenant.isPrimary) ||
        (tenantsState.filterType === 'secondary' && !tenant.isPrimary);

      return matchesSearch && matchesType;
    });
  };

  const filterEmployees = (employees: typeof enhancedMockData.employees) => {
    return employees.filter(employee => {
      if (!employeesState.searchTerm && employeesState.filterType === 'all') return true;

      const matchesSearch = !employeesState.searchTerm ||
        employee.name.toLowerCase().includes(employeesState.searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(employeesState.searchTerm.toLowerCase()) ||
        employee.phone.toLowerCase().includes(employeesState.searchTerm.toLowerCase()) ||
        employee.role.toLowerCase().includes(employeesState.searchTerm.toLowerCase()) ||
        employee.id.toLowerCase().includes(employeesState.searchTerm.toLowerCase()) ||
        employee.department.toLowerCase().includes(employeesState.searchTerm.toLowerCase());

      const matchesType = employeesState.filterType === 'all' ||
        employee.role.toLowerCase() === employeesState.filterType.toLowerCase();

      return matchesSearch && matchesType;
    });
  };

  const filterOccupants = (occupants: typeof enhancedMockData.occupants) => {
    return occupants.filter(occupant => {
      if (!occupantsState.searchTerm && occupantsState.filterType === 'all') return true;

      const matchesSearch = !occupantsState.searchTerm ||
        occupant.name.toLowerCase().includes(occupantsState.searchTerm.toLowerCase()) ||
        occupant.relationship.toLowerCase().includes(occupantsState.searchTerm.toLowerCase()) ||
        occupant.type.toLowerCase().includes(occupantsState.searchTerm.toLowerCase()) ||
        (occupant.icNumber && occupant.icNumber.toLowerCase().includes(occupantsState.searchTerm.toLowerCase())) ||
        (occupant.passport && occupant.passport.toLowerCase().includes(occupantsState.searchTerm.toLowerCase())) ||
        (occupant.description && occupant.description.toLowerCase().includes(occupantsState.searchTerm.toLowerCase()));

      const matchesType = occupantsState.filterType === 'all' || occupant.type === occupantsState.filterType;

      return matchesSearch && matchesType;
    });
  };

  return (
    <div className="space-y-6">
      {/* Residents Card */}
      <div className="rounded-lg">
        <Card className="bg-white border-blue-100">
          <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-teal-50/50 to-cyan-50/30 dark:from-teal-950/20 dark:to-cyan-950/10">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 shadow-teal-500/25">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3>Residents ({filterResidents(enhancedMockData.residents).length})</h3>
                  <p className="text-muted-foreground mt-0.5">Unit owners and authorized members</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-teal-600 hover:text-teal-700 hover:bg-teal-50">
                <Plus className="w-3 h-3 mr-1" />
                Add
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filter Controls */}
            <div className="flex items-center gap-3">
              <div className="relative w-[300px]">
                <Search className="absolute w-4 h-4 transform -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search residents..."
                  value={residentsState.searchTerm}
                  onChange={(e) => setResidentsState(prev => ({ ...prev, searchTerm: e.target.value }))}
                  className="pl-9 pr-9 h-9 bg-white border-gray-300 hover:border-blue-100 text-selection-enabled transition-colors duration-200 w-[300px]"
                />
                {residentsState.searchTerm && (
                  <button
                    onClick={() => setResidentsState(prev => ({ ...prev, searchTerm: '' }))}
                    className="absolute w-4 h-4 text-gray-400 transition-colors duration-200 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <Select
                value={residentsState.filterType}
                onValueChange={(value) => setResidentsState(prev => ({ ...prev, filterType: value }))}
              >
                <SelectTrigger className="w-auto transition-colors duration-200 bg-white border-gray-300 h-9 hover:border-blue-100">
                  <SelectValue placeholder="Filter type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="unit-owner">Unit Owner</SelectItem>
                  <SelectItem value="unit-member">Unit Member</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Responsive Grid for Content */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filterResidents(enhancedMockData.residents).map((resident) => (
                <div key={resident.id} className="p-4 space-y-3 transition-all duration-200 bg-white border border-teal-200 rounded-lg hover:shadow-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h4 className="mb-2 font-semibold text-gray-900 truncate">{resident.name}</h4>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge variant="outline" className={`text-xs ${getResidentTypeBadge(resident.type)}`}>
                          {resident.type}
                        </Badge>
                        {getStatusBadge(resident.status)}
                        {resident.type === 'Unit Owner' && (
                          <Badge variant="outline" className="text-xs text-indigo-700 border-indigo-200 bg-indigo-50">
                            {resident.ownershipPercentage}% ownership
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {resident.isPrimary && (
                        <Badge variant="outline" className="text-xs text-blue-700 border-blue-200 bg-blue-50">
                          Primary
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Separator className="my-3 bg-gray-200/60" />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-600 truncate">{resident.phone}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-600 truncate">{resident.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-600">{resident.icNumber}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-500">Since {resident.joinDate}</p>
                    </div>
                  </div>
                </div>
              ))}
              {filterResidents(enhancedMockData.residents).length === 0 && (
                <div className="py-6 text-center text-gray-500 col-span-full">
                  <UserCheck className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p>No residents found</p>
                  {(residentsState.searchTerm || residentsState.filterType !== 'all') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setResidentsState({ searchTerm: '', filterType: 'all' })}
                      className="mt-2 text-xs text-gray-400 hover:text-gray-600"
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tenants Card */}
      <div className="rounded-lg">
        <Card className="bg-white border-blue-100">
          <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3>Tenants ({filterTenants(enhancedMockData.tenants).length})</h3>
                  <p className="text-muted-foreground mt-0.5">Current tenant information</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                <Plus className="w-3 h-3 mr-1" />
                Add
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filter Controls */}
            <div className="flex items-center gap-3">
              <div className="relative w-[300px]">
                <Search className="absolute w-4 h-4 transform -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search tenants..."
                  value={tenantsState.searchTerm}
                  onChange={(e) => setTenantsState(prev => ({ ...prev, searchTerm: e.target.value }))}
                  className="pl-9 pr-9 h-9 bg-white border-gray-300 hover:border-blue-100 text-selection-enabled transition-colors duration-200 w-[300px]"
                />
                {tenantsState.searchTerm && (
                  <button
                    onClick={() => setTenantsState(prev => ({ ...prev, searchTerm: '' }))}
                    className="absolute w-4 h-4 text-gray-400 transition-colors duration-200 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <Select
                value={tenantsState.filterType}
                onValueChange={(value) => setTenantsState(prev => ({ ...prev, filterType: value }))}
              >
                <SelectTrigger className="w-auto transition-colors duration-200 bg-white border-gray-300 h-9 hover:border-blue-100">
                  <SelectValue placeholder="Filter type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tenants</SelectItem>
                  <SelectItem value="primary">Primary</SelectItem>
                  <SelectItem value="secondary">Secondary</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Responsive Grid for Content */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filterTenants(enhancedMockData.tenants).length > 0 ? (
                filterTenants(enhancedMockData.tenants).map((tenant) => (
                  <div key={tenant.id} className="p-4 space-y-3 transition-all duration-200 bg-white border border-blue-200 rounded-lg hover:shadow-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h4 className="mb-2 font-semibold text-gray-900 truncate">{tenant.name}</h4>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {getStatusBadge(tenant.status)}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {tenant.isPrimary && (
                          <Badge variant="outline" className="text-xs text-blue-700 border-blue-200 bg-blue-50">
                            Primary
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Separator className="my-3 bg-gray-200/60" />

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="flex-shrink-0 w-4 h-4 text-gray-400" />
                        <p className="text-gray-600 truncate">{tenant.phone}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="flex-shrink-0 w-4 h-4 text-gray-400" />
                        <p className="text-gray-600 truncate">{tenant.email}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="flex-shrink-0 w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">{tenant.occupation}</p>
                          <p className="text-gray-500">{tenant.employer}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="flex-shrink-0 w-4 h-4 text-gray-400" />
                        <p className="text-gray-500">{tenant.leaseStart} - {tenant.leaseEnd}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-gray-500 col-span-full">
                  <Users className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p>
                    {tenantsState.searchTerm || tenantsState.filterType !== 'all'
                      ? 'No tenants match your filters'
                      : 'No tenants assigned'}
                  </p>
                  {(tenantsState.searchTerm || tenantsState.filterType !== 'all') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setTenantsState({ searchTerm: '', filterType: 'all' })}
                      className="mt-2 text-xs text-gray-400 hover:text-gray-600"
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employees Card */}
      <div className="rounded-lg">
        <Card className="bg-white border-blue-100">
          <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-purple-50/50 to-violet-50/30 dark:from-purple-950/20 dark:to-violet-950/10">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-purple-500/25">
                  <Wrench className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3>Employees ({filterEmployees(enhancedMockData.employees).length})</h3>
                  <p className="text-muted-foreground mt-0.5">Unit service staff information</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-50">
                <Plus className="w-3 h-3 mr-1" />
                Add
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filter Controls */}
            <div className="flex items-center gap-3">
              <div className="relative w-[300px]">
                <Search className="absolute w-4 h-4 transform -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search employees..."
                  value={employeesState.searchTerm}
                  onChange={(e) => setEmployeesState(prev => ({ ...prev, searchTerm: e.target.value }))}
                  className="pl-9 pr-9 h-9 bg-white border-gray-300 hover:border-blue-100 text-selection-enabled transition-colors duration-200 w-[300px]"
                />
                {employeesState.searchTerm && (
                  <button
                    onClick={() => setEmployeesState(prev => ({ ...prev, searchTerm: '' }))}
                    className="absolute w-4 h-4 text-gray-400 transition-colors duration-200 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <Select
                value={employeesState.filterType}
                onValueChange={(value) => setEmployeesState(prev => ({ ...prev, filterType: value }))}
              >
                <SelectTrigger className="w-auto transition-colors duration-200 bg-white border-gray-300 h-9 hover:border-blue-100">
                  <SelectValue placeholder="Filter type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="technician">Technician</SelectItem>
                  <SelectItem value="housekeeper">Housekeeper</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Responsive Grid for Content */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filterEmployees(enhancedMockData.employees).map((employee) => (
                <div key={employee.id} className="p-4 space-y-3 transition-all duration-200 bg-white border border-purple-200 rounded-lg hover:shadow-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h4 className="mb-2 font-semibold text-gray-900 truncate">{employee.name}</h4>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge variant="outline" className={`text-xs ${employee.role === 'Technician' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                          employee.role === 'Housekeeper' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            'bg-red-50 text-red-700 border-red-200'
                          }`}>
                          {employee.role}
                        </Badge>
                        <Badge className="text-xs text-green-800 border-green-200 bg-green-50">
                          {employee.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-3 bg-gray-200/60" />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-600 truncate">{employee.phone}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-600 truncate">{employee.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-600">{employee.id}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-600">{employee.department}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="flex-shrink-0 w-4 h-4 text-gray-400" />
                      <p className="text-gray-500">Since {employee.joinDate}</p>
                    </div>
                  </div>
                </div>
              ))}
              {filterEmployees(enhancedMockData.employees).length === 0 && (
                <div className="py-6 text-center text-gray-500 col-span-full">
                  <Wrench className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p>No employees found</p>
                  {(employeesState.searchTerm || employeesState.filterType !== 'all') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEmployeesState({ searchTerm: '', filterType: 'all' })}
                      className="mt-2 text-xs text-gray-400 hover:text-gray-600"
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Other Occupants Card */}
      <div className="rounded-lg">
        <Card className="bg-white border-blue-100">
          <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-orange-50/50 to-amber-50/30 dark:from-orange-950/20 dark:to-amber-950/10">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-orange-500/25">
                  <UserCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3>Occupants ({filterOccupants(enhancedMockData.occupants).length})</h3>
                  <p className="text-muted-foreground mt-0.5">Additional residents and occupants</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-orange-600 hover:text-orange-700 hover:bg-orange-50">
                <Plus className="w-3 h-3 mr-1" />
                Add
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filter Controls */}
            <div className="flex items-center gap-3">
              <div className="relative w-[300px]">
                <Search className="absolute w-4 h-4 transform -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search occupants..."
                  value={occupantsState.searchTerm}
                  onChange={(e) => setOccupantsSearchTerm(e.target.value)}
                  className="pl-9 pr-9 h-9 bg-white border-gray-300 hover:border-blue-100 text-selection-enabled transition-colors duration-200 w-[300px]"
                />
                {occupantsState.searchTerm && (
                  <button
                    onClick={() => setOccupantsSearchTerm('')}
                    className="absolute w-4 h-4 text-gray-400 transition-colors duration-200 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <Select
                value={occupantsState.filterType}
                onValueChange={(value) => setOccupantsTypeFilter(value)}
              >
                <SelectTrigger className="w-auto transition-colors duration-200 bg-white border-gray-300 h-9 hover:border-blue-100">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Family Member">Family Member</SelectItem>
                  <SelectItem value="Domestic Worker">Domestic Worker</SelectItem>
                  <SelectItem value="Pet">Pet</SelectItem>
                  <SelectItem value="Caregiver">Caregiver</SelectItem>
                  <SelectItem value="Guest">Guest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Responsive Grid for Occupants */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filterOccupants(enhancedMockData.occupants).length === 0 ? (
                <div className="py-8 text-center text-gray-500 col-span-full">
                  <UserCircle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p>
                    {occupantsState.searchTerm || occupantsState.filterType !== 'all'
                      ? 'No occupants match your filters'
                      : 'No other occupants found'}
                  </p>
                  {(occupantsState.searchTerm || occupantsState.filterType !== 'all') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setOccupantsSearchTerm('');
                        setOccupantsTypeFilter('all');
                      }}
                      className="mt-2 text-xs text-gray-400 hover:text-gray-600"
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
              ) : (
                filterOccupants(enhancedMockData.occupants).map((occupant, index) => (
                  <div key={index} className="p-4 space-y-3 transition-all duration-200 bg-white border border-orange-200 rounded-lg hover:shadow-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h4 className="mb-2 font-semibold text-gray-900 truncate">{occupant.name}</h4>
                        <Badge variant="outline" className={`text-xs mb-2 ${getOccupantTypeBadge(occupant.type)}`}>
                          {occupant.type}
                        </Badge>
                      </div>
                    </div>

                    <Separator className="my-3 bg-gray-200/60" />

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <UserCircle className="flex-shrink-0 w-4 h-4 text-gray-400" />
                        <p className="text-gray-600">{occupant.relationship}</p>
                      </div>
                      {occupant.icNumber && (
                        <div className="flex items-center gap-2">
                          <User className="flex-shrink-0 w-4 h-4 text-gray-400" />
                          <p className="text-gray-600">{occupant.icNumber}</p>
                        </div>
                      )}
                      {occupant.passport && (
                        <div className="flex items-center gap-2">
                          <User className="flex-shrink-0 w-4 h-4 text-gray-400" />
                          <p className="text-gray-600">{occupant.passport}</p>
                        </div>
                      )}
                      {occupant.nationality && (
                        <div className="flex items-center gap-2">
                          <Flag className="flex-shrink-0 w-4 h-4 text-gray-400" />
                          <p className="text-gray-600">{occupant.nationality}</p>
                        </div>
                      )}
                      {occupant.age && (
                        <div className="flex items-center gap-2">
                          <Calendar className="flex-shrink-0 w-4 h-4 text-gray-400" />
                          <p className="text-gray-600">{occupant.age}</p>
                        </div>
                      )}
                      {occupant.description && (
                        <div className="flex items-center gap-2">
                          <FileText className="flex-shrink-0 w-4 h-4 text-gray-400" />
                          <p className="text-gray-600">{occupant.description}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}