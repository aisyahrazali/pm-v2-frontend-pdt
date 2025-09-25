import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import {
  BookOpen,
  Users,
  TrendingUp,
  Book,
  Tablet,
  HandHeart,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  RefreshCw,
  BarChart3,
  ArrowUp,
  ArrowDown,
  Download,
  BookmarkPlus,
  Timer,
  UserPlus,
  Bookmark,
  Star
} from 'lucide-react';

const mockLibraryData = {
  totalBooks: 8247,
  totalMembers: 1856,
  activeLoans: 342,
  overdueBooks: 28,
  eBooks: 3420,
  physicalBooks: 4827,
  weeklyTrend: '+5.2%',
  memberTrend: '+12%'
};

const mockRecentActivity = [
  {
    id: 1,
    type: 'loan',
    message: 'John Doe borrowed "Advanced React Programming"',
    time: '5 minutes ago',
    icon: BookOpen,
    color: 'text-blue-600'
  },
  {
    id: 2,
    type: 'return',
    message: 'Sarah Kim returned "Digital Marketing Basics"',
    time: '12 minutes ago',
    icon: CheckCircle,
    color: 'text-green-600'
  },
  {
    id: 3,
    type: 'registration',
    message: 'New member Alex Chen registered',
    time: '25 minutes ago',
    icon: Users,
    color: 'text-purple-600'
  },
  {
    id: 4,
    type: 'overdue',
    message: 'Overdue reminder sent to Michael Wong',
    time: '1 hour ago',
    icon: AlertCircle,
    color: 'text-orange-600'
  },
  {
    id: 5,
    type: 'ebook',
    message: 'New eBook "AI Revolution" added to collection',
    time: '2 hours ago',
    icon: Tablet,
    color: 'text-indigo-600'
  }
];

const mockPopularBooks = [
  {
    title: 'The Art of Programming',
    author: 'Donald Knuth',
    loans: 45,
    type: 'Physical',
    rating: 4.8
  },
  {
    title: 'Modern Web Development',
    author: 'Jane Smith',
    loans: 38,
    type: 'eBook',
    rating: 4.7
  },
  {
    title: 'Data Science Fundamentals',
    author: 'Robert Chen',
    loans: 35,
    type: 'Physical',
    rating: 4.6
  },
  {
    title: 'Machine Learning Basics',
    author: 'Emily Davis',
    loans: 32,
    type: 'eBook',
    rating: 4.9
  }
];

const mockOverdueBooks = [
  {
    id: 1,
    title: 'Database Design Principles',
    member: 'Michael Wong',
    dueDate: '3 days ago',
    fine: 15.00
  },
  {
    id: 2,
    title: 'Network Security Guide',
    member: 'Lisa Zhang',
    dueDate: '1 day ago',
    fine: 5.00
  },
  {
    id: 3,
    title: 'Cloud Computing Essentials',
    member: 'David Park',
    dueDate: '5 days ago',
    fine: 25.00
  }
];

const libraryMetrics = [
  {
    key: 'dailyLoans',
    title: 'Daily Loans',
    value: '67',
    change: '+8 from yesterday',
    changeType: 'increase',
    icon: HandHeart,
    color: 'var(--icon-gradient-5)',
    bgColor: 'bg-green-50 dark:bg-green-950/30'
  },
  {
    key: 'newMembers',
    title: 'New Members',
    value: '23',
    change: 'This week',
    changeType: 'neutral',
    icon: UserPlus,
    color: 'var(--icon-gradient-14)',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30'
  },
  {
    key: 'avgLoanDuration',
    title: 'Avg Loan Duration',
    value: '12.5 days',
    change: '-1.2 days improvement',
    changeType: 'decrease',
    icon: Timer,
    color: 'var(--icon-gradient-9)',
    bgColor: 'bg-orange-50 dark:bg-orange-950/30'
  },
  {
    key: 'reservations',
    title: 'Book Reservations',
    value: '89',
    change: '+15% this month',
    changeType: 'increase',
    icon: Bookmark,
    color: 'var(--icon-gradient-19)',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30'
  }
];

const collectionBreakdown = [
  { category: 'Technology', count: 1850, percentage: 22.4, color: '#3b82f6' },
  { category: 'Business', count: 1240, percentage: 15.0, color: '#10b981' },
  { category: 'Science', count: 1180, percentage: 14.3, color: '#8b5cf6' },
  { category: 'Literature', count: 980, percentage: 11.9, color: '#f59e0b' },
  { category: 'Arts & Design', count: 890, percentage: 10.8, color: '#ec4899' },
  { category: 'Others', count: 2107, percentage: 25.6, color: '#6b7280' }
];

