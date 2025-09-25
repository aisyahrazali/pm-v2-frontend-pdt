import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { UserCheck } from 'lucide-react';

export default function TenantsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Tenant Management</h1>
        <p className="text-muted-foreground">Manage tenant information, leases, and rental operations</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <UserCheck className="w-5 h-5" />
            <span>Tenant Directory</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Comprehensive tenant management including lease agreements, payments, and communication</p>
        </CardContent>
      </Card>
    </div>
  );
}