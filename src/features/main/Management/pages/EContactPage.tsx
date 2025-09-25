import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Contact } from 'lucide-react';

export default function EContactPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">E-Contact</h1>
        <p className="text-muted-foreground">Community contact directory and communication management</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Contact className="w-5 h-5" />
            <span>Contact Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Contact className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Contact management interface</p>
            <p className="text-sm">Manage community directory and communication channels</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}