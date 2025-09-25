import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Progress } from '../../../../components/ui/progress';
import { ScrollArea } from '../../../../components/ui/scroll-area';
import {
  DollarSign,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calculator,
  Receipt,
  Building,
  Zap,
  Target,
  Activity,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  RefreshCw
} from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, PieChart as RechartsPieChart, Pie, Cell, AreaChart, Area } from 'recharts';

// E-Billing Overview Data
const billingOverview = {
  monthlyRevenue: 284500,
  collectionRate: 94.2,
  outstandingAmount: 45800,
  averageMonthlyBill: 328.75,
  totalInvoices: 1247,
  paidInvoices: 1174,
  overdueInvoices: 23,
  pendingInvoices: 50
};

// Invoice Status Data
const invoiceStatusData = [
  { name: 'Paid', value: 1174, color: '#10b981' },
  { name: 'Pending', value: 50, color: '#f59e0b' },
  { name: 'Overdue', value: 23, color: '#ef4444' }
];

// Monthly Revenue Trend
const revenueData = [
  { month: 'Jan', revenue: 268400, collection: 92.5 },
  { month: 'Feb', revenue: 272800, collection: 93.2 },
  { month: 'Mar', revenue: 279200, collection: 91.8 },
  { month: 'Apr', revenue: 283600, collection: 94.1 },
  { month: 'May', revenue: 281200, collection: 93.7 },
  { month: 'Jun', revenue: 284500, collection: 94.2 }
];

// Unit Categories Data
const unitCategoriesData = [
  { category: 'Studio', units: 156, avgBill: 285.50 },
  { category: '1 Bedroom', units: 324, avgBill: 315.75 },
  { category: '2 Bedroom', units: 428, avgBill: 350.25 },
  { category: '3 Bedroom', units: 265, avgBill: 395.80 },
  { category: 'Penthouse', units: 74, avgBill: 580.90 }
];

// Utility Breakdown Data
const utilityBreakdown = [
  { type: 'Maintenance Fee', amount: 175600, percentage: 62 },
  { type: 'Sinking Fund', amount: 42675, percentage: 15 },
  { type: 'Water', amount: 31235, percentage: 11 },
  { type: 'Electricity', amount: 22815, percentage: 8 },
  { type: 'Others', amount: 12175, percentage: 4 }
];

// Recent Transactions
const recentTransactions = [
  { id: 'INV-2024-1247', unit: 'A-15-08', amount: 325.50, status: 'paid', date: '2024-06-15' },
  { id: 'INV-2024-1246', unit: 'B-12-05', amount: 398.75, status: 'paid', date: '2024-06-15' },
  { id: 'INV-2024-1245', unit: 'C-08-12', amount: 285.25, status: 'pending', date: '2024-06-14' },
  { id: 'INV-2024-1244', unit: 'D-20-03', amount: 445.80, status: 'overdue', date: '2024-06-10' },
  { id: 'INV-2024-1243', unit: 'A-05-15', amount: 312.40, status: 'paid', date: '2024-06-14' }
];

// Overdue Analysis
const overdueAnalysis = [
  { range: '1-30 days', count: 12, amount: 18450 },
  { range: '31-60 days', count: 7, amount: 15230 },
  { range: '61-90 days', count: 3, amount: 8420 },
  { range: '90+ days', count: 1, amount: 3700 }
];



