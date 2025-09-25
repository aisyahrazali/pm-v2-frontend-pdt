import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { MapPin } from 'lucide-react';

export default function ManageFacilityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Manage Facility</h1>
        <p className="text-muted-foreground">Configure and manage community facilities and amenities</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span>Facility Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Facility management interface</p>
            <p className="text-sm">Add, edit, and configure community facilities and amenities</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}