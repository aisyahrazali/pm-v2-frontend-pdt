import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Badge } from '../../../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../../../components/ui/avatar';
import {
  Users,
  UserCheck,
  Clock,
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  MapPin,
  Eye,
  UserPlus,
  ChevronDown,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  BarChart3
} from 'lucide-react';

const mockVisitorData = {
  totalVisitors: 1247,
  activeVisitors: 38,
  pendingApprovals: 12,
  completedVisits: 89,
  dailyTrend: '+12%',
  weeklyTrend: '+8%'
};

const mockRecentVisitors = [
  {
    id: 1,
    name: 'Sarah Johnson',
    purpose: 'Business Meeting',
    host: 'John Doe - Unit 12A',
    timeIn: '09:30 AM',
    status: 'checked-in',
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'Michael Chen',
    purpose: 'Delivery Service',
    host: 'Property Management',
    timeIn: '10:15 AM',
    status: 'pending',
    photo: null // No photo - will show initials
  },
  {
    id: 3,
    name: 'Emily Davis',
    purpose: 'Family Visit',
    host: 'Mary Smith - Unit 8B',
    timeIn: '11:00 AM',
    status: 'checked-in',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 4,
    name: 'Robert Wilson',
    purpose: 'Maintenance',
    host: 'Facilities Team',
    timeIn: '08:45 AM',
    status: 'checked-out',
    photo: null // No photo - will show initials
  }
];

const mockPendingApprovals = [
  {
    id: 1,
    visitorName: 'Jennifer Martinez',
    purpose: 'Business Meeting',
    requestedTime: '2:00 PM Today',
    host: 'Alex Thompson - Unit 15C',
    submitted: '30 min ago'
  },
  {
    id: 2,
    visitorName: 'David Lee',
    purpose: 'Property Viewing',
    requestedTime: '4:30 PM Today',
    host: 'Sales Office',
    submitted: '1 hour ago'
  },
  {
    id: 3,
    visitorName: 'Lisa Anderson',
    purpose: 'Family Visit',
    requestedTime: '6:00 PM Today',
    host: 'Mark Davis - Unit 9A',
    submitted: '2 hours ago'
  }
];

const mockLiveActivity = [
  {
    id: 1,
    action: 'Visitor Check-in',
    visitor: 'Sarah Johnson',
    location: 'Main Lobby',
    time: '2 min ago',
    type: 'check-in'
  },
  {
    id: 2,
    action: 'Visitor Approved',
    visitor: 'Michael Chen',
    location: 'Unit 12A',
    time: '5 min ago',
    type: 'approval'
  },
  {
    id: 3,
    action: 'Visitor Check-out',
    visitor: 'Robert Wilson',
    location: 'Main Lobby',
    time: '8 min ago',
    type: 'check-out'
  },
  {
    id: 4,
    action: 'New Visit Request',
    visitor: 'Jennifer Martinez',
    location: 'Unit 15C',
    time: '12 min ago',
    type: 'request'
  }
];

