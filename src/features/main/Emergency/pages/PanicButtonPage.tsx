import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Zap } from 'lucide-react';

export default function PanicButtonPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Panic Button System</h1>
        <p className="text-muted-foreground">Monitor and manage panic button devices throughout the property</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Panic Button Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Zap className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Panic button system interface</p>
            <p className="text-sm">Monitor device status, test functionality, and manage emergency alerts</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}