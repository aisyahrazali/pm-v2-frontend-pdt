import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Users } from 'lucide-react';

export default function BuildingAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Building Administrators</h1>
        <p className="text-muted-foreground">Manage building administrators, property managers, and staff members</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5" />
            <span>Administrator Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Administrator management interface</p>
            <p className="text-sm">Add, edit, and manage building administrators and their permissions</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}