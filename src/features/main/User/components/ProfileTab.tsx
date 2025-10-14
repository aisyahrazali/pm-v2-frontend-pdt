import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../../../../components/ui/avatar';
import { Badge } from '../../../../components/ui/badge';
import { 
  User, 
  Home, 
  MapPin,
  FileText
} from 'lucide-react';
// Utility functions
const formatDate = (dateString: string) => {
  if (!dateString) return 'Not specified';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'default';
    case 'pending':
      return 'secondary';
    case 'inactive':
    case 'deactivated':
      return 'outline';
    case 'defaulter':
      return 'destructive';
    default:
      return 'default';
  }
};

interface UserData {
  name?: string;
  email?: string;
  phone?: string;
  status?: string;
  siteId?: string;
  site?: string;
  employeeName?: string;
  employeeId?: string;
  role?: string;
  department?: string;
  createdAt?: string;
  joinDate?: string;
  residentName?: string;
  residentId?: string;
  relationship?: string;
  unitNumber?: string;
  moveInDate?: string;
  blockTower?: string;
  
  // Multiple units support
  units?: Array<{
    unitNumber: string;
    blockTower: string;
    property: string;
    relationship: string;
    moveInDate: string;
    status: string;
    isPrimary?: boolean;
  }>;
  
  tenantName?: string;
  tenantId?: string;
  leaseType?: string;
  leaseStartDate?: string;
  leaseEndDate?: string;
  occupantName?: string;
  occupantId?: string;
  category?: string;
  registrationDate?: string;
  systemRole?: string;
  accessGroups?: string[];
  lastLogin?: string;
  accountCreated?: string;
  accessLevel?: string;
  division?: string;
}

interface UserProfileTabProps {
  userData: UserData;
  userType: 'resident' | 'tenant' | 'occupant';
}

