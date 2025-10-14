import React, { useState } from 'react';
import { Button } from '../../../../components/ui/button';
import { Badge } from '../../../../components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../../../../components/ui/dropdown-menu';
import { Switch } from '../../../../components/ui/switch';
import {
  Edit,
  MoreHorizontal,
  ChevronLeft,
  QrCode,
  ShieldOff,
  Clock,
  FileText,
} from 'lucide-react';
import { UserQRDrawer } from '../components/UserQRDrawer';
import { UserHistoryDrawer } from '../components/UserHistoryDrawer';
import { EditUserDrawer } from '../components/EditUserDrawer';
import { UserProfileTabs } from '../components/UserProfileTabs';

// Mock user data interface
interface UserData {
  // Common fields
  name?: string;
  email?: string;
  phone?: string;
  status?: string;
  siteId?: string;
  site?: string;
  blockTower?: string;

  // Resident fields
  residentName?: string;
  residentId?: string;
  relationship?: string;
  unitNumber?: string;
  moveInDate?: string;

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

  // Tenant fields
  tenantName?: string;
  tenantId?: string;
  leaseType?: string;
  leaseStartDate?: string;
  leaseEndDate?: string;

  // Occupant fields
  occupantName?: string;
  occupantId?: string;
  category?: string;
  registrationDate?: string;

  // System access fields
  systemRole?: string;
  accessGroups?: string[];
  accessGroupsCount?: number;
  lastLogin?: string;
  accountCreated?: string;
}

interface UserDetailsPageProps {
  userData: UserData;
  userType: 'user' | 'tenant' | 'occupant';
  onBack: () => void;
}

