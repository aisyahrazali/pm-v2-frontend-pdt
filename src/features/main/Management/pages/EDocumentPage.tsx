import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { FileText } from 'lucide-react';

export default function EDocumentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">E-Document</h1>
        <p className="text-muted-foreground">Digital document management and sharing system</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>Document Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Document management interface</p>
            <p className="text-sm">Upload, organize, and share digital documents with residents</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}