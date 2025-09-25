

interface SkeletonColumnConfig {
    /** Column type for specific styling */
    type?: 'checkbox' | 'text' | 'badge' | 'action' | 'link';
    /** Custom width classes (e.g., 'w-32', 'w-40') or percentage/fraction (e.g., '20%', '1/4') */
    width?: string;
    /** Array of width variants for realistic variation */
    widthVariants?: string[];
    /** Background color for special styling */
    bgColor?: string;
    /** Custom height classes */
    height?: string;
    /** Flex grow factor for responsive layout */
    flex?: string;
    /** Minimum width for responsive design */
    minWidth?: string;
}

interface SkeletonTableProps {
    /** Number of skeleton rows to display */
    rows?: number;
    /** Configuration for each column */
    columns: SkeletonColumnConfig[];
    /** Whether to show table header skeleton */
    showHeader?: boolean;
    /** Whether to show pagination skeleton */
    showPagination?: boolean;
    /** Custom container class */
    containerClassName?: string;
    /** Custom row class */
    rowClassName?: string;
    /** Minimum row height */
    minRowHeight?: string;
}

const defaultColumnConfig: SkeletonColumnConfig = {
    type: 'text',
    width: 'w-24',
    height: 'h-4',
    bgColor: 'bg-gray-200',
    flex: 'flex-1',
    minWidth: 'min-w-0',
};

