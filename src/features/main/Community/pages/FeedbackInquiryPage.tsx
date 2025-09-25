import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { HelpCircle } from 'lucide-react';

export default function FeedbackInquiryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Feedback/Inquiry</h1>
        <p className="text-muted-foreground">Handle resident feedback, complaints, and general inquiries</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <HelpCircle className="w-5 h-5" />
            <span>Feedback Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <HelpCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Feedback management interface</p>
            <p className="text-sm">Process resident feedback, complaints, and support requests</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}