import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '../../../../components/ui/card';
import {
    ArrowUpRight,
    ArrowDownRight,
    BarChart3,
    Target,
} from 'lucide-react';
import { Header } from '../../../../components/custom/header/Header';
import { coreModulesData, dashboardStats, recentActivity } from '../data/dashboardStats';
import BuildingCard from '../components/BuildingCard';
import PendingTaskCard from '../components/PendingTaskCard';

export default function DashboardPage() {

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
    return (
        <div>
            <div className="space-y-6">
                <Header billingOverview={billingOverview} />

                {/* System Overview */}
                <Card className="bg-gradient-card">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Target className="w-5 h-5 text-blue-600" />
                            <span>System Overview</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                            {Object.entries(coreModulesData).map(
                                ([key, module]) => (
                                    <div
                                        key={key}
                                        className={`p-4 rounded-xl ${module.bgColor} border border-transparent relative overflow-hidden`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                                                <module.icon
                                                    className="w-4 h-4"
                                                    style={{ color: module.color }}
                                                />
                                            </div>
                                            <div className="text-right">
                                                {/* <div className="text-lg font-bold text-gray-900 dark:text-white">
                                                    {key === "building" &&
                                                        module.completionRate + "%"}
                                                    {key === "developer" &&
                                                        module.pendingKeys}
                                                    {key === "management" &&
                                                        module.pendingApprovals}
                                                    {key === "facility" &&
                                                        module.utilizationRate + "%"}
                                                    {key === "event" &&
                                                        module.upcomingEvents}
                                                    {key === "emergency" &&
                                                        module.rollCallCompleted + "%"}
                                                    {key === "community" &&
                                                        module.activeFeedback}
                                                    {key === "role" && module.activeRoles}
                                                    {key === "reports" &&
                                                        module.monthlyGenerated}
                                                    {key === "settings" &&
                                                        module.completedConfigs +
                                                        "/" +
                                                        module.moduleConfigs}
                                                </div> */}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                                                {key}
                                            </p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400">
                                                {key === "building" &&
                                                    "Profile Completion"}
                                                {key === "developer" && "Pending Keys"}
                                                {key === "management" &&
                                                    "Pending Approvals"}
                                                {key === "facility" && "Utilization Rate"}
                                                {key === "event" && "Upcoming Events"}
                                                {key === "emergency" &&
                                                    "Roll Call Status"}
                                                {key === "community" && "Active Feedback"}
                                                {key === "role" && "Active Roles"}
                                                {key === "reports" && "Monthly Reports"}
                                                {key === "settings" && "Configuration"}
                                            </p>
                                        </div>
                                        <div className="absolute bottom-0 right-0 w-12 h-12 opacity-10">
                                            <module.icon className="w-full h-full transform translate-x-2 translate-y-2" />
                                        </div>
                                    </div>
                                ),
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Main Dashboard Sections - 2 Columns Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <BuildingCard />
                    <PendingTaskCard />
                </div>







                {/* Page Title */}
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Dashboard Overview</h1>
                    <p className="text-sm text-gray-500">Welcome back, here's what's happening today.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {dashboardStats.map((stat) => (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <div className={`flex items-center text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {stat.trend === 'up' ? (
                                        <ArrowUpRight className="h-4 w-4 mr-1" />
                                    ) : (
                                        <ArrowDownRight className="h-4 w-4 mr-1" />
                                    )}
                                    {stat.change}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Chart Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Facility Usage</CardTitle>
                            <CardDescription>Usage statistics for the past week</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                                <BarChart3 className="h-16 w-16" />
                                <span className="ml-2">Chart visualization goes here</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                            <CardDescription>Latest updates from the community</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentActivity.map((activity) => (
                                    <div
                                        key={activity.id}
                                        className="flex flex-col space-y-1 border-b border-gray-100 pb-3 last:border-0"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium text-sm">{activity.type}</span>
                                            <span className="text-xs text-muted-foreground">
                                                {activity.time}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {activity.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

        </div>
    );
}
