import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { MessageSquare, HelpCircle } from 'lucide-react';

export default function CommunityManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Community Management</h1>
        <p className="text-muted-foreground">Handle community feedback, inquiries, and discussions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5" />
              <span>Feedback/Inquiry</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Manage resident feedback, complaints, suggestions, and general inquiries</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>Discussion</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Facilitate community discussions and communication forums</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}