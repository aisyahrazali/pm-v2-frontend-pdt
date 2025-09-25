import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Calendar } from 'lucide-react';

export default function DeveloperAppointmentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Developer Appointments</h1>
        <p className="text-muted-foreground">Schedule and manage appointments with property owners and developers</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Appointment Scheduling</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Appointment management interface</p>
            <p className="text-sm">Schedule inspections, meetings, and developer consultations</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}