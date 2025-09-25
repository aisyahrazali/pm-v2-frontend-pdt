import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Progress } from '../../../../components/ui/progress';
import { Users, AlertTriangle } from 'lucide-react';

const rollCallData = [
  {
    floor: 'Level 5',
    totalResidents: 24,
    accountedFor: 21,
    missing: 3,
    status: 'incomplete'
  },
  {
    floor: 'Level 4',
    totalResidents: 24,
    accountedFor: 24,
    missing: 0,
    status: 'complete'
  },
  {
    floor: 'Level 3',
    totalResidents: 24,
    accountedFor: 22,
    missing: 2,
    status: 'incomplete'
  }
];

export default function RollCallPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'complete':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Complete</Badge>;
      case 'incomplete':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Incomplete</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Emergency Roll Call</h1>
        <p className="text-muted-foreground">Monitor and track resident evacuation during emergency situations</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5" />
            <span>Emergency Roll Call Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h3 className="text-sm">Fire Emergency - Block A Level 5</h3>
              </div>
              <p className="text-xs text-red-600">Active evacuation in progress. Roll call status below:</p>
            </div>

            <div className="space-y-3">
              {rollCallData.map((floor, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm">{floor.floor}</h4>
                      <p className="text-xs text-muted-foreground">
                        {floor.accountedFor}/{floor.totalResidents} residents accounted for
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      {floor.missing > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {floor.missing} missing
                        </Badge>
                      )}
                      {getStatusBadge(floor.status)}
                    </div>
                  </div>
                  <div className="mt-2">
                    <Progress
                      value={(floor.accountedFor / floor.totalResidents) * 100}
                      className="h-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}