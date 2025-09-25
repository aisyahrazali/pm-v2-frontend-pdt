import { Button } from '../../../../components/ui/button';
import { Card, CardContent } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import {
  TrendingUp,
  BarChart3,
  Target,
  Zap,
  CheckCircle,
  Crown,
  DollarSign,
  Home,
  Wrench,
  UserCheck,
  TrendingDown,
  Eye,
  Brain,
  Rocket,
  ArrowRight,
  Sparkles,
  Users
} from 'lucide-react';

export default function AnalyticsMarketingPage() {
  const revenueData = [
    { month: 'Jan', revenue: 185000 },
    { month: 'Feb', revenue: 210000 },
    { month: 'Mar', revenue: 195000 },
    { month: 'Apr', revenue: 245000 },
    { month: 'May', revenue: 220000 },
    { month: 'Jun', revenue: 265000 },
    { month: 'Jul', revenue: 250000 }
  ];

  const occupancyData = [
    { month: 'Jan', rate: 89.5 },
    { month: 'Feb', rate: 91.2 },
    { month: 'Mar', rate: 88.8 },
    { month: 'Apr', rate: 92.1 },
    { month: 'May', rate: 93.4 },
    { month: 'Jun', rate: 94.2 },
    { month: 'Jul', rate: 95.1 }
  ];

  const visitorAccessData = [
    { hour: '6AM', weekday: 5, weekend: 2 },
    { hour: '8AM', weekday: 15, weekend: 8 },
    { hour: '10AM', weekday: 25, weekend: 18 },
    { hour: '12PM', weekday: 35, weekend: 32 },
    { hour: '2PM', weekday: 30, weekend: 28 },
    { hour: '4PM', weekday: 28, weekend: 25 },
    { hour: '6PM', weekday: 40, weekend: 35 },
    { hour: '8PM', weekday: 22, weekend: 30 },
    { hour: '10PM', weekday: 12, weekend: 18 }
  ];

  const sampleMetrics = [
    {
      icon: DollarSign,
      title: "Revenue",
      value: "RM 245,670",
      change: "+12.5%",
      trend: "up",
      color: "bg-gradient-to-br from-green-400 to-green-600"
    },
    {
      icon: Home,
      title: "Occupancy",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
      color: "bg-gradient-to-br from-blue-400 to-blue-600"
    },
    {
      icon: Wrench,
      title: "Maintenance",
      value: "RM 18,450",
      change: "-8.3%",
      trend: "down",
      color: "bg-gradient-to-br from-orange-400 to-orange-600"
    },
    {
      icon: UserCheck,
      title: "Satisfaction",
      value: "4.7/5.0",
      change: "+0.3",
      trend: "up",
      color: "bg-gradient-to-br from-purple-400 to-purple-600"
    }
  ];

  const features = [
    {
      icon: Eye,
      title: "Real-time Dashboard",
      description: "Live insights and instant notifications"
    },
    {
      icon: Brain,
      title: "AI Predictions",
      description: "Smart forecasting and trend analysis"
    },
    {
      icon: Target,
      title: "Performance Tracking",
      description: "Monitor KPIs and achievement metrics"
    },
    {
      icon: BarChart3,
      title: "Custom Reports",
      description: "Generate detailed analytical reports"
    },
    {
      icon: Zap,
      title: "Automated Alerts",
      description: "Smart notifications for critical events"
    },
    {
      icon: Sparkles,
      title: "Data Integration",
      description: "Connect all your systems seamlessly"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section with Animated Background */}
      <div className="relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-gradient-to-r from-yellow-400 to-red-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
          <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-500"></div>
        </div>

        {/* Gradient Overlay for Smooth Transition */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center">
          <Badge variant="secondary" className="mb-6 bg-white/80 backdrop-blur-sm text-purple-700 border-white/20 px-4 py-2 shadow-lg">
            <Sparkles className="w-4 h-4 mr-2" />
            Premium Analytics Suite
          </Badge>

          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
            Transform Your Property Data Into Actionable Insights
          </h1>

          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Unlock the power of advanced analytics with real-time dashboards, AI predictions, and comprehensive reporting for smarter property management.
          </p>

          <div className="flex justify-center gap-4 mb-8">
            <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg">
              <Rocket className="w-5 h-5 mr-2" />
              Get Access Now
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 bg-white/80 backdrop-blur-sm border-white/30 hover:bg-white/90">
              Request Demo
            </Button>
          </div>

          <div className="flex justify-center items-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Quick setup
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Real-time data
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Expert support
            </div>
          </div>
        </div>

        {/* Bottom Fade to ensure smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      {/* Sample Dashboard - Now with seamless transition */}
      <div className="bg-white pt-4">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Your Property Dashboard Preview
            </h2>
            <p className="text-slate-600">Real-time metrics that matter to your business</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {sampleMetrics.map((metric, index) => (
              <Card key={index} className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className={`absolute inset-0 ${metric.color} opacity-90`}></div>
                <CardContent className="relative z-10 p-6 text-white">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <metric.icon className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold">{metric.value}</div>
                      <div className="flex items-center justify-end text-sm opacity-90">
                        {metric.trend === 'up' ? (
                          <TrendingUp className="w-4 h-4 mr-1" />
                        ) : (
                          <TrendingDown className="w-4 h-4 mr-1" />
                        )}
                        {metric.change}
                      </div>
                    </div>
                  </div>
                  <div className="font-medium">{metric.title}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mock Charts */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">Revenue Trends</h4>
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: '#64748b' }}
                    />
                    <YAxis hide />
                    <Bar
                      dataKey="revenue"
                      fill="url(#revenueGradient)"
                      radius={[2, 2, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">Occupancy Rate</h4>
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={occupancyData}>
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: '#64748b' }}
                    />
                    <YAxis hide />
                    <Area
                      type="monotone"
                      dataKey="rate"
                      stroke="#10b981"
                      strokeWidth={2}
                      fill="url(#occupancyAreaGradient)"
                    />
                    <defs>
                      <linearGradient id="occupancyAreaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#10b981" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">Visitor Access</h4>
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={visitorAccessData}>
                    <XAxis
                      dataKey="hour"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: '#64748b' }}
                    />
                    <YAxis hide />
                    <Line
                      type="monotone"
                      dataKey="weekday"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 3, fill: '#8b5cf6' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="weekend"
                      stroke="#ec4899"
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 3, fill: '#ec4899' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Powerful Analytics Features
            </h2>
            <p className="text-xl text-slate-600">Everything you need to make data-driven decisions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center rounded-t-[0px] rounded-b-[10px]">
          <div className="inline-flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2 mb-6">
            <Crown className="w-4 h-4 text-yellow-300" />
            <span className="text-white font-medium">Premium Analytics Suite</span>
          </div>

          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Unlock Your Data's Potential?
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join property managers who've transformed their operations with advanced analytics and AI-powered insights.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8 max-w-4xl mx-auto bg-[rgba(255,255,255,0.1)] p-[20px] rounded-[10px]">
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Real-time dashboard with 25+ metrics
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              AI-powered predictive insights
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Custom report builder
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Priority support & training
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Advanced data visualization tools
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Automated alerts & notifications
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Multi-property portfolio tracking
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Historical trend analysis
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              API integration capabilities
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              Export & scheduling options
            </div>
          </div>

          <Button size="lg" className="h-14 px-12 bg-white text-blue-600 hover:bg-gray-100 font-semibold">
            <Zap className="w-5 h-5 mr-2" />
            Request Analytics Access
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}