export default function EBillingDashboardPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400';
      case 'overdue':
        return 'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-950/30 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'overdue':
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  // Function to get overdue item styling based on index - older items get stronger red styling
  const getOverdueItemStyling = (index: number) => {
    const styles = [
      'bg-red-50/30 dark:bg-red-950/15 border border-red-150 dark:border-red-400', // 1-30 days - least urgent 
      'bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-500', // 31-60 days
      'bg-red-50/70 dark:bg-red-950/25 border-2 border-red-250 dark:border-red-600', // 61-90 days
      'bg-red-50 dark:bg-red-950/30 border-2 border-red-300 dark:border-red-700'  // 90+ days - most urgent
    ];
    return styles[index] || styles[3];
  };

  const getOverdueTextColor = (index: number) => {
    const colors = [
      'text-red-400', // 1-30 days - lightest red
      'text-red-500', // 31-60 days
      'text-red-600', // 61-90 days
      'text-red-700'  // 90+ days - darkest red
    ];
    return colors[index] || colors[3];
  };

  // Billing overview metrics for the cards
  const billingMetrics = [
    {
      key: 'revenue',
      title: 'Monthly Revenue',
      value: `RM ${billingOverview.monthlyRevenue.toLocaleString()}`,
      change: '+8.2% from last month',
      changeType: 'increase',
      icon: DollarSign,
      color: 'var(--icon-gradient-12)',
      bgColor: 'bg-green-50 dark:bg-green-950/30'
    },
    {
      key: 'collection',
      title: 'Collection Rate',
      value: `${billingOverview.collectionRate}%`,
      change: '+1.8% this month',
      changeType: 'increase',
      icon: Target,
      color: 'var(--icon-gradient-13)',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30'
    },
    {
      key: 'outstanding',
      title: 'Outstanding Amount',
      value: `RM ${billingOverview.outstandingAmount.toLocaleString()}`,
      change: '-12.5% this month',
      changeType: 'decrease',
      icon: AlertTriangle,
      color: 'var(--icon-gradient-14)',
      bgColor: 'bg-orange-50 dark:bg-orange-950/30'
    },
    {
      key: 'average',
      title: 'Average Bill',
      value: `RM ${billingOverview.averageMonthlyBill.toFixed(2)}`,
      change: '+3.4% vs last year',
      changeType: 'increase',
      icon: Calculator,
      color: 'var(--icon-gradient-16)',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-500 via-pink-600 to-purple-700 p-6 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-purple-500/20"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2 group cursor-pointer hover:opacity-80 transition-opacity duration-200">
                <h1 className="text-2xl font-bold">
                  SkyHill Residence
                </h1>
                <ChevronDown className="w-5 h-5 text-rose-200 group-hover:text-white transition-colors duration-200" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-rose-200">Last Updated:</span>
                <span className="text-sm text-rose-200">Today, 8:08 AM</span>
                <RefreshCw className="w-4 h-4 text-rose-200" />
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{billingOverview.totalInvoices.toLocaleString()}</div>
                <div className="text-rose-200 text-sm">Total Invoices</div>
              </div>
              <div className="w-px h-12 bg-rose-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-300">{billingOverview.paidInvoices.toLocaleString()}</div>
                <div className="text-rose-200 text-sm">Paid</div>
              </div>
              <div className="w-px h-12 bg-rose-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">{billingOverview.pendingInvoices}</div>
                <div className="text-rose-200 text-sm">Pending</div>
              </div>
              <div className="w-px h-12 bg-rose-300/30"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-300">{billingOverview.overdueInvoices}</div>
                <div className="text-rose-200 text-sm">Overdue</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4 opacity-20">
          <Receipt className="w-32 h-32 transform rotate-12" />
        </div>
      </div>

      {/* Billing Overview - Matching System Overview Design */}
      <Card className="bg-gradient-card shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-rose-600" />
            <span>Billing Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {billingMetrics.map((metric) => {
              const isNegativeChange = metric.change.startsWith('-');
              const changeColor = isNegativeChange ? 'text-red-600' : 'text-green-600';
              const arrowColor = isNegativeChange ? 'text-red-500' : 'text-green-500';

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
                      {metric.changeType === 'increase' ? (
                        <ArrowUp className={`w-3 h-3 ${arrowColor} mr-1`} />
                      ) : (
                        <ArrowDown className={`w-3 h-3 ${arrowColor} mr-1`} />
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

      {/* Main Dashboard Sections - 2 Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <span>Revenue Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="50%" stopColor="#34d399" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="collectionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="50%" stopColor="#60a5fa" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis yAxisId="revenue" className="text-xs" />
                <YAxis yAxisId="collection" orientation="right" className="text-xs" />
                <Tooltip
                  formatter={(value, name) => [
                    name === 'revenue' ? `RM ${value.toLocaleString()}` : `${value}%`,
                    name === 'revenue' ? 'Revenue' : 'Collection Rate'
                  ]}
                />
                <Area
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                  name="revenue"
                />
                <Line
                  yAxisId="collection"
                  type="monotone"
                  dataKey="collection"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="collection"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Invoice Status Distribution */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChart className="w-5 h-5 text-blue-600" />
              <span>Invoice Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{invoiceStatusData[0].value}</div>
                <div className="text-sm text-green-600">Paid</div>
              </div>
              <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{invoiceStatusData[1].value}</div>
                <div className="text-sm text-yellow-600">Pending</div>
              </div>
              <div className="text-center p-3 bg-red-50 dark:bg-red-950/30 rounded-lg border-2 border-red-300 dark:border-red-700">
                <div className="text-2xl font-bold text-red-600">{invoiceStatusData[2].value}</div>
                <div className="text-sm text-red-600">Overdue</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <RechartsPieChart>
                <Pie
                  data={invoiceStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {invoiceStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Unit Categories */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building className="w-5 h-5 text-purple-600" />
              <span>Unit Categories</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[320px] w-full">
              <div className="space-y-3">
                {unitCategoriesData.map((category, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{category.category}</div>
                      <div className="text-sm text-gray-500">{category.units} units</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-purple-600">RM {category.avgBill.toFixed(2)}</div>
                      <div className="text-xs text-gray-500">avg/month</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-indigo-600" />
              <span>Recent Transactions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[320px] w-full">
              <div className="space-y-3">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`p-1 rounded-full ${getStatusColor(transaction.status)}`}>
                        {getStatusIcon(transaction.status)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{transaction.id}</div>
                        <div className="text-sm text-gray-500">Unit {transaction.unit}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900 dark:text-white">RM {transaction.amount.toFixed(2)}</div>
                      <div className="text-xs text-gray-500">{transaction.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Utility Breakdown */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-orange-600" />
              <span>Utility Breakdown</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {utilityBreakdown.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{item.type}</span>
                    <span className="font-bold">RM {item.amount.toLocaleString()} ({item.percentage}%)</span>
                  </div>
                  <Progress value={item.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Overdue Analysis */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-red-600" />
              <span>Overdue Analysis</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {overdueAnalysis.map((item, index) => (
                <div key={index} className={`p-3 rounded-lg ${getOverdueItemStyling(index)}`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className={`font-medium text-gray-900 dark:text-white`}>{item.range}</div>
                      <div className={`text-sm ${getOverdueTextColor(index)}`}>{item.count} invoices</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${getOverdueTextColor(index)}`}>
                        RM {item.amount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}