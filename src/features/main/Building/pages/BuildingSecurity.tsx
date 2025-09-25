import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Shield } from 'lucide-react';

export default function BuildingSecurity() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Security Management</h1>
        <p className="text-muted-foreground">Manage security personnel, schedules, and protocols</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Security Operations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Security management interface</p>
            <p className="text-sm">Configure security personnel, shift schedules, and access protocols</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}