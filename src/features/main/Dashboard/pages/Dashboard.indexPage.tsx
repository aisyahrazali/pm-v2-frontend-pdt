import {
    AlertTriangle,
    Building2,
    CalendarDays,
    ChevronDown,
    ChevronRight,
    ClipboardList,
    HardHat,
    LocationEditIcon,
    MessageSquare,
    RefreshCw,
    Sparkles,
    Target,
    Trophy,
    Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { Badge } from "../../../../components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card";
import { Progress } from "../../../../components/ui/progress";
import { ScrollArea } from "../../../../components/ui/scroll-area";
import { accountMetrics, buildingData, communityData, coreModulesData, developerData, emergencyData, eventData, facilityData, managementData, pendingTasks } from "../data/DashboardPageData";

export default function DashboardIndexPage() {
    const { t } = useTranslation();

    const getSeverityBorderColor = (severity: string) => {
        switch (severity) {
            case "high":
                return "border-l-red-500";
            case "medium":
                return "border-l-yellow-500";
            case "low":
                return "border-l-green-500";
            default:
                return "border-l-gray-500";
        }
    };

    // Sort tasks by severity (high -> medium -> low)
    const sortedTasks = [...pendingTasks].sort((a, b) => {
        const severityOrder = { high: 0, medium: 1, low: 2 };
        return (
            severityOrder[a.severity as keyof typeof severityOrder] -
            severityOrder[b.severity as keyof typeof severityOrder]
        );
    });

    return (
        <div className="space-y-6">
             {/* Enhanced Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-custom p-6 text-white">
        <div className="absolute inset-0 bg-black/15"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-white/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2 group cursor-pointer hover:opacity-80 transition-opacity duration-200">
                <h1 className="text-2xl font-bold">
                  SkyHill Residence
                </h1>
                <ChevronDown className="w-5 h-5 text-white/70 group-hover:text-white transition-colors duration-200" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-white/80">
                  Last Updated:
                </span>
                <span className="text-sm text-white/80">
                  Today, 8:08 AM
                </span>
                <RefreshCw className="w-4 h-4 text-white/80" />
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-black">
                  {accountMetrics.totalUnits.toLocaleString()}
                </div>
                <div className="text-white/70 text-sm">
                  Total Units
                </div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-black text-green-300">
                  {accountMetrics.occupancyRate}%
                </div>
                <div className="text-white/70 text-sm">
                  Occupancy Rate
                </div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-black text-yellow-300">
                  {accountMetrics.activationRate}%
                </div>
                <div className="text-white/70 text-sm">
                  Activation Rate
                </div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-black text-red-300">
                  {accountMetrics.defaulterCount}
                </div>
                <div className="text-white/70 text-sm">
                  Defaulters
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4 opacity-20">
          <Sparkles className="w-32 h-32 transform rotate-12" />
        </div>
      </div>

            {/* System Overview */}
            <Card className="bg-gradient-card">
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        <span>{t("dashboard.systemOverview.title")}</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                        {Object.entries(coreModulesData).map(
                            ([key, module]) => (
                                <div
                                    key={key}
                                    className={`p-4 rounded-xl ${module.bgColor} border border-transparent relative overflow-hidden`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="p-2 bg-white rounded-lg shadow-sm dark:bg-gray-800">
                                            <module.icon
                                                className="w-4 h-4"
                                                style={{ color: module.color }}
                                            />
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-bold text-gray-900 dark:text-white">
                                                {key === "building" &&
                                                    "completionRate" in module &&
                                                    (module as { completionRate: number }).completionRate + "%"}

                                                {key === "developer" &&
                                                    "pendingKeys" in module &&
                                                    (module as { pendingKeys: number }).pendingKeys}
                                                {key === "management" &&
                                                    "pendingApprovals" in module &&
                                                    (module as { pendingApprovals: number }).pendingApprovals}
                                                {key === "facility" &&
                                                    "utilizationRate" in module &&
                                                    (module as { utilizationRate: number }).utilizationRate + "%"}
                                                {key === "event" &&
                                                    "upcomingEvents" in module &&
                                                    (module as { upcomingEvents: number }).upcomingEvents}
                                                {key === "emergency" &&
                                                    "rollCallCompleted" in module &&
                                                    (module as { rollCallCompleted: number }).rollCallCompleted + "%"}
                                                {key === "community" &&
                                                    "activeFeedback" in module &&
                                                    (module as { activeFeedback: number }).activeFeedback}
                                                {key === "role" &&
                                                    "activeRoles" in module &&
                                                    (module as { activeRoles: number }).activeRoles}
                                                {key === "reports" &&
                                                    "monthlyGenerated" in module &&
                                                    (module as { monthlyGenerated: number }).monthlyGenerated}
                                                {key === "settings" &&
                                                    "completedConfigs" in module &&
                                                    "moduleConfigs" in module &&
                                                    (module as { completedConfigs: number; moduleConfigs: number }).completedConfigs +
                                                    "/" +
                                                    (module as { completedConfigs: number; moduleConfigs: number }).moduleConfigs}
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 capitalize dark:text-white">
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
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Building - Redesigned with muted colors */}
                <Card className="bg-white border border-gray-200 dark:bg-gray-800">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Building2
                                className="w-5 h-5"
                                style={{ color: "var(--icon-gradient-2)" }}
                            />
                            <span>Building Management</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="p-3 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {buildingData.totalBlocks}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Total Blocks
                                </div>
                            </div>
                            <div className="p-3 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {buildingData.totalUnits}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Total Units
                                </div>
                            </div>
                            <div className="p-3 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {buildingData.totalUsers}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Total Users
                                </div>
                            </div>
                            <div className="p-3 text-center border border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-950/30 dark:border-blue-700">
                                <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                                    {buildingData.totalActivated}
                                </div>
                                <div className="text-sm text-blue-600 dark:text-blue-400">
                                    Activated
                                </div>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={180}>
                            <AreaChart data={buildingData.activationTrend}>
                                <defs>
                                    <linearGradient
                                        id="buildingActivationsGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#60a5fa"
                                            stopOpacity={0.6}
                                        />
                                        <stop
                                            offset="50%"
                                            stopColor="#93c5fd"
                                            stopOpacity={0.3}
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#dbeafe"
                                            stopOpacity={0.1}
                                        />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    className="opacity-30"
                                />
                                <XAxis dataKey="month" className="text-xs" />
                                <YAxis className="text-xs" />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="activations"
                                    stroke="#60a5fa"
                                    strokeWidth={2}
                                    fill="url(#buildingActivationsGradient)"
                                    name="Activations"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Pending Tasks - Redesigned with muted colors */}
                <Card className="transition-shadow duration-300 shadow-lg bg-gradient-card gradient-border-purple-pink hover:shadow-xl">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center space-x-2">
                                <ClipboardList className="w-5 h-5 text-amber-600" />
                                <span>Pending Tasks30</span>
                            </CardTitle>
                            <div className="flex items-center space-x-2">
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    Total: {sortedTasks.length}
                                </span>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[320px] w-full">
                            <div className="space-y-2">
                                {sortedTasks.map((task) => (
                                    <div
                                        key={task.id}
                                        className={`flex items-center justify-between p-3 rounded-lg bg-gray-50/50 dark:bg-gray-700/30 border border-l-4 ${getSeverityBorderColor(task.severity)}`}
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Badge
                                                    variant="outline"
                                                    className="text-xs text-gray-700 border-gray-300 dark:border-gray-600 dark:text-gray-300"
                                                >
                                                    {task.module}
                                                </Badge>
                                            </div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                {task.subject}
                                            </p>
                                        </div>
                                        <ChevronRight className="w-4 h-4 ml-2 text-gray-400" />
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>

                {/* Community - Redesigned with muted colors */}
                <Card className="bg-white border border-gray-200 dark:bg-gray-800">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <MessageSquare
                                className="w-5 h-5"
                                style={{ color: "var(--icon-gradient-8)" }}
                            />
                            <span>Community Activity</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="p-4 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                <div className="mb-1 text-3xl font-bold text-gray-900 dark:text-white">
                                    {communityData.activeFeedback}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Active Feedback
                                </div>
                            </div>
                            <div className="p-4 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                <div className="mb-1 text-3xl font-bold text-gray-900 dark:text-white">
                                    {communityData.feedbackClosed}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Feedback Closed
                                </div>
                            </div>
                            <div className="p-4 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                <div className="mb-1 text-3xl font-bold text-gray-900 dark:text-white">
                                    {communityData.activeDiscussion}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Active Discussion
                                </div>
                            </div>
                            <div className="p-4 text-center border rounded-lg bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-700">
                                <div className="mb-1 text-3xl font-bold text-amber-700 dark:text-amber-300">
                                    {communityData.pendingReplies}
                                </div>
                                <div className="text-sm text-amber-600 dark:text-amber-400">
                                    Pending Replies
                                </div>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={180}>
                            <AreaChart data={communityData.feedbackTrend}>
                                <defs>
                                    <linearGradient
                                        id="communityReceivedGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#94a3b8"
                                            stopOpacity={0.6}
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#94a3b8"
                                            stopOpacity={0.1}
                                        />
                                    </linearGradient>
                                    <linearGradient
                                        id="communityClosedGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#10b981"
                                            stopOpacity={0.6}
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#10b981"
                                            stopOpacity={0.1}
                                        />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    className="opacity-30"
                                />
                                <XAxis dataKey="month" className="text-xs" />
                                <YAxis className="text-xs" />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="received"
                                    stackId="1"
                                    stroke="#94a3b8"
                                    strokeWidth={2}
                                    fill="url(#communityReceivedGradient)"
                                    name="Feedback Received"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="closed"
                                    stackId="2"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    fill="url(#communityClosedGradient)"
                                    name="Feedback Closed"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* E-Info - Redesigned with muted colors */}
                <Card className="bg-white border border-gray-200 dark:bg-gray-800">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <ClipboardList
                                className="w-5 h-5"
                                style={{ color: "var(--icon-gradient-4)" }}
                            />
                            <span>E-Info Management</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[320px] w-full">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 border rounded-lg bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-700">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Pending Forms
                                    </span>
                                    <span className="text-xl font-bold text-amber-700 dark:text-amber-300">
                                        {managementData.pendingForms}
                                    </span>
                                </div>
                                <div>
                                    <h4 className="mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                        Recent Notices
                                    </h4>
                                    <div className="space-y-2">
                                        {managementData.recentNotices.map(
                                            (notice) => (
                                                <div
                                                    key={notice.id}
                                                    className="p-3 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600"
                                                >
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                            {notice.title}
                                                        </p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                                            {notice.date}
                                                        </p>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                        Polling Results
                                    </h4>
                                    <div className="space-y-2">
                                        {managementData.pollingResults.map(
                                            (poll, index) => (
                                                <div key={index} className="space-y-1">
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-gray-700 dark:text-gray-300">
                                                            {poll.topic}
                                                        </span>
                                                        <span className="font-medium text-gray-900 dark:text-white">
                                                            {poll.percentage}%
                                                        </span>
                                                    </div>
                                                    <Progress
                                                        value={poll.percentage}
                                                        className="h-3"
                                                    />
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>

                {/* Facility - Redesigned with muted colors */}
                <Card className="bg-white border border-gray-200 dark:bg-gray-800">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Trophy
                                className="w-5 h-5"
                                style={{ color: "var(--icon-gradient-5)" }}
                            />
                            <span>Facility Management</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Utilization Rate
                                    </span>
                                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                                        {facilityData.utilizationRate}%
                                    </span>
                                </div>
                                <Progress
                                    value={facilityData.utilizationRate}
                                    className="h-3"
                                />
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        Active Bookings
                                    </span>
                                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                                        {facilityData.activeBookings.length}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        Monthly Bookings
                                    </span>
                                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                                        {facilityData.monthlyBookings}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <h4 className="mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Today's Bookings
                                </h4>
                                <div className="space-y-2">
                                    {facilityData.activeBookings.map(
                                        (booking, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between p-2 border border-gray-200 rounded bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600"
                                            >
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                        {booking.facility}
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                                        {booking.time}
                                                    </p>
                                                </div>
                                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                                    {booking.date}
                                                </span>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Event - Using original layout with LibraryNew background/border only */}
                <Card className="bg-gradient-card">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <CalendarDays
                                className="w-5 h-5"
                                style={{ color: "var(--icon-gradient-6)" }}
                            />
                            <span>Event</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[320px] w-full">
                            <div className="space-y-4">
                                <div>
                                    <h4 className="mb-2 text-sm font-medium">
                                        Upcoming Events
                                    </h4>
                                    <div className="space-y-3">
                                        {eventData.upcomingEvents.map((event) => (
                                            <div
                                                key={event.id}
                                                className="p-4 border-2 border-purple-200 rounded-lg bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50"
                                            >
                                                <div className="flex items-start justify-between mb-3">
                                                    <h5 className="font-semibold text-[rgba(0,0,0,1)]">
                                                        {event.title}
                                                    </h5>
                                                    <Badge className="text-white bg-green-600">
                                                        Confirmed
                                                    </Badge>
                                                </div>
                                                <div className="space-y-2 text-sm text-purple-700">
                                                    <div className="flex items-center gap-2">
                                                        <CalendarDays className="w-4 h-4" />
                                                        <span>
                                                            {event.date} at {event.time}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <LocationEditIcon className="w-4 h-4" />
                                                        <span>{event.location}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Users className="w-4 h-4" />
                                                        <span>
                                                            {event.attendees}/{event.capacity}{" "}
                                                            attendees
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="mb-2 text-sm font-medium">
                                        Past Events
                                    </h4>
                                    <div className="space-y-1">
                                        {eventData.pastEvents.map((event) => (
                                            <div
                                                key={event.id}
                                                className="flex items-center justify-between p-3 text-sm bg-gray-100 rounded dark:bg-gray-700/50"
                                            >
                                                <span className="font-medium">
                                                    {event.title}
                                                </span>
                                                <span className="text-xs text-gray-600 dark:text-gray-400">
                                                    {event.date}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>

                {/* Developer Portal - Redesigned with muted colors */}
                <Card className="bg-white border border-gray-200 dark:bg-gray-800">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <HardHat
                                className="w-5 h-5"
                                style={{ color: "var(--icon-gradient-3)" }}
                            />
                            <span>Developer Portal</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {developerData.ongoingDefects}
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Active Defects
                                    </div>
                                </div>
                                <div className="p-3 text-center border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
                                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {developerData.ticketsClosed}
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Tickets Closed
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 border rounded-lg bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-700">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        Pending Handover
                                    </span>
                                    <span className="text-lg font-bold text-amber-700 dark:text-amber-300">
                                        {developerData.pendingHandover}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between p-3 border border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-950/30 dark:border-blue-700">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        Upcoming Appointments
                                    </span>
                                    <span className="text-lg font-bold text-blue-700 dark:text-blue-300">
                                        {developerData.upcomingAppointments}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Emergency */}
                <Card className="bg-gradient-card">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <AlertTriangle
                                className="w-5 h-5"
                                style={{ color: "var(--icon-gradient-7)" }}
                            />
                            <span>Emergency</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">
                                    Last Records
                                </span>
                                <Badge
                                    className={`${emergencyData.lastRollCall.status === "Completed" ? "bg-green-600" : "bg-red-600"} text-white`}
                                >
                                    {emergencyData.lastRollCall.status}
                                </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Date & Time
                                    </div>
                                    <div className="font-medium">
                                        {emergencyData.lastRollCall.date} at{" "}
                                        {emergencyData.lastRollCall.time}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Type
                                    </div>
                                    <div className="font-medium">
                                        {emergencyData.lastRollCall.type}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Participated
                                    </div>
                                    <div className="font-medium text-green-600">
                                        {emergencyData.lastRollCall.participated}/
                                        {emergencyData.lastRollCall.totalResidents}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Response Time
                                    </div>
                                    <div className="font-medium text-blue-600">
                                        {emergencyData.lastRollCall.responseTime}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="mb-1 text-sm text-gray-600 dark:text-gray-400">
                                    Remark
                                </div>
                                <div className="p-3 text-sm bg-gray-100 rounded-lg dark:bg-gray-700/50">
                                    {emergencyData.lastRollCall.wardenReports}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}