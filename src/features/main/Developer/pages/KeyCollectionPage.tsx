import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Key, Calendar, Clock, CheckCircle, Eye } from 'lucide-react';

const keyCollections = [
  {
    id: 1,
    unitNumber: '12-03',
    block: 'Block A',
    ownerName: 'Mr. Lim Wei Ming',
    contactNumber: '+65 9123 4567',
    scheduledDate: '2025-06-15',
    status: 'scheduled',
    collectionTime: '2:00 PM'
  },
  {
    id: 2,
    unitNumber: '15-08',
    block: 'Block B',
    ownerName: 'Ms. Sarah Chen',
    contactNumber: '+65 9234 5678',
    scheduledDate: '2025-06-12',
    status: 'completed',
    collectionTime: '10:30 AM'
  },
  {
    id: 3,
    unitNumber: '08-12',
    block: 'Block C',
    ownerName: 'Dr. Raj Kumar',
    contactNumber: '+65 9345 6789',
    scheduledDate: '2025-06-18',
    status: 'pending',
    collectionTime: '3:30 PM'
  }
];

export default function KeyCollectionPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Completed</Badge>;
      case 'scheduled':
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800">Scheduled</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Pending</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Key Collection</h1>
        <p className="text-muted-foreground">Manage unit key collection schedules and handover processes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Key className="w-5 h-5" />
            <span>Key Collection Schedule</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {keyCollections.map((collection) => (
              <div key={collection.id} className="p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-sm">Unit {collection.unitNumber} - {collection.block}</h4>
                      {getStatusBadge(collection.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">{collection.ownerName}</p>
                    <p className="text-xs text-muted-foreground">{collection.contactNumber}</p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {collection.scheduledDate}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {collection.collectionTime}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    {collection.status === 'scheduled' && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Complete
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}