export default function VisitorDashboardPage() {
  // Visitor overview metrics for the cards - matching E-Billing design
  const visitorMetrics = [
    {
      key: 'total',
      title: 'Total Visitors',
      value: mockVisitorData.totalVisitors.toLocaleString(),
      change: '+8% from last week',
      changeType: 'increase',
      icon: Users,
      color: 'var(--icon-gradient-14)',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30'
    },
    {
      key: 'active',
      title: 'Active Visitors',
      value: mockVisitorData.activeVisitors.toString(),
      change: '+12% from yesterday',
      changeType: 'increase',
      icon: Activity,
      color: 'var(--icon-gradient-15)',
      bgColor: 'bg-green-50 dark:bg-green-950/30'
    },
    {
      key: 'pending',
      title: 'Pending Approvals',
      value: mockVisitorData.pendingApprovals.toString(),
      change: 'Requires attention',
      changeType: 'neutral',
      icon: Clock,
      color: 'var(--icon-gradient-16)',
      bgColor: 'bg-orange-50 dark:bg-orange-950/30'
    },
    {
      key: 'completed',
      title: 'Completed Visits',
      value: mockVisitorData.completedVisits.toString(),
      change: "Today's visits",
      changeType: 'neutral',
      icon: UserCheck,
      color: 'var(--icon-gradient-17)',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner - Matching E-Billing Style */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 via-fuchsia-600 to-pink-700 p-6 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-fuchsia-500/20 to-pink-500/20"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2 group cursor-pointer hover:opacity-80 transition-opacity duration-200">
                <h1 className="text-2xl font-bold">
                  SkyHill Residence
                </h1>
                <ChevronDown className="w-5 h-5 text-purple-200 group-hover:text-white transition-colors duration-200" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-purple-200">Last Updated:</span>
                <span className="text-sm text-purple-200">Today, 8:08 AM</span>
                <RefreshCw className="w-4 h-4 text-purple-200" />
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{mockVisitorData.totalVisitors.toLocaleString()}</div>
                <div className="text-purple-200 text-sm">Total Visitors</div>
              </div>
              <div className="w-px h-12 bg-purple-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-300">{mockVisitorData.activeVisitors}</div>
                <div className="text-purple-200 text-sm">Active</div>
              </div>
              <div className="w-px h-12 bg-purple-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">{mockVisitorData.pendingApprovals}</div>
                <div className="text-purple-200 text-sm">Pending</div>
              </div>
              <div className="w-px h-12 bg-purple-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-300">{mockVisitorData.completedVisits}</div>
                <div className="text-purple-200 text-sm">Completed</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4 opacity-20">
          <UserPlus className="w-32 h-32 transform rotate-12" />
        </div>
      </div>

      {/* Visitor Overview - Matching System Overview Design */}
      <Card className="bg-gradient-card shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <span>Visitor Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {visitorMetrics.map((metric) => {
              const isPositiveChange = metric.change.includes('+') || metric.changeType === 'increase';
              const isNeutralChange = metric.changeType === 'neutral';
              const changeColor = metric.change === "Today's visits" ? 'text-gray-600' : (isNeutralChange ? 'text-red-600' : (isPositiveChange ? 'text-green-600' : 'text-red-600'));
              const arrowColor = isNeutralChange ? 'text-gray-500' : (isPositiveChange ? 'text-green-500' : 'text-red-500');

              return (
                <div
                  key={metric.key}
                  className={`p-4 rounded-xl ${metric.bgColor} border border-transparent relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                      <metric.icon className="w-4 h-4" style={{ color: metric.color }} />
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {metric.title}
                    </p>
                    <div className="flex items-center mt-1">
                      {!isNeutralChange && (
                        <>
                          {isPositiveChange ? (
                            <ArrowUp className={`w-3 h-3 ${arrowColor} mr-1`} />
                          ) : (
                            <ArrowDown className={`w-3 h-3 ${arrowColor} mr-1`} />
                          )}
                        </>
                      )}
                      <span className={`text-xs ${changeColor}`}>{metric.change}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 opacity-10">
                    <metric.icon className="w-full h-full transform translate-x-2 translate-y-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Visitors */}
        <Card className="bg-gradient-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-icon-14" />
              Recent Visitors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRecentVisitors.map((visitor) => (
                <div key={visitor.id} className="flex items-center justify-between p-3 rounded-lg bg-white/50 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={visitor.photo || undefined}
                        alt={visitor.name}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white text-sm">
                        {visitor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{visitor.name}</p>
                      <p className="text-sm text-gray-600">{visitor.purpose}</p>
                      <p className="text-xs text-gray-500">{visitor.host}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{visitor.timeIn}</p>
                    <Badge
                      variant={visitor.status === 'checked-in' ? 'default' : visitor.status === 'pending' ? 'secondary' : 'outline'}
                      className="text-xs"
                    >
                      {visitor.status === 'checked-in' && <CheckCircle className="h-3 w-3 mr-1" />}
                      {visitor.status === 'pending' && <Clock className="h-3 w-3 mr-1" />}
                      {visitor.status === 'checked-out' && <XCircle className="h-3 w-3 mr-1" />}
                      {visitor.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              <Eye className="h-4 w-4 mr-2" />
              View All Visitors
            </Button>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card className="bg-gradient-card gradient-border-purple-pink shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-icon-16" />
              Pending Approvals
              <Badge variant="destructive" className="ml-2">{mockPendingApprovals.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPendingApprovals.map((request) => (
                <div key={request.id} className="p-3 rounded-lg bg-white/50 border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-gray-900">{request.visitorName}</p>
                      <p className="text-sm text-gray-600">{request.purpose}</p>
                    </div>
                    <span className="text-xs text-gray-500">{request.submitted}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {request.requestedTime}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {request.host}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="h-7 text-xs">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Approve
                    </Button>
                    <Button variant="outline" size="sm" className="h-7 text-xs">
                      <XCircle className="h-3 w-3 mr-1" />
                      Decline
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Activity Feed */}
      <Card className="bg-gradient-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-icon-15" />
            Live Activity Feed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockLiveActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg bg-white/50 border border-gray-100">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activity.type === 'check-in' ? 'bg-green-100 text-green-600' :
                  activity.type === 'check-out' ? 'bg-red-100 text-red-600' :
                    activity.type === 'approval' ? 'bg-blue-100 text-blue-600' :
                      'bg-yellow-100 text-yellow-600'
                  }`}>
                  {activity.type === 'check-in' && <CheckCircle className="h-4 w-4" />}
                  {activity.type === 'check-out' && <XCircle className="h-4 w-4" />}
                  {activity.type === 'approval' && <UserCheck className="h-4 w-4" />}
                  {activity.type === 'request' && <AlertTriangle className="h-4 w-4" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.visitor} • {activity.location}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            <Activity className="h-4 w-4 mr-2" />
            View Complete Activity Log
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}