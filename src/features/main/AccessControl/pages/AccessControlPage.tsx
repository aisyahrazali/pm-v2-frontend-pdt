import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Shield } from 'lucide-react';

export default function AccessControlPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Access Control</h1>
        <p className="text-muted-foreground">Integrated IoT access control and security management</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Access Control System</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Manage access permissions, security credentials, and IoT device integration</p>
        </CardContent>
      </Card>
    </div>
  );
}