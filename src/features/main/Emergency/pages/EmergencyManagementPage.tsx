import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../../components/ui/tabs';
import {
  AlertTriangle,
  MapPin,
  Clock,
  CheckCircle,
  Eye,
  Plus
} from 'lucide-react';

const activeEmergencies = [
  {
    id: 1,
    type: 'Fire Alarm',
    location: 'Block A - Level 5',
    reportedAt: '2025-06-10 14:30',
    status: 'active',
    respondersAssigned: 3,
    evacuationStatus: 'in-progress'
  },
  {
    id: 2,
    type: 'Medical Emergency',
    location: 'Block B - Unit 12-03',
    reportedAt: '2025-06-10 13:15',
    status: 'resolved',
    respondersAssigned: 2,
    evacuationStatus: 'not-required'
  }
];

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

const emergencyHistory = [
  {
    id: 1,
    type: 'Fire Drill',
    date: '2025-05-15',
    duration: '45 minutes',
    status: 'completed',
    participants: 342,
    notes: 'Successful evacuation drill'
  },
  {
    id: 2,
    type: 'Medical Emergency',
    date: '2025-05-08',
    duration: '15 minutes',
    status: 'resolved',
    participants: 5,
    notes: 'Resident slip and fall incident'
  },
  {
    id: 3,
    type: 'Security Alert',
    date: '2025-04-22',
    duration: '30 minutes',
    status: 'resolved',
    participants: 8,
    notes: 'Unauthorized access attempt'
  }
];

const panicButtons = [
  {
    id: 1,
    location: 'Main Lobby',
    status: 'active',
    lastTested: '2025-06-01',
    batteryLevel: 85
  },
  {
    id: 2,
    location: 'Parking Level B1',
    status: 'active',
    lastTested: '2025-06-01',
    batteryLevel: 92
  },
  {
    id: 3,
    location: 'Swimming Pool Area',
    status: 'maintenance',
    lastTested: '2025-05-28',
    batteryLevel: 23
  },
  {
    id: 4,
    location: 'Gym Facility',
    status: 'active',
    lastTested: '2025-06-01',
    batteryLevel: 78
  }
];

export default function EmergencyManagementPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="destructive">Active</Badge>;
      case 'resolved':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Resolved</Badge>;
      case 'completed':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Completed</Badge>;
      case 'incomplete':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Incomplete</Badge>;
      case 'complete':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Complete</Badge>;
      case 'maintenance':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Maintenance</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Emergency Management</h1>
          <p className="text-muted-foreground">Monitor roll calls, emergency events, and panic button systems</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700">
          <Plus className="w-4 h-4 mr-2" />
          Emergency Drill
        </Button>
      </div>

      {/* Emergency Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Active Emergencies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">
              {activeEmergencies.filter(e => e.status === 'active').length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Responders On Duty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">12</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Panic Buttons Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">
              {panicButtons.filter(p => p.status === 'active').length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Last Drill</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg">May 15</div>
            <div className="text-xs text-muted-foreground">26 days ago</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="rollcall">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="rollcall">Roll Call</TabsTrigger>
          <TabsTrigger value="events">Emergency Events</TabsTrigger>
          <TabsTrigger value="history">Event History</TabsTrigger>
          <TabsTrigger value="panic">Panic Button</TabsTrigger>
        </TabsList>

        {/* Roll Call Tab */}
        <TabsContent value="rollcall" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Roll Call Status</CardTitle>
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
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${floor.status === 'complete' ? 'bg-green-600' : 'bg-orange-600'}`}
                          style={{ width: `${(floor.accountedFor / floor.totalResidents) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Emergency Events Tab */}
        <TabsContent value="events" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Emergency Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeEmergencies.map((emergency) => (
                  <div key={emergency.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <h4 className="text-sm">{emergency.type}</h4>
                          {getStatusBadge(emergency.status)}
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{emergency.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>Reported: {emergency.reportedAt}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-xs">
                          <span>Responders: {emergency.respondersAssigned}</span>
                          <span>Evacuation: {emergency.evacuationStatus.replace('-', ' ')}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        {emergency.status === 'active' && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Resolve
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Emergency History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Event History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {emergencyHistory.map((event) => (
                  <div key={event.id} className="p-3 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-3">
                          <h4 className="text-sm">{event.type}</h4>
                          {getStatusBadge(event.status)}
                        </div>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>Date: {event.date}</span>
                          <span>Duration: {event.duration}</span>
                          <span>Participants: {event.participants}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{event.notes}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Panic Button Tab */}
        <TabsContent value="panic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Panic Button System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {panicButtons.map((button) => (
                  <div key={button.id} className="p-4 border rounded-lg">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm">{button.location}</h4>
                        {getStatusBadge(button.status)}
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Tested:</span>
                          <span>{button.lastTested}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Battery Level:</span>
                          <span className={button.batteryLevel < 30 ? 'text-red-600' : 'text-green-600'}>
                            {button.batteryLevel}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${button.batteryLevel < 30 ? 'bg-red-600' : 'bg-green-600'}`}
                          style={{ width: `${button.batteryLevel}%` }}
                        ></div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          Test
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          Maintain
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}