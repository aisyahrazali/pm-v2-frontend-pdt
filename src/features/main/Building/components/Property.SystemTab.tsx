// Only importing the icons that are currently being used
// Other icons are commented out for future use
import {
  /* Droplets,
  Lock,*/
  Settings,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import type { Property } from '../pages/Property.listPage';

interface PropertySystemTabProps {
  property: Property & { facilities?: number };
  onBack: () => void;
}

export function PropertySystemTab(_props: PropertySystemTabProps) {
  // This component is a placeholder for future implementation
  // Systems data and helper functions are commented out to avoid unused variable warnings
  // They will be uncommented when the feature is fully implemented

  /*
  const systems = [
    {
      name: 'Security System',
      status: 'Active',
      lastCheck: '2 hours ago',
      icon: Shield,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      details: '24 CCTV cameras, 6 access points'
    },
    {
      name: 'Network Infrastructure',
      status: 'Active',
      lastCheck: '1 hour ago',
      icon: Wifi,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      details: 'Fiber optic, 1Gbps connection'
    },
    {
      name: 'Power Systems',
      status: 'Active',
      lastCheck: '30 minutes ago',
      icon: Zap,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      details: 'Main + backup generators'
    },
    {
      name: 'Water Management',
      status: 'Active',
      lastCheck: '1 hour ago',
      icon: Droplets,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100',
      details: 'Smart meters, leak detection'
    },
    {
      name: 'HVAC Systems',
      status: 'Maintenance',
      lastCheck: '4 hours ago',
      icon: Thermometer,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      details: 'Central air conditioning'
    },
    {
      name: 'Access Control',
      status: 'Active',
      lastCheck: '15 minutes ago',
      icon: Lock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      details: 'Card readers, biometric scanners'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Maintenance':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Error':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  */

  return (
    <Card className="bg-white border-blue-100">
      <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3>System Management</h3>
              <p className="text-muted-foreground mt-0.5">Building systems monitoring and maintenance</p>
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8 text-center">
        <Settings className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <h3 className="mb-2 text-lg font-medium text-gray-900">System Management Coming Soon</h3>
        <p className="mb-4 text-gray-600">Comprehensive building system monitoring, maintenance scheduling, and facility management capabilities will be available soon.</p>
        <div className="max-w-md p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
          <h4 className="mb-2 font-medium text-blue-900">Planned Features:</h4>
          <ul className="space-y-1 text-sm text-left text-blue-800">
            <li>• Real-time system status monitoring</li>
            <li>• Automated maintenance scheduling</li>
            <li>• HVAC, electrical, and water system controls</li>
            <li>• Facility and amenity management</li>
            <li>• Emergency system alerts and notifications</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}