export default function LibraryDashboardPage() {
  return (
    <div className="space-y-6">


      {/* Welcome Banner - Library Style */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 p-6 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-blue-500/20"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2 group cursor-pointer hover:opacity-80 transition-opacity duration-200">
                <h1 className="text-2xl font-bold">
                  SkyHill Residence
                </h1>
                <ChevronDown className="w-5 h-5 text-indigo-200 group-hover:text-white transition-colors duration-200" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-indigo-200">Last Updated:</span>
                <span className="text-sm text-indigo-200">Today, 10:30 AM</span>
                <RefreshCw className="w-4 h-4 text-indigo-200" />
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{mockLibraryData.totalBooks.toLocaleString()}</div>
                <div className="text-indigo-200 text-sm">Total Books</div>
              </div>
              <div className="w-px h-12 bg-indigo-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-300">{mockLibraryData.totalMembers.toLocaleString()}</div>
                <div className="text-indigo-200 text-sm">Members</div>
              </div>
              <div className="w-px h-12 bg-indigo-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-300">{mockLibraryData.activeLoans}</div>
                <div className="text-indigo-200 text-sm">Active Loans</div>
              </div>
              <div className="w-px h-12 bg-indigo-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-300">{mockLibraryData.overdueBooks}</div>
                <div className="text-indigo-200 text-sm">Overdue</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4 opacity-20">
          <BookOpen className="w-32 h-32 transform rotate-12" />
        </div>
      </div>

      {/* Library Overview */}
      <Card className="bg-gradient-card shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <span>Library Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {libraryMetrics.map((metric) => {
              const isPositiveChange = metric.change.includes('+') || metric.changeType === 'increase';
              const isNeutralChange = metric.changeType === 'neutral';
              const isDecreaseGood = metric.changeType === 'decrease' && metric.change.includes('improvement');
              const changeColor = isNeutralChange ? 'text-gray-600' :
                isDecreaseGood ? 'text-green-600' :
                  (isPositiveChange ? 'text-green-600' : 'text-red-600');
              const arrowColor = isNeutralChange ? 'text-gray-500' :
                isDecreaseGood ? 'text-green-500' :
                  (isPositiveChange ? 'text-green-500' : 'text-red-500');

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
                          {isPositiveChange || isDecreaseGood ? (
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Collection Breakdown */}
        <Card className="border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Collection Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {collectionBreakdown.map((category) => (
                <div key={category.category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{category.category}</span>
                    <span className="text-sm text-gray-600">{category.count} ({category.percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${category.percentage}%`,
                        backgroundColor: category.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Books */}
        <Card className="border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Most Popular Books
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPopularBooks.map((book, index) => (
                <div key={book.title} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-500 w-6">#{index + 1}</span>
                    <div className={`p-2 rounded-lg ${book.type === 'eBook' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                      {book.type === 'eBook' ? <Tablet className="w-4 h-4" /> : <Book className="w-4 h-4" />}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{book.title}</p>
                    <p className="text-sm text-gray-600">{book.author}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-gray-900">{book.rating}</span>
                    </div>
                    <p className="text-xs text-gray-500">{book.loans} loans</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Overdue Books */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRecentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
                  <div className={`p-2 rounded-lg bg-gray-100 ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 text-gray-600">
              View All Activities
            </Button>
          </CardContent>
        </Card>

        {/* Overdue Books */}
        <Card className="bg-gradient-card gradient-border-purple-pink shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
              <Timer className="w-5 h-5" />
              Overdue Books
              <Badge variant="destructive" className="ml-2">{mockOverdueBooks.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockOverdueBooks.map((book) => (
                <div key={book.id} className="p-3 rounded-lg bg-white/50 border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-gray-900">{book.title}</p>
                      <p className="text-sm text-gray-600">{book.member}</p>
                    </div>
                    <span className="text-xs text-red-600 font-medium">Overdue {book.dueDate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Fine: ${book.fine.toFixed(2)}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-7 text-xs">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Remind
                      </Button>
                      <Button size="sm" className="h-7 text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Mark Returned
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions Bar */}
      <Card className="border border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50">
        <CardContent className="p-6 border border-purple-500 rounded-[14px]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Quick Actions</h3>
              <p className="text-sm text-gray-600">Frequently used library functions</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="text-gray-600">
                <BookmarkPlus className="w-4 h-4 mr-2" />
                Add Book
              </Button>
              <Button variant="outline" size="sm" className="text-gray-600">
                <Users className="w-4 h-4 mr-2" />
                New Member
              </Button>
              <Button variant="outline" size="sm" className="text-gray-600">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                <HandHeart className="w-4 h-4 mr-2" />
                Process Loan
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}