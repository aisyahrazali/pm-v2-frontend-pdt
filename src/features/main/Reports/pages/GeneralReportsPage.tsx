import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { FileBarChart } from 'lucide-react';

export default function GeneralReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">General Reports</h1>
        <p className="text-muted-foreground">Generate comprehensive property and operational reports</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileBarChart className="w-5 h-5" />
            <span>Report Generation</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <FileBarChart className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Report generation interface</p>
            <p className="text-sm">Create detailed reports on property operations and metrics</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}