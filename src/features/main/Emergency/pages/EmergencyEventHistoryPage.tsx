import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { History } from 'lucide-react';

export default function EmergencyEventHistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Emergency Event History</h1>
        <p className="text-muted-foreground">View historical emergency events, drills, and incident reports</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <History className="w-5 h-5" />
            <span>Event History</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <History className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Emergency history interface</p>
            <p className="text-sm">Browse past emergency events, drills, and response analytics</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}