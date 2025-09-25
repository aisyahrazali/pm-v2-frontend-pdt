import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Phone } from 'lucide-react';

export default function SecurityCallLogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Security Call Logs</h1>
        <p className="text-muted-foreground">Monitor and review security-related calls and incidents</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Phone className="w-5 h-5" />
            <span>Security Logs</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Phone className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Security log interface</p>
            <p className="text-sm">Review security calls, incidents, and response records</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}