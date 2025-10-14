import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Activity } from 'lucide-react';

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

interface ActivityLogsProps {
  userData: UserData;
  userType: 'employee' | 'resident' | 'tenant' | 'occupant';
}

export function ActivityLogs({}: ActivityLogsProps) {
  return (
    <div className="space-y-4">
      <Card className="border-blue-100 bg-white">
        <CardHeader className="border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 pb-3 rounded-t-lg">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3>Activity Logs & Audit Trail</h3>
                <p className="text-muted-foreground mt-0.5">Level activity tracking and system logs</p>
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center">
          <Activity className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Activity Logging Coming Soon</h3>
          <p className="text-gray-600 mb-4">Comprehensive activity tracking and audit trail system for level management operations will be available soon.</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
            <h4 className="font-medium text-blue-900 mb-2">Planned Features:</h4>
            <ul className="text-blue-800 text-sm space-y-1 text-left">
              <li>• Real-time activity monitoring</li>
              <li>• User action audit trails</li>
              <li>• System change logs and history</li>
              <li>• Automated alert notifications</li>
              <li>• Activity reporting and analytics</li>
            </ul>
          </div>
        </CardContent>
      </Card> 
    </div>
  );
}