export function SkeletonTable({
    rows = 5,
    columns,
    showHeader = true,
    showPagination = true,
    containerClassName = '',
    rowClassName = '',
    minRowHeight = 'min-h-[60px]',
}: SkeletonTableProps) {
    const getColumnStyles = (column: SkeletonColumnConfig, index: number) => {
        const config = { ...defaultColumnConfig, ...column };

        // Handle width variants for realistic variation
        let width = config.width;
        if (config.widthVariants && config.widthVariants.length > 0) {
            width = config.widthVariants[index % config.widthVariants.length];
        }

        // Base classes for responsiveness
        const baseClasses = `${config.minWidth || 'min-w-0'} ${config.flex || ''}`;

        // Handle different column types
        switch (config.type) {
            case 'checkbox':
                return `w-4 h-4 bg-gray-200 border rounded animate-pulse flex-shrink-0`;
            case 'badge':
                return `h-6 rounded-full animate-pulse px-2.5 py-0.5 ${width} ${config.bgColor || 'bg-gray-200'} flex-shrink-0`;
            case 'action':
                return `w-8 h-8 bg-gray-200 rounded animate-pulse flex-shrink-0`;
            case 'link':
                return `${config.height || 'h-4'} ${config.bgColor || 'bg-blue-100'} rounded animate-pulse ${width} ${baseClasses}`;
            default:
                return `${config.height || 'h-4'} ${config.bgColor || 'bg-gray-200'} rounded animate-pulse ${width} ${baseClasses}`;
        }
    };

    const renderHeaderSkeleton = () => {
        if (!showHeader) return null;

        return (
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/80">
                <div className="flex items-center w-full gap-4">
                    {columns.map((column, index) => {
                        const config = { ...defaultColumnConfig, ...column };
                        return (
                            <div
                                key={index}
                                className="flex items-center"
                                style={{
                                    flex: config.type === 'checkbox' || config.type === 'action' ? '0 0 auto' : '1 1 0%',
                                    minWidth: config.type === 'checkbox' ? '40px' : config.type === 'action' ? '60px' : '80px'
                                }}
                            >
                                <div className={getColumnStyles(column, 0)} />
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderRowSkeleton = (rowIndex: number) => (
        <div
            key={rowIndex}
            className={`px-6 py-3 transition-colors hover:bg-gray-50/50 ${minRowHeight} flex items-center ${rowClassName}`}
        >
            <div className="flex items-center w-full gap-4">
                {columns.map((column, columnIndex) => {
                    const config = { ...defaultColumnConfig, ...column };
                    return (
                        <div
                            key={columnIndex}
                            className="flex items-center"
                            style={{
                                flex: config.type === 'checkbox' || config.type === 'action' ? '0 0 auto' : '1 1 0%',
                                minWidth: config.type === 'checkbox' ? '40px' : config.type === 'action' ? '60px' : '80px'
                            }}
                        >
                            <div className={getColumnStyles(column, rowIndex)} />
                        </div>
                    );
                })}
            </div>
        </div>
    );

    const renderPaginationSkeleton = () => {
        if (!showPagination) return null;

        return (
            <div className="px-6 py-4 bg-white border-t border-gray-200">
                {/* Info Section Skeleton */}
                <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-6">
                        <div className="flex items-center space-x-2">
                            <div className="w-12 h-4 bg-gray-200 rounded animate-pulse"></div>
                            <div className="w-8 h-4 bg-gray-300 rounded animate-pulse"></div>
                            <div className="w-8 h-4 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-12 h-4 bg-gray-200 rounded animate-pulse"></div>
                            <div className="w-6 h-4 bg-gray-300 rounded animate-pulse"></div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
                            <div className="w-6 h-4 bg-gray-300 rounded animate-pulse"></div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="h-4 bg-gray-200 rounded w-14 animate-pulse"></div>
                            <div className="w-6 h-4 bg-gray-300 rounded animate-pulse"></div>
                            <div className="w-6 h-4 bg-gray-200 rounded animate-pulse"></div>
                            <div className="w-6 h-4 bg-gray-300 rounded animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* Controls Section Skeleton */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-24 h-4 bg-gray-200 rounded animate-pulse"></div>
                        <div className="w-16 h-8 bg-gray-200 border rounded animate-pulse"></div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-200 border rounded animate-pulse"></div>
                            <div className="w-8 h-8 bg-gray-200 border rounded animate-pulse"></div>
                            <div className="w-8 h-8 bg-gray-200 border rounded animate-pulse"></div>
                            <div className="w-8 h-8 bg-gray-200 border rounded animate-pulse"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className={`overflow-hidden ${containerClassName}`}>
            {renderHeaderSkeleton()}

            {/* Table Body Skeleton */}
            <div className="divide-y divide-gray-100">
                {Array.from({ length: rows }).map((_, index) => renderRowSkeleton(index))}
            </div>

            {renderPaginationSkeleton()}
        </div>
    );
}

// Preset configurations for common table types
export const SkeletonTablePresets = {
    // Log/Email table configuration
    emailLog: [
        { type: 'checkbox' as const },
        {
            type: 'link' as const,
            widthVariants: ['w-28', 'w-32', 'w-36'],
            bgColor: 'bg-blue-100',
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-20', 'w-24', 'w-28'],
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-32', 'w-36', 'w-40'],
            flex: 'flex-1',
            minWidth: 'min-w-[140px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-12', 'w-16'],
            flex: 'flex-0',
            minWidth: 'min-w-[60px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-36', 'w-40', 'w-44'],
            flex: 'flex-2',
            minWidth: 'min-w-[160px]'
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-16', 'w-18', 'w-20'],
            bgColor: 'bg-green-100',
            flex: 'flex-0',
            minWidth: 'min-w-[80px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-24', 'w-28', 'w-32'],
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        },
        { type: 'action' as const }
    ],

    // Basic user table
    userTable: [
        { type: 'checkbox' as const },
        {
            type: 'text' as const,
            width: 'w-32',
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        },
        {
            type: 'text' as const,
            width: 'w-40',
            flex: 'flex-2',
            minWidth: 'min-w-[160px]'
        },
        {
            type: 'text' as const,
            width: 'w-24',
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        {
            type: 'badge' as const,
            width: 'w-20',
            flex: 'flex-0',
            minWidth: 'min-w-[80px]'
        },
        { type: 'action' as const }
    ],

    // Simple list table
    simpleList: [
        {
            type: 'text' as const,
            width: 'w-40',
            flex: 'flex-2',
            minWidth: 'min-w-[160px]'
        },
        {
            type: 'text' as const,
            width: 'w-32',
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        },
        {
            type: 'text' as const,
            width: 'w-24',
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        { type: 'action' as const }
    ],

    // Audit trail table configuration
    auditTrail: [
        { type: 'checkbox' as const },
        {
            type: 'link' as const,
            widthVariants: ['w-28', 'w-32', 'w-36'],
            bgColor: 'bg-blue-100',
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-20', 'w-24', 'w-28'],
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-12', 'w-16'],
            flex: 'flex-0',
            minWidth: 'min-w-[60px]'
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-20', 'w-24'],
            bgColor: 'bg-purple-100',
            flex: 'flex-0',
            minWidth: 'min-w-[100px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-28', 'w-32', 'w-36'],
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-20', 'w-24', 'w-28'],
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        { type: 'action' as const }
    ],

    // Admin table configuration
    adminTable: [
        {
            type: 'text' as const,
            width: 'w-16',
            flex: 'flex-0',
            minWidth: 'min-w-[60px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-32', 'w-36', 'w-40'],
            flex: 'flex-1',
            minWidth: 'min-w-[140px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-40', 'w-44', 'w-48'],
            flex: 'flex-2',
            minWidth: 'min-w-[180px]'
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-20', 'w-24'],
            bgColor: 'bg-blue-100',
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-16', 'w-20'],
            bgColor: 'bg-green-100',
            flex: 'flex-0',
            minWidth: 'min-w-[80px]'
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-16', 'w-20'],
            bgColor: 'bg-red-100',
            flex: 'flex-0',
            minWidth: 'min-w-[80px]'
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-16', 'w-20'],
            bgColor: 'bg-yellow-100',
            flex: 'flex-0',
            minWidth: 'min-w-[80px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-28', 'w-32'],
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-28', 'w-32'],
            flex: 'flex-1',
            minWidth: 'min-w-[120px]'
        }
    ],

    // Template table configuration
    templateTable: [
        { type: 'checkbox' as const },
        {
            type: 'link' as const,
            widthVariants: ['w-32', 'w-36', 'w-40'],
            bgColor: 'bg-blue-100',
            flex: 'flex-2',
            minWidth: 'min-w-[140px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-36', 'w-40', 'w-44'],
            flex: 'flex-2',
            minWidth: 'min-w-[160px]'
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-20', 'w-24'],
            bgColor: 'bg-purple-100',
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-32', 'w-36', 'w-40'],
            bgColor: 'bg-gray-100',
            flex: 'flex-2',
            minWidth: 'min-w-[140px]'
        },
        {
            type: 'text' as const,
            widthVariants: ['w-20', 'w-24', 'w-28'],
            bgColor: 'bg-gray-50',
            flex: 'flex-1',
            minWidth: 'min-w-[100px]'
        },
        { type: 'action' as const }
    ]
};

export default SkeletonTable;
