import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function DefectManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Defect Management</h1>
        <p className="text-muted-foreground">Track and manage defect reports and rectification processes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5" />
            <span>Defect Tracking</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Defect management interface</p>
            <p className="text-sm">Track defect reports, assign teams, and monitor rectification progress</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}