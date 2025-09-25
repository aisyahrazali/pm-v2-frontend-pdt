import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Wrench } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Maintenance Management</h1>
        <p className="text-muted-foreground">Work orders, scheduling, and maintenance operations</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wrench className="w-5 h-5" />
            <span>Maintenance Operations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Track work orders, schedule maintenance, and manage service requests</p>
        </CardContent>
      </Card>
    </div>
  );
}