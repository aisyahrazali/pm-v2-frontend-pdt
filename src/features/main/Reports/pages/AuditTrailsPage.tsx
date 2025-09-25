import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { FileSearch } from 'lucide-react';

export default function AuditTrailsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Audit Trails</h1>
        <p className="text-muted-foreground">Track and monitor all system activities and user actions</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileSearch className="w-5 h-5" />
            <span>Audit Monitoring</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <FileSearch className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Audit trail interface</p>
            <p className="text-sm">Monitor user activities and system changes for compliance</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}