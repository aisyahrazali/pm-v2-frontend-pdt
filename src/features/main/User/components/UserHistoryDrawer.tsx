import React, { useState } from "react";
import {
  X,
  History,
  Clock,
  User,
  Shield,
  Key,
  Settings,
  FileText,
  Home,
  Users,
  Maximize2,
  Minimize2
} from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { FloatingSelect } from "../../../../components/ui/floating-select";

interface UserHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  size?: "40%" | "55%";
  onSizeChange?: (size: "40%" | "55%") => void;
  userData?: {
    name?: string;
    employeeName?: string;
    residentName?: string;
    tenantName?: string;
    occupantName?: string;
    employeeId?: string;
    residentId?: string;
    tenantId?: string;
    occupantId?: string;
    email?: string;
    phone?: string;
    siteId?: string;
  };
  userType: 'user' | 'tenant' | 'occupant';
}

interface HistoryItem {
  id: string;
  timestamp: string;
  action: string;
  description: string;
  category: 'access' | 'system' | 'profile' | 'security' | 'admin';
  location?: string;
  device?: string;
  ipAddress?: string;
  status: 'success' | 'warning' | 'error';
}

// Mock history data generator
const generateHistoryData = (userType: string, userName: string): HistoryItem[] => {
  const baseHistory: HistoryItem[] = [
    {
      id: "1",
      timestamp: "2024-12-21T14:30:00Z",
      action: "Profile Updated",
      description: "Updated contact information and phone number",
      category: "profile",
      location: "Admin Portal",
      device: "Windows Desktop",
      ipAddress: "192.168.1.100",
      status: "success"
    },
    {
      id: "2",
      timestamp: "2024-12-21T09:15:00Z",
      action: "System Login",
      description: "Successfully logged into Cloud City portal",
      category: "access",
      location: "Main Lobby Access Point",
      device: "Mobile Device",
      ipAddress: "192.168.1.25",
      status: "success"
    },
    {
      id: "3",
      timestamp: "2024-12-20T16:45:00Z",
      action: "Access Card Used",
      description: "Building access granted via access card scan",
      category: "access",
      location: "Pavilion Residences KL - Main Entrance",
      device: "Card Reader Terminal",
      ipAddress: "10.0.1.5",
      status: "success"
    },
    {
      id: "4",
      timestamp: "2024-12-20T11:30:00Z",
      action: "Password Changed",
      description: "Account password successfully updated",
      category: "security",
      location: "Self-Service Portal",
      device: "Mobile App",
      ipAddress: "192.168.1.45",
      status: "success"
    },
    {
      id: "5",
      timestamp: "2024-12-19T18:20:00Z",
      action: "QR Code Generated",
      description: "Personal QR code generated for building access",
      category: "access",
      location: "Mobile App",
      device: "Android Phone",
      ipAddress: "192.168.1.67",
      status: "success"
    },
    {
      id: "6",
      timestamp: "2024-12-19T10:15:00Z",
      action: "Access Denied",
      description: "Failed login attempt with incorrect credentials",
      category: "security",
      location: "Building Main Entrance",
      device: "Access Terminal",
      ipAddress: "10.0.1.12",
      status: "error"
    }
  ];

  // Add user type specific history items
  const userSpecificHistory: Record<string, HistoryItem[]> = {
    employee: [
      {
        id: "emp1",
        timestamp: "2024-12-21T08:00:00Z",
        action: "Shift Started",
        description: "Clocked in for morning shift - Security Guard duty",
        category: "system",
        location: "Security Control Room",
        device: "Time Clock Terminal",
        ipAddress: "10.0.2.10",
        status: "success"
      },
      {
        id: "emp2",
        timestamp: "2024-12-20T20:00:00Z",
        action: "Incident Report Filed",
        description: "Filed incident report IR-2024-1220-001",
        category: "admin",
        location: "Security Office",
        device: "Work Station",
        ipAddress: "10.0.2.15",
        status: "success"
      },
      {
        id: "emp3",
        timestamp: "2024-12-19T17:30:00Z",
        action: "Training Completed",
        description: "Completed mandatory fire safety training module",
        category: "system",
        location: "Training Portal",
        device: "Desktop Computer",
        ipAddress: "10.0.2.20",
        status: "success"
      }
    ],
    user: [
      {
        id: "res1",
        timestamp: "2024-12-21T19:30:00Z",
        action: "Visitor Registered",
        description: "Registered visitor access for family member",
        category: "access",
        location: "Resident Portal",
        device: "Mobile App",
        ipAddress: "192.168.1.89",
        status: "success"
      },
      {
        id: "res2",
        timestamp: "2024-12-20T15:45:00Z",
        action: "Maintenance Request",
        description: "Submitted maintenance request for air conditioning unit",
        category: "admin",
        location: "Unit 05-01, Tower A",
        device: "Resident App",
        ipAddress: "192.168.1.34",
        status: "success"
      },
      {
        id: "res3",
        timestamp: "2024-12-19T12:15:00Z",
        action: "Amenity Booking",
        description: "Booked swimming pool for family gathering",
        category: "access",
        location: "Amenities Portal",
        device: "Web Browser",
        ipAddress: "192.168.1.78",
        status: "success"
      }
    ],
    tenant: [
      {
        id: "ten1",
        timestamp: "2024-12-21T10:00:00Z",
        action: "Lease Renewal",
        description: "Submitted lease renewal application for 2025",
        category: "admin",
        location: "Tenant Portal",
        device: "Desktop",
        ipAddress: "192.168.1.55",
        status: "success"
      },
      {
        id: "ten2",
        timestamp: "2024-12-20T14:20:00Z",
        action: "Rent Payment",
        description: "Monthly rent payment processed successfully",
        category: "admin",
        location: "Payment Gateway",
        device: "Mobile Banking",
        ipAddress: "192.168.1.42",
        status: "success"
      },
      {
        id: "ten3",
        timestamp: "2024-12-18T16:30:00Z",
        action: "Move-in Inspection",
        description: "Completed move-in inspection checklist",
        category: "admin",
        location: "Unit 12-03, Block B",
        device: "Tablet",
        ipAddress: "10.0.3.12",
        status: "success"
      }
    ],
    occupant: [
      {
        id: "occ1",
        timestamp: "2024-12-21T07:45:00Z",
        action: "School Bus Access",
        description: "Authorized for school bus pickup service",
        category: "access",
        location: "Building Entrance",
        device: "Access Control System",
        ipAddress: "10.0.1.8",
        status: "success"
      },
      {
        id: "occ2",
        timestamp: "2024-12-20T19:15:00Z",
        action: "Dependent Registration",
        description: "Registered as dependent under primary resident",
        category: "admin",
        location: "Management Office",
        device: "Registration Terminal",
        ipAddress: "10.0.2.5",
        status: "success"
      },
      {
        id: "occ3",
        timestamp: "2024-12-19T13:00:00Z",
        action: "Emergency Contact Updated",
        description: "Updated emergency contact information",
        category: "profile",
        location: "Parent Portal",
        device: "Mobile App",
        ipAddress: "192.168.1.91",
        status: "success"
      }
    ]
  };

  const combinedHistory = [...baseHistory, ...(userSpecificHistory[userType] || [])];

  // Sort by timestamp (most recent first)
  return combinedHistory.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

export function UserHistoryDrawer({
  isOpen,
  onClose,
  size = "40%", // Default to standard size
  onSizeChange,
  userData = {},
  userType
}: UserHistoryDrawerProps) {
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterDateRange, setFilterDateRange] = useState<string>("all");

  // Get user details
  const userName = userData.name || userData.residentName || userData.tenantName || userData.occupantName || 'User';
  const userId = userData.residentId || userData.tenantId || userData.occupantId || 'USER001';

  // Get submodule name based on user type
  const getSubmoduleName = () => {
    switch (userType) {
      case 'user': return 'User';
      case 'tenant': return 'Tenant';
      case 'occupant': return 'Occupant';
      default: return 'User';
    }
  };

  // Generate history data
  const allHistory = generateHistoryData(userType, userName);

  // Helper function to check if date is within range
  const isWithinDateRange = (timestamp: string, range: string): boolean => {
    const date = new Date(timestamp);
    const now = new Date();

    switch (range) {
      case "last-7-days":
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return date >= sevenDaysAgo;
      case "last-30-days":
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return date >= thirtyDaysAgo;
      case "last-90-days":
        const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        return date >= ninetyDaysAgo;
      case "this-year":
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        return date >= startOfYear;
      default:
        return true;
    }
  };

  // Filter history based on selected category and date range
  const filteredHistory = allHistory.filter(item => {
    const categoryMatch = filterCategory === "all" || item.category === filterCategory;
    const dateMatch = filterDateRange === "all" || isWithinDateRange(item.timestamp, filterDateRange);
    return categoryMatch && dateMatch;
  });

  // Category options for filter
  const categoryOptions = [
    { value: "all", label: "All Activities" },
    { value: "access", label: "Access & Entry" },
    { value: "system", label: "System Activities" },
    { value: "profile", label: "Profile Changes" },
    { value: "security", label: "Security Events" },
    { value: "admin", label: "Administrative" }
  ];

  // Date range options for filter
  const dateRangeOptions = [
    { value: "all", label: "All Time" },
    { value: "last-7-days", label: "Last 7 days" },
    { value: "last-30-days", label: "Last 30 days" },
    { value: "last-90-days", label: "Last 90 days" },
    { value: "this-year", label: "This Year" }
  ];

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'access':
        return <Key className="w-4 h-4" />;
      case 'system':
        return <Settings className="w-4 h-4" />;
      case 'profile':
        return <User className="w-4 h-4" />;
      case 'security':
        return <Shield className="w-4 h-4" />;
      case 'admin':
        return <FileText className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  // Get status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Format timestamp
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes} minute${diffInMinutes !== 1 ? 's' : ''} ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString('en-MY', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const handleClose = () => {
    setFilterCategory("all");
    setFilterDateRange("all");
    onClose();
  };

  const handleSizeToggle = () => {
    const newSize = size === "40%" ? "55%" : "40%";
    if (onSizeChange) {
      onSizeChange(newSize);
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-black/55 z-[9998] transition-all duration-300 ease-out"
          onClick={handleClose}
        />
      )}

      {/* User History Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${
          isOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
        style={{
          width: size,
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3 mt-1">
                <History className="w-4 h-4 text-white" />
              </div>
              <div className="text-left flex-1">
                <div className="flex items-center mb-1">
                  <h3 className="text-lg font-semibold text-[#2B7FFF] mr-2">
                    {`${getSubmoduleName()} History`}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  View comprehensive activity timeline and access logs.
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 ml-4">
              {onSizeChange && (
                <button
                  onClick={handleSizeToggle}
                  className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200"
                  title={
                    size === "40%"
                      ? "Expand drawer"
                      : "Minimize drawer"
                  }
                >
                  {size === "40%" ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Minimize2 className="w-4 h-4" />
                  )}
                </button>
              )}
              <button
                onClick={handleClose}
                className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Section - Always visible below header */}
        <div className="px-6 pt-6 pb-4 bg-white shrink-0">
          <div className="flex gap-4">
            <div className="flex-1">
              <FloatingSelect
                label="Activity Category"
                options={categoryOptions}
                value={filterCategory}
                onChange={(value) => setFilterCategory(value)}
              />
            </div>
            <div className="w-48">
              <FloatingSelect
                label="Date Range"
                options={dateRangeOptions}
                value={filterDateRange}
                onChange={(value) => setFilterDateRange(value)}
              />
            </div>
          </div>
        </div>

        {/* History List - Always visible below filter */}
        <div className="flex-1 overflow-y-auto sidebar-scroll bg-white">
          <div className="p-6">
            <div className="space-y-4">
              {filteredHistory.map((item) => (
                <div key={item.id} className="bg-white border border-blue-100 rounded-lg p-4 hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{item.action}</h4>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`${getStatusColor(item.status)} text-xs font-medium ml-4 flex-shrink-0`}
                    >
                      {item.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-[13px] text-gray-500 pt-3 border-t border-gray-100">
                    <div>
                      <span className="font-medium text-gray-700">Time:</span>
                      <span className="ml-1 truncate">{formatTimestamp(item.timestamp)}</span>
                    </div>
                    {item.location && (
                      <div>
                        <span className="font-medium text-gray-700">Location:</span>
                        <span className="ml-1 truncate">{item.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {filteredHistory.length === 0 && (
                <div className="text-center py-12">
                  <History className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No History Found</h3>
                  <p className="text-gray-500">
                    No activities match the selected filter criteria.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer - Simplified */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Showing {filteredHistory.length} of {allHistory.length} activities
            </div>
          </div>
        </div>
      </div>
    </>
  );
}