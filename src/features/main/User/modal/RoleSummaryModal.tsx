import React from 'react';
import { Button } from '../../../../components/ui/button';
import { Badge } from '../../../../components/ui/badge';
import { X, Users, Calendar, CheckCircle, Shield, Maximize2, Minimize2 } from 'lucide-react';

interface SystemRole {
  id: string;
  name: string;
  description: string;
  userGroup: 'employee' | 'resident' | 'tenant';
  assignedUsers: number;
  assignedUsersData: any[];
  enabledModules: number;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
  categoryColor?: string;
}

interface RoleSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: SystemRole | null;
  size?: "40%" | "55%";
  onSizeChange?: (size: "40%" | "55%") => void;
}

export function RoleSummaryModal({
  isOpen,
  onClose,
  role,
  size = "40%",
  onSizeChange
}: RoleSummaryModalProps) {
  if (!role) return null;

  // Badge colors matching user management listing
  const getBadgeColor = (roleName: string) => {
    switch (roleName) {
      case 'Unit Owner':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
      case 'Master Tenant':
        return 'bg-green-100 text-green-700 hover:bg-green-200';
      case 'Unit Member':
        return 'bg-pink-100 text-pink-700 hover:bg-pink-200';
      case 'Tenant Member':
        return 'bg-orange-100 text-orange-700 hover:bg-orange-200';
      case 'Record Only':
        return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    }
  };

  // Mock enabled modules list for demonstration
  const enabledModulesList = [
    'Dashboard Access',
    'Property Management',
    'Facility Booking',
    'Community Forum',
    'Billing & Payments',
    'Maintenance Requests',
    'Document Management',
    'Emergency Alerts'
  ].slice(0, role.enabledModules);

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
          onClick={onClose}
        />
      )}

      {/* Role Summary Drawer */}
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
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="text-left flex-1">
                <div className="flex items-center mb-1">
                  <h3 className="text-lg font-semibold text-[#2B7FFF] mr-2">
                    Role Summary
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  View detailed information about role permissions and access levels.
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
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto sidebar-scroll bg-white">
          <div className="p-6 space-y-6">
            <div className="space-y-3">
              {/* Role Badge */}
              <div>
                <Badge
                  className={`${getBadgeColor(role.name)} border-0 font-medium px-3 py-1.5 text-sm`}
                >
                  {role.name}
                </Badge>
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {role.description}
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full mx-auto mb-2">
                  <Users className="h-4 w-4 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-900">{role.assignedUsers}</div>
                <div className="text-sm text-blue-700">Assigned Users</div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-full mx-auto mb-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-900">{role.enabledModules}</div>
                <div className="text-sm text-green-700">Enabled Modules</div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-full mx-auto mb-2">
                  <Calendar className="h-4 w-4 text-purple-600" />
                </div>
                <div className="text-sm font-medium text-purple-900">Last Updated</div>
                <div className="text-sm text-purple-700">{role.updatedAt}</div>
              </div>
            </div>

            {/* Enabled Modules */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Enabled Modules</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-2">
                  {enabledModulesList.map((module, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{module}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Role Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Role Details</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-600">Role ID:</span>
                  <span className="text-sm text-gray-900">{role.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-600">Created Date:</span>
                  <span className="text-sm text-gray-900">{role.createdAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-600">Last Modified:</span>
                  <span className="text-sm text-gray-900">{role.updatedAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-600">Status:</span>
                  <Badge className="bg-green-100 text-green-700 border-0 text-xs">
                    Active
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Close
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={() => {
                console.log('Edit role:', role.id);
                onClose();
              }}
            >
              Edit Role
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}