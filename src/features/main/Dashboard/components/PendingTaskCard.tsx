import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card'
import { ChevronRight, ClipboardList } from 'lucide-react'
import { ScrollArea } from '@radix-ui/react-scroll-area'
import { Badge } from '../../../../components/ui/badge'
import { getSeverityBorderColor, sortedTasks } from '../data/sortedTasks'

const PendingTaskCard = () => {
    return (
        <Card className="bg-gradient-card gradient-border-purple-pink shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                        <ClipboardList className="w-5 h-5 text-amber-600" />
                        <span>Pending Tasks</span>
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
                                            className="text-xs border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300"
                                        >
                                            {task.module}
                                        </Badge>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                        {task.subject}
                                    </p>
                                </div>
                                <ChevronRight className="w-4 h-4 text-gray-400 ml-2" />
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}

export default PendingTaskCard