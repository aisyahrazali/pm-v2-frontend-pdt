import { Card, CardHeader, CardTitle, CardContent } from '../../../../components/ui/card';
import { FileText } from 'lucide-react';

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
  tenantName?: string;
  tenantId?: string;
  leaseType?: string;
  leaseStartDate?: string;
  leaseEndDate?: string;
  occupantName?: string;
  occupantId?: string;
  category?: string;
  registrationDate?: string;
}

interface DocumentsProps {
  userData: UserData;
  userType: 'resident' | 'tenant' | 'occupant';
}

export function Documents({}: DocumentsProps) {
  return (
    <div className="space-y-6">
      <Card className="border-blue-100 bg-white">
        <CardHeader className="border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 pb-3 rounded-t-lg">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3>Documents & Attachments</h3>
                <p className="text-muted-foreground mt-0.5">Unit documentation and file management</p>
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center">
          <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Document Management Coming Soon</h3>
          <p className="text-gray-600 mb-4">Comprehensive document storage, version control, and file sharing capabilities for unit management will be available soon.</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
            <h4 className="font-medium text-blue-900 mb-2">Planned Features:</h4>
            <ul className="text-blue-800 text-sm space-y-1 text-left">
              <li>• Secure document upload and storage</li>
              <li>• Version control and document history</li>
              <li>• Category-based file organization</li>
              <li>• Bulk download and export options</li>
              <li>• Document sharing with residents and tenants</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}