export function ProfileTab({ userData, userType }: UserProfileTabProps) {
  // Helper function to get user initials for avatar
  const getUserInitials = (name?: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  // Helper function to get avatar color based on user type
  const getAvatarColor = (userType: string) => {
    switch (userType) {
      case 'resident':
        return 'bg-green-500';
      case 'tenant':
        return 'bg-purple-500';
      case 'occupant':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const fullName = userData.name || userData.residentName || userData.tenantName || userData.occupantName || 'Not specified';
  const userId = userData.residentId || userData.tenantId || userData.occupantId || 'Not specified';

  return (
    <div className="space-y-6">
      {/* First Row - 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information Card */}
        <Card className="border-blue-100">
          <CardHeader className="border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 pb-4 rounded-t-xl">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25">
                <User className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3>Personal Information</h3>
                <p className="text-muted-foreground mt-1">
                  Basic personal details and identification
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 space-y-4">
            {/* Avatar + User Name + Employee ID */}
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border">
              <Avatar className="h-16 w-16">
                <AvatarImage src="" alt={fullName} />
                <AvatarFallback className={`text-xl font-semibold text-white ${getAvatarColor(userType)}`}>
                  {getUserInitials(fullName)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900">{fullName}</h4>
                <p className="text-sm text-gray-500">
                  {userType === 'resident' ? 'Resident ID' :
                   userType === 'tenant' ? 'Tenant ID' : 'Occupant ID'}: {userId}
                </p>
              </div>
            </div>

            {/* Email and Phone - Not shown for pets */}
            {!(userType === 'occupant' && userData.category === 'Pets') && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="text-base text-gray-900 mt-1">{userData.email || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone No</label>
                  <p className="text-base text-gray-900 mt-1">{userData.phone || 'Not specified'}</p>
                </div>
              </div>
            )}

            {/* Pet-specific information */}
            {userType === 'occupant' && userData.category === 'Pets' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Pet Type</label>
                  <p className="text-base text-gray-900 mt-1">
                    {userData.relationship?.includes('Cat') ? 'Cat' : 
                     userData.relationship?.includes('Dog') ? 'Dog' : 'Pet'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Breed</label>
                  <p className="text-base text-gray-900 mt-1">
                    {userData.relationship?.includes('Cat') ? 'Persian' : 
                     userData.relationship?.includes('Dog') ? 'Golden Retriever' : 'Mixed'}
                  </p>
                </div>
              </div>
            )}

            {/* Domestic Helper specific information */}
            {userType === 'occupant' && userData.category === 'Domestic Helper' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Work Schedule</label>
                  <p className="text-base text-gray-900 mt-1">Full-time (Live-in)</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                  <p className="text-base text-gray-900 mt-1">15/08/1985</p>
                </div>
              </div>
            )}

            {/* Vendor specific information */}
            {userType === 'occupant' && userData.category === 'Vendors' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Service Type</label>
                  <p className="text-base text-gray-900 mt-1">Cleaning Services</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Access Schedule</label>
                  <p className="text-base text-gray-900 mt-1">Weekdays 9AM-5PM</p>
                </div>
              </div>
            )}

            {/* Tenant specific information */}
            {userType === 'tenant' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Entity Type</label>
                  <p className="text-base text-gray-900 mt-1">Individual</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <p className="text-base text-gray-900 mt-1">Active</p>
                </div>
              </div>
            )}

            {/* Resident specific information */}
            {userType === 'resident' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                  <p className="text-base text-gray-900 mt-1">15/08/1985</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Nationality</label>
                  <p className="text-base text-gray-900 mt-1">Malaysian</p>
                </div>
              </div>
            )}

            {/* Dependents specific information */}
            {userType === 'occupant' && userData.category === 'Dependents' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                  <p className="text-base text-gray-900 mt-1">20/05/2005</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">School/Institution</label>
                  <p className="text-base text-gray-900 mt-1">SMJK Chong Hwa</p>
                </div>
              </div>
            )}

            {/* Pet ID Information - Only show for pets (microchip) */}
            {(userType === 'occupant' && userData.category === 'Pets') && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">ID Type</label>
                  <p className="text-base text-gray-900 mt-1">IC Number (MyKad)</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Microchip ID</label>
                  <p className="text-base text-gray-900 mt-1">982000123456789</p>
                </div>
              </div>
            )}

            {/* ID Number - For non-pet users */}
            {!(userType === 'occupant' && userData.category === 'Pets') && (
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">ID Number</label>
                  <p className="text-base text-gray-900 mt-1">************5678</p>
                </div>
              </div>
            )}

            {/* Account Information - Only show for residents and tenants */}
            {userType !== 'occupant' && (
              <>
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-base font-medium text-gray-900 mb-3">Account Information</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Added by</label>
                      <p className="text-base text-gray-900 mt-1">Admin User (Ahmad Rahman)</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Activation Status</label>
                        <div className="mt-1">
                          <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                            {(userData.status || 'Active').charAt(0).toUpperCase() + (userData.status || 'Active').slice(1).toLowerCase()}
                          </Badge> 
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Activation Date</label>
                        <p className="text-base text-gray-900 mt-1">
                          {formatDate(userData.accountCreated || userData.createdAt || userData.joinDate || userData.moveInDate || userData.registrationDate || '2023-06-15')}
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">Access Groups</label>
                      <p className="text-base text-gray-900 mt-1">
                        {userData.accessGroups?.length || 3} group(s) assigned
                      </p>
                      <div className="mt-2 space-y-1">
                        {userType === 'resident' ? (
                          <>
                            <div className="text-sm text-gray-600">• Resident Common Areas</div>
                            <div className="text-sm text-gray-600">• Building Facilities</div>
                            <div className="text-sm text-gray-600">• Parking Access</div>
                          </>
                        ) : userType === 'tenant' ? (
                          <>
                            <div className="text-sm text-gray-600">• Tenant Common Areas</div>
                            <div className="text-sm text-gray-600">• Rental Unit Access</div>
                            <div className="text-sm text-gray-600">• Guest Registration</div>
                          </>
                        ) : (
                          <>
                            <div className="text-sm text-gray-600">• Basic Building Access</div>
                            <div className="text-sm text-gray-600">• Common Facilities</div>
                            <div className="text-sm text-gray-600">• Emergency Access</div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Property/Location Information Card */}
        <Card className="border-blue-100">
          <CardHeader className="border-b border-border/50 bg-gradient-to-r from-emerald-50/50 to-teal-50/30 dark:from-emerald-950/20 dark:to-teal-950/10 pb-4 rounded-t-xl">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
                {userType === 'resident' ? (
                  <Home className="h-5 w-5 text-white" />
                ) : userType === 'tenant' ? (
                  <FileText className="h-5 w-5 text-white" />
                ) : (
                  <MapPin className="h-5 w-5 text-white" />
                )}
              </div>
              <div>
                <h3>
                  {userType === 'resident' ? 'Property Details' :
                   userType === 'tenant' ? 'Lease Information' :
                   'Property Details'}
                </h3>
                <p className="text-muted-foreground mt-1">
                  {userType === 'resident' ? 'Property ownership and details' :
                   userType === 'tenant' ? 'Rental agreement details' :
                   'Property ownership and details'}
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 space-y-4">
            {userType === 'resident' ? (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-500">Property Type</label>
                  <p className="text-base text-gray-900 mt-1">Residential Condominium</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Unit Details</label>
                  <p className="text-base text-gray-900 mt-1">{userData.unitNumber || 'A-12-01'} ({userData.blockTower || 'Block A'})</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Property Address</label>
                  <p className="text-base text-gray-900 mt-1">
                    Pavilion Residences,<br />
                    Jalan Bukit Bintang, 55100 Kuala Lumpur,<br />
                    Wilayah Persekutuan Kuala Lumpur, Malaysia
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Move-in Date</label>
                    <p className="text-base text-gray-900 mt-1">{formatDate(userData.moveInDate || '2024-02-10')}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Ownership Type</label>
                    <p className="text-base text-gray-900 mt-1">{userData.relationship || 'Owner'}</p>
                  </div>
                </div>
                
                {/* Multiple Units Display - Only show if user has units */}
                {userData.units && userData.units.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        <label className="text-sm font-medium text-gray-500">All Units ({userData.units.length})</label>
                      </div>
                      <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                        Multi-Unit User
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {userData.units.map((unit, index) => (
                        <div key={index} className={`p-3 rounded-lg border transition-colors ${
                          unit.isPrimary ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'
                        }`}>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900 text-sm">{unit.unitNumber}</h4>
                            {unit.isPrimary && (
                              <Badge variant="outline" className="text-xs bg-blue-100 text-blue-700 border-blue-300">
                                Primary
                              </Badge>
                            )}
                          </div>
                          <div className="space-y-1 text-xs text-gray-600">
                            <p>{unit.blockTower} • {unit.property}</p>
                            <p>Relationship: {unit.relationship}</p>
                            <p>Move-in: {unit.moveInDate}</p>
                            <Badge variant={getStatusVariant(unit.status || 'active')} className="text-xs">
                              {unit.status || 'Active'}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : userType === 'tenant' ? (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-500">Lease Agreement</label>
                  <p className="text-base text-gray-900 mt-1">{userData.leaseType || '1 Year Contract'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Rental Unit</label>
                  <p className="text-base text-gray-900 mt-1">{userData.unitNumber || 'B-08-05'} ({userData.blockTower || 'Block B'})</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Lease Period</label>
                  <p className="text-base text-gray-900 mt-1">
                    {formatDate(userData.leaseStartDate || '2024-03-01')} - {formatDate(userData.leaseEndDate || '2025-02-28')}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Monthly Rent</label>
                    <p className="text-base text-gray-900 mt-1">RM 3,500</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Security Deposit</label>
                    <p className="text-base text-gray-900 mt-1">RM 7,000</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">TIN Number</label>
                    <p className="text-base text-gray-900 mt-1">987654321</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Billing Address</label>
                    <p className="text-base text-gray-900 mt-1">Unit A-12-01, Pavilion Residences</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-500">Property Type</label>
                  <p className="text-base text-gray-900 mt-1">Residential Condominium</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Unit Details</label>
                  <p className="text-base text-gray-900 mt-1">{userData.unitNumber || 'A-12-01'} ({userData.blockTower || 'Block A'})</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Property Address</label>
                  <p className="text-base text-gray-900 mt-1">
                    Pavilion Residences,<br />
                    Jalan Bukit Bintang, 55100 Kuala Lumpur,<br />
                    Wilayah Persekutuan Kuala Lumpur, Malaysia
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Move-in Date</label>
                    <p className="text-base text-gray-900 mt-1">{formatDate(userData.moveInDate || '2024-02-10')}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Ownership Type</label>
                    <p className="text-base text-gray-900 mt-1">{userData.relationship || 'Owner'}</p>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}