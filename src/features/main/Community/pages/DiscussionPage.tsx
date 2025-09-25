import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { MessageSquare } from 'lucide-react';

export default function DiscussionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Community Discussion</h1>
        <p className="text-muted-foreground">Facilitate community discussions and forums</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5" />
            <span>Discussion Forums</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Discussion management interface</p>
            <p className="text-sm">Moderate community discussions and facilitate communication</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}