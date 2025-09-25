import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { FileBarChart, FileSearch, Phone } from 'lucide-react';

export default function ReportsAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Reports & Analytics</h1>
        <p className="text-muted-foreground">Generate reports, view audit trails, and monitor security call logs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileBarChart className="w-5 h-5" />
              <span>Reports</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Generate comprehensive reports on property operations and metrics</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileSearch className="w-5 h-5" />
              <span>Audit Trails</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Track and monitor all system activities and user actions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>Security Call Logs</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Monitor and review security-related calls and incidents</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}