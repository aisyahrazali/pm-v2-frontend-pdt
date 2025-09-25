import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { FileText } from 'lucide-react';

export default function EInfoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">E-Info (Notice, News)</h1>
        <p className="text-muted-foreground">Manage community notices, news, and information broadcasts</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>Information Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>E-Info management interface</p>
            <p className="text-sm">Create and distribute notices, news, and community announcements</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}