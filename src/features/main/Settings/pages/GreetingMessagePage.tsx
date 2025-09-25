import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { MessageCircle } from 'lucide-react';

export default function GreetingMessagePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Greeting Message</h1>
        <p className="text-muted-foreground">Configure welcome messages and notifications for residents</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5" />
            <span>Message Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Greeting message interface</p>
            <p className="text-sm">Customize welcome messages and system notifications</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}