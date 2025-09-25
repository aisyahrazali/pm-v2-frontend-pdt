import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Badge } from '../../../../components/ui/badge';
import { Car, Plus } from 'lucide-react';

export default function ParkingPage() {
  const parkingStats = [
    { id: 1, label: 'Total Parking Slots', value: '248', change: '+0%', color: 'text-blue-600' },
    { id: 2, label: 'Occupied Slots', value: '186', change: '+12%', color: 'text-green-600' },
    { id: 3, label: 'Available Slots', value: '62', change: '-12%', color: 'text-orange-600' },
    { id: 4, label: 'Reserved Slots', value: '24', change: '+3%', color: 'text-purple-600' },
  ];

  const recentActivity = [
    { id: 1, action: 'Parking slot A-15 allocated to Unit 12-03', time: '2 minutes ago', type: 'allocation' },
    { id: 2, action: 'Visitor parking extended for slot V-08', time: '15 minutes ago', type: 'extension' },
    { id: 3, action: 'Monthly parking fee collected from Unit 08-05', time: '1 hour ago', type: 'payment' },
    { id: 4, action: 'Parking violation reported at slot B-22', time: '2 hours ago', type: 'violation' },
    { id: 5, action: 'New parking application submitted by Unit 15-07', time: '3 hours ago', type: 'application' },
  ];

  const parkingCards = [
    {
      id: 'slot-management',
      title: 'Slot Management',
      description: 'Manage parking slot allocations, availability, and assignments',
      stats: '248 Total Slots'
    },
    {
      id: 'reservations',
      title: 'Reservations',
      description: 'Handle parking reservations for residents and visitors',
      stats: '24 Active Reservations'
    },
    {
      id: 'assignments',
      title: 'Assignments',
      description: 'Assign permanent parking slots to unit owners',
      stats: '186 Assigned Units'
    },
    {
      id: 'analytics',
      title: 'Parking Analytics',
      description: 'View parking usage statistics and generate reports',
      stats: '75% Occupancy Rate'
    }
  ];

  const quickActions = [
    { id: 'new-assignment', label: 'New Assignment' },
    { id: 'search-slot', label: 'Search Slot' },
    { id: 'visitor-parking', label: 'Visitor Parking' },
    { id: 'parking-settings', label: 'Settings' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Parking Management</h1>
          <p className="text-gray-600 mt-1">Manage parking slots, assignments, and reservations</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          New Assignment
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {parkingStats.map((stat) => (
          <Card key={stat.id} className="hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className="flex flex-col items-end">
                  <Car className={`w-8 h-8 ${stat.color}`} />
                  <span className={`text-xs font-medium mt-2 ${stat.color}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Frequently used parking management functions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Button
                key={action.id}
                variant="outline"
                className="h-16 text-center hover:shadow-md transition-all"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Parking Management Cards */}
        <Card>
          <CardHeader>
            <CardTitle>Parking Management</CardTitle>
            <CardDescription>
              Access different parking management modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4">
              {parkingCards.map((card) => (
                <div
                  key={card.id}
                  className="p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
                >
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-900">{card.title}</h3>
                    <p className="text-sm text-gray-600">{card.description}</p>
                    <p className="text-xs text-gray-500">{card.stats}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest parking-related activities and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {activity.type}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}