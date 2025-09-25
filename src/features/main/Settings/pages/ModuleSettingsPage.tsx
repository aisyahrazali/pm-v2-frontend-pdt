import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Settings } from 'lucide-react';

export default function ModuleSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Module Settings</h1>
        <p className="text-muted-foreground">Enable/disable modules and configure system-wide settings</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>System Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Settings className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Module settings interface</p>
            <p className="text-sm">Configure module availability and system-wide preferences</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}