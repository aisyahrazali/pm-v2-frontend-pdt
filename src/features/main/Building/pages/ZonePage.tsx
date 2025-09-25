import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { MapPin } from 'lucide-react';

export default function ZonePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Zone Management</h1>
        <p className="text-muted-foreground">Configure and manage building zones, areas, and access control regions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span>Zone Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Zone management interface</p>
            <p className="text-sm">Configure zones, access levels, and area restrictions</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}