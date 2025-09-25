import { Building2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { buildingData } from "../../../main/Dashboard/data/buildingData";

const AdminDashboardPage = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 px-8">
            {/* Building - Redesigned with muted colors */}
            <Card className="border border-gray-200 bg-white dark:bg-gray-800">
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <Building2
                            className="w-5 h-5"
                            style={{ color: "var(--icon-gradient-2)" }}
                        />
                        <span>Admin Management</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {buildingData.totalBlocks}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                Total Blocks
                            </div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {buildingData.totalUnits}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                Total Units
                            </div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {buildingData.totalUsers}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                Total Users
                            </div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-700">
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
        </div>
    )
}

export default AdminDashboardPage