export function UserDetailsPage({ userData, userType, onBack }: UserDetailsPageProps) {
  const [activeTab, setActiveTab] = useState('profile');
  const [showQRDrawer, setShowQRDrawer] = useState(false);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  const [historyDrawerSize, setHistoryDrawerSize] = useState<"40%" | "55%">("40%");
  const [editDrawerSize, setEditDrawerSize] = useState<"40%" | "55%">("40%");
  const [isDefaulterUser, setIsDefaulterUser] = useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);

  // Utility functions
  const getUserTypeDisplay = (type: 'user' | 'tenant' | 'occupant') => {
    switch (type) {
      case 'user': return 'User';
      case 'tenant': return 'Tenant';
      case 'occupant': return 'Occupant';
      default: return 'User';
    }
  };

  // Action handlers
  const handleQRCode = () => {
    setShowQRDrawer(true);
  };

  const handleEditUser = () => {
    console.log('Edit user clicked');
    setIsEditDrawerOpen(true);
  };

  const handleDefaulterToggle = () => {
    setIsDefaulterUser(!isDefaulterUser);
    console.log('Defaulter user toggled:', !isDefaulterUser);
  };

  const handleHistory = () => {
    console.log(`${getUserTypeDisplay(userType)} history clicked`);
    setShowHistoryDrawer(true);
  };

  const handleReport = () => {
    console.log('Report clicked');

    // Add print-specific styles to hide scrollbars
    const printStyles = document.createElement('style');
    printStyles.textContent = `
      @media print {
        /* Hide all scrollbars in print */
        * {
          scrollbar-width: none !important; /* Firefox */
          -ms-overflow-style: none !important; /* IE and Edge */
        }

        *::-webkit-scrollbar {
          display: none !important; /* Chrome, Safari, Opera */
        }

        /* Ensure overflow content is visible in print */
        * {
          overflow: visible !important;
        }

        /* Hide specific elements that might show scrollbars */
        .overflow-auto,
        .overflow-scroll,
        .overflow-x-auto,
        .overflow-y-auto,
        .sidebar-scroll {
          overflow: visible !important;
        }
      }
    `;

    // Add the styles to the document
    document.head.appendChild(printStyles);

    // Print the current page content
    window.print();

    // Remove the styles after printing
    setTimeout(() => {
      document.head.removeChild(printStyles);
    }, 1000);
  };

  const handleCloseEditDrawer = () => {
    setIsEditDrawerOpen(false);
  };

  const handleSaveEdit = (editedData: any) => {
    console.log('Edited data saved:', editedData);
    // Here you would typically update the user data
    setIsEditDrawerOpen(false);
  };

  // Convert userData to EditUserDrawer format
  const convertToEditUserData = () => {
    return {
      id: userData.residentId || userData.tenantId || userData.occupantId || '',
      name: userData.residentName || userData.tenantName || userData.occupantName || userData.name || '',
      residenceIdType: 'ic', // Default, could be enhanced to store this info
      residenceId: userData.residentId || userData.tenantId || userData.occupantId || '',
      email: userData.email || '',
      phone: userData.phone || '',
      sendActivation: false,
      forRecordsOnly: false,
      companyName: '',
      tags: [],
    };
  };

  // Get submodule name based on user type
  const getSubmoduleName = () => {
    switch (userType) {
      case 'user': return 'User';
      case 'tenant': return 'Tenant';
      case 'occupant': return 'Occupant';
      default: return 'User';
    }
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="flex items-center border-gray-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div>
              <h1 className="text-h1-gradient text-2xl">User Profile</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <p className="text-muted-foreground">Manage user details and property access</p>
                {isDefaulterUser && (
                  <>
                    <span>•</span>
                    <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                      Defaulter
                    </Badge>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="text-gray-600 border-gray-300 hover:bg-gray-50 bg-white/70 backdrop-blur-sm transition-all duration-200 flex items-center gap-2"
              onClick={handleQRCode}
            >
              <QrCode className="h-4 w-4" />
              QR Code
            </Button>

            <Button
              className="bg-primary hover:bg-primary/90 transition-all duration-200 flex items-center gap-2"
              onClick={handleEditUser}
            >
              <Edit className="h-4 w-4" />
              Edit
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-gray-600 hover:bg-gray-100 transition-all duration-200 border border-gray-300"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 bg-white/95 backdrop-blur-sm border-gray-200/50"
              >
                <DropdownMenuItem
                  className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                  onClick={handleHistory}
                >
                  <Clock className="w-4 h-4 text-[#2B7FFF]" />
                  <span>{getSubmoduleName()} History</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                  onClick={handleReport}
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
                    <span>Defaulter User</span>
                  </div>
                  <Switch
                    checked={isDefaulterUser}
                    onCheckedChange={handleDefaulterToggle}
                    onClick={(e) => e.stopPropagation()}
                  />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {[
              { id: 'profile', label: 'Profile' },
              { id: 'documents', label: 'Documents' },
              { id: 'notes', label: 'Notes' },
              { id: 'activity', label: 'Activity Logs' }
            ].filter((tab) => {
              // For pets, hide all tabs except profile
              if (userType === 'occupant' && userData.category === 'Pets') {
                return tab.id === 'profile';
              }
              return true;
            }).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-3 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          <UserProfileTabs
            activeTab={activeTab}
            userData={userData}
            userType={userType}
          />
        </div>
      </div>

      {/* User QR Drawer */}
      <UserQRDrawer
        isOpen={showQRDrawer}
        onClose={() => setShowQRDrawer(false)}
        userData={userData}
      />

      {/* User History Drawer */}
      <UserHistoryDrawer
        isOpen={showHistoryDrawer}
        onClose={() => setShowHistoryDrawer(false)}
        size={historyDrawerSize}
        onSizeChange={setHistoryDrawerSize}
        userData={userData}
        userType={userType}
      />

      {/* Edit User Drawer */}
      <EditUserDrawer
        isOpen={isEditDrawerOpen}
        onClose={handleCloseEditDrawer}
        onSave={handleSaveEdit}
        size={editDrawerSize}
        onSizeChange={setEditDrawerSize}
        title={`Edit ${getUserTypeDisplay(userType)}`}
        description={`Update ${userType} information and details.`}
        userData={convertToEditUserData()}
      />
    </>
  );
}