import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { FormInput } from 'lucide-react';

export default function EFormPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">E-Form</h1>
        <p className="text-muted-foreground">Digital forms creation and submission management</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FormInput className="w-5 h-5" />
            <span>Form Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <FormInput className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Form management interface</p>
            <p className="text-sm">Create digital forms and manage resident submissions</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}