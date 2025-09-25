/**
 * SkeletonTable Usage Examples
 * 
 * This file demonstrates various ways to use the SkeletonTable component
 * across different scenarios and table types.
 */

import { SkeletonTable, SkeletonTablePresets } from './SkeletonTable';

// Example 1: Email/Log Table (using preset)
export function EmailTableSkeleton() {
    return (
        <SkeletonTable
            rows={5}
            columns={SkeletonTablePresets.emailLog}
            showHeader={true}
            showPagination={true}
            minRowHeight="min-h-[60px]"
        />
    );
}

// Example 2: User Management Table (using preset)
export function UserTableSkeleton() {
    return (
        <SkeletonTable
            rows={8}
            columns={SkeletonTablePresets.userTable}
            showHeader={true}
            showPagination={true}
        />
    );
}

// Example 3: Custom E-commerce Product Table
export function ProductTableSkeleton() {
    const productColumns = [
        { type: 'checkbox' as const },
        {
            type: 'text' as const,
            width: 'w-16',
            height: 'h-16',
            bgColor: 'bg-gray-100' // Product image
        },
        {
            type: 'text' as const,
            widthVariants: ['w-40', 'w-36', 'w-44', 'w-48'],
            // Product name
        },
        {
            type: 'text' as const,
            width: 'w-20',
            // SKU
        },
        {
            type: 'text' as const,
            width: 'w-24',
            bgColor: 'bg-green-50' // Price
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-20', 'w-24'],
            bgColor: 'bg-blue-100' // Stock status
        },
        {
            type: 'text' as const,
            width: 'w-32',
            // Category
        },
        { type: 'action' as const }
    ];

    return (
        <SkeletonTable
            rows={6}
            columns={productColumns}
            showHeader={true}
            showPagination={true}
            minRowHeight="min-h-[80px]" // Taller for product images
        />
    );
}

// Example 4: Minimal List View
export function SimpleListSkeleton() {
    return (
        <SkeletonTable
            rows={4}
            columns={SkeletonTablePresets.simpleList}
            showHeader={false}
            showPagination={false}
            containerClassName="border-0"
            rowClassName="hover:bg-gray-25"
            minRowHeight="min-h-[48px]"
        />
    );
}

// Example 5: Financial Transaction Table
export function TransactionTableSkeleton() {
    const transactionColumns = [
        {
            type: 'link' as const,
            width: 'w-32',
            bgColor: 'bg-blue-100' // Transaction ID
        },
        {
            type: 'text' as const,
            width: 'w-28',
            // Date
        },
        {
            type: 'text' as const,
            widthVariants: ['w-36', 'w-40', 'w-32'],
            // Description
        },
        {
            type: 'text' as const,
            width: 'w-24',
            bgColor: 'bg-green-50' // Amount
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-20', 'w-24', 'w-18'],
            bgColor: 'bg-yellow-100' // Status
        },
        {
            type: 'text' as const,
            width: 'w-28',
            // Account
        },
        { type: 'action' as const }
    ];

    return (
        <SkeletonTable
            rows={7}
            columns={transactionColumns}
            showHeader={true}
            showPagination={true}
        />
    );
}

// Example 6: Header-only skeleton (useful for dynamic loading)
export function HeaderOnlySkeleton() {
    return (
        <SkeletonTable
            rows={0}
            columns={SkeletonTablePresets.userTable}
            showHeader={true}
            showPagination={false}
        />
    );
}

// Example 7: Dashboard Widget Table
export function DashboardWidgetSkeleton() {
    const widgetColumns = [
        {
            type: 'text' as const,
            widthVariants: ['w-32', 'w-28', 'w-36'],
            // Metric name
        },
        {
            type: 'text' as const,
            width: 'w-20',
            bgColor: 'bg-blue-50' // Value
        },
        {
            type: 'text' as const,
            width: 'w-16',
            bgColor: 'bg-green-50' // Change %
        }
    ];

    return (
        <SkeletonTable
            rows={5}
            columns={widgetColumns}
            showHeader={false}
            showPagination={false}
            containerClassName="bg-white rounded-lg border"
            minRowHeight="min-h-[44px]"
        />
    );
}

// Example 8: Comments/Posts Table
export function CommentsTableSkeleton() {
    const commentColumns = [
        {
            type: 'text' as const,
            width: 'w-8',
            height: 'h-8',
            bgColor: 'bg-gray-200' // Avatar
        },
        {
            type: 'text' as const,
            widthVariants: ['w-24', 'w-20', 'w-28'],
            // Author name
        },
        {
            type: 'text' as const,
            widthVariants: ['w-64', 'w-56', 'w-72', 'w-48'],
            // Comment content
        },
        {
            type: 'text' as const,
            width: 'w-20',
            // Time ago
        },
        {
            type: 'badge' as const,
            widthVariants: ['w-16', 'w-20'],
            bgColor: 'bg-gray-100' // Status
        },
        { type: 'action' as const }
    ];

    return (
        <SkeletonTable
            rows={4}
            columns={commentColumns}
            showHeader={true}
            showPagination={false}
            minRowHeight="min-h-[56px]"
        />
    );
}

// Example Usage in a Component
interface ExampleProps {
    isLoading: boolean;
    data?: any[];
    pageSize?: number;
}

export function ExampleUsageInComponent({ isLoading, pageSize = 10 }: ExampleProps) {
    return (
        <div className="bg-white rounded-lg border">
            {isLoading ? (
                <SkeletonTable
                    rows={pageSize}
                    columns={SkeletonTablePresets.emailLog}
                    showHeader={true}
                    showPagination={true}
                />
            ) : (
                <div>
                    {/* Your actual data table component */}
                    <table>
                        {/* Actual table content */}
                    </table>
                </div>
            )}
        </div>
    );
}
