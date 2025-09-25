import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Store } from 'lucide-react';

export default function CommercialPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Commercial Management</h1>
        <p className="text-muted-foreground">Commercial engagement and retail space management</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Store className="w-5 h-5" />
            <span>Commercial Operations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Manage commercial spaces, tenant relations, and business operations</p>
        </CardContent>
      </Card>
    </div>
  );
}