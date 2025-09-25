import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Calendar } from 'lucide-react';

export default function EventManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Event Management</h1>
        <p className="text-muted-foreground">Organize and manage community events and activities</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Community Events</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Plan, schedule, and manage community events, activities, and gatherings</p>
        </CardContent>
      </Card>
    </div>
  );
}