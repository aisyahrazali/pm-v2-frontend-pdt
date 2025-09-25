import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Calendar } from 'lucide-react';

export default function ManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Event Management</h1>
        <p className="text-muted-foreground">Community event planning and coordination</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Event Planning</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Event management interface</p>
            <p className="text-sm">Plan, schedule, and coordinate community events and activities</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}