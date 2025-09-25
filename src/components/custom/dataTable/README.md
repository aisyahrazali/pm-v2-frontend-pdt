# API-Driven Pagination System

A comprehensive, reusable pagination system for React applications with backend API integration.

## 🚀 Features

- **Server-side pagination** with real API calls
- **Debounced search** functionality
- **Sorting and filtering** support
- **Loading and error states**
- **Keyboard navigation** shortcuts
- **TypeScript support** with full type safety
- **Reusable across different entities**
- **Professional UI components**

## 📦 Components

### Core Hooks

#### `usePagination<T>`
Generic pagination hook that can work with any data type.

```typescript
const pagination = usePagination<MyEntity>({
    apiCall: getMyEntitiesApi,
    initialPageSize: 10,
    initialPage: 1,
    enableAutoLoad: true,
    debounceMs: 300,
});
```

#### `useTemplatePagination`
Specialized hook for Template entities with additional features.

```typescript
const templatePagination = useTemplatePagination({
    initialPageSize: 20,
    includeArchived: false,
    category: 'newsletter',
});
```

#### `createPaginationHook`
Factory function for creating entity-specific pagination hooks.

```typescript
// Create hooks for different entities
export const useUserPagination = createPaginationHook(getUsersApi);
export const useProductPagination = createPaginationHook(getProductsApi);
export const useOrderPagination = createPaginationHook(getOrdersApi);
```

### `ColumnVisibilityDropdown`
A reusable component for toggling column visibility in tables.

```tsx
import { useState } from 'react';
import ColumnVisibilityDropdown from '../components/custom/table/ColumnVisibilityDropdown';

function MyTable() {
  const [columnVisibility, setColumnVisibility] = useState({
    name: true,
    email: true,
    role: true,
  });

  return (
    <ColumnVisibilityDropdown
      columnVisibility={columnVisibility}
      onColumnVisibilityChange={(newVisibility) => setColumnVisibility(newVisibility)}
      columnOptions={[
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email Address' },
        { key: 'role', label: 'Role' },
      ]}
    />
  );
}
```

## 🛠 API Service Structure

### Required API Response Format

```typescript
interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
    meta?: {
        searchTerm?: string;
        sortBy?: string;
        sortOrder?: 'asc' | 'desc';
        appliedFilters?: Record<string, any>;
    };
}
```

### API Parameters

```typescript
interface PaginationParams {
    page: number;
    pageSize: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    filters?: Record<string, any>;
}
```

## 📋 Usage Examples

### Basic Implementation

```tsx
import { useTemplatePagination } from '../hooks/useTemplatePagination';

function MyTemplateListPage() {
    const {
        data: templates,
        isLoading,
        error,
        pagination,
        searchTerm,
        setSearchTerm,
        setPageSize,
        refresh,
        goToNextPage,
        goToPreviousPage,
    } = useTemplatePagination({
        initialPageSize: 10,
    });

    return (
        <div>
            {/* Search */}
            <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
            />
            
            {/* Data Display */}
            {isLoading ? (
                <div>Loading...</div>
            ) : (
                <div>
                    {templates.map(template => (
                        <div key={template.id}>{template.name}</div>
                    ))}
                </div>
            )}
            
            {/* Pagination Controls */}
            <div>
                <button onClick={goToPreviousPage} disabled={!pagination.hasPreviousPage}>
                    Previous
                </button>
                <span>Page {pagination.page} of {pagination.totalPages}</span>
                <button onClick={goToNextPage} disabled={!pagination.hasNextPage}>
                    Next
                </button>
            </div>
        </div>
    );
}
```

### Advanced Implementation with DataTable

```tsx
function AdvancedTemplateListPage() {
    const pagination = useTemplatePagination({
        initialPageSize: 20,
        includeArchived: false,
    });

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1>Templates</h1>
                <button onClick={pagination.refresh}>Refresh</button>
            </div>

            {/* Search and Filters */}
            <Card>
                <CardContent className="p-4">
                    <input
                        value={pagination.searchTerm}
                        onChange={(e) => pagination.setSearchTerm(e.target.value)}
                        placeholder="Search templates..."
                        className="w-full p-2 border rounded"
                    />
                </CardContent>
            </Card>

            {/* Data Table */}
            <Card>
                <CardContent className="p-0">
                    <DataTable
                        data={pagination.data}
                        columns={columns}
                        enablePagination={false} // Handled externally
                        isLoading={pagination.isLoading}
                    />
                    
                    {/* Custom Pagination */}
                    <PaginationControls {...pagination} />
                </CardContent>
            </Card>
        </div>
    );
}
```

## ⌨️ Keyboard Shortcuts

- `Ctrl + ←/→` - Navigate pages
- `Ctrl + Home/End` - First/Last page
- `Ctrl + R` - Refresh data

## 🎨 UI Components

The system includes pre-built UI components:

- **PaginationInfo** - Shows statistics and current state
- **PaginationControls** - Navigation buttons and page size selector
- **SearchInput** - Debounced search with clear button
- **LoadingSpinner** - Loading state indicator
- **ErrorMessage** - Error display component

## 🔧 Configuration Options

### Pagination Hook Options

```typescript
interface UsePaginationOptions<T> {
    apiCall: (params: PaginationParams) => Promise<{ data: PaginatedResponse<T> }>;
    initialPageSize?: number;        // Default: 10
    initialPage?: number;           // Default: 1
    enableAutoLoad?: boolean;       // Default: true
    debounceMs?: number;           // Default: 300
}
```

### Template-Specific Options

```typescript
interface UseTemplatePaginationOptions {
    includeArchived?: boolean;      // Include archived templates
    category?: string;             // Filter by category
    // ... extends UsePaginationOptions
}
```

## 🚦 State Management

The pagination system manages the following state:

```typescript
interface PaginationState {
    // Data
    data: T[];
    isLoading: boolean;
    error: string | null;
    
    // Pagination
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
    
    // Filters
    searchTerm: string;
    filters: Record<string, any>;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
}
```

## 🔄 Backend Integration

### Mock Service Example

```typescript
export const getTemplates = async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<Template>>> => {
    // Simulate API delay
    await delay(500);
    
    let filteredData = allData;
    
    // Apply search
    if (params?.search) {
        filteredData = filteredData.filter(item => 
            item.name.toLowerCase().includes(params.search.toLowerCase())
        );
    }
    
    // Apply sorting
    if (params?.sortBy) {
        filteredData.sort((a, b) => {
            const comparison = a[params.sortBy] > b[params.sortBy] ? 1 : -1;
            return params.sortOrder === 'desc' ? -comparison : comparison;
        });
    }
    
    // Apply pagination
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 10;
    const total = filteredData.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (page - 1) * pageSize;
    const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);
    
    return {
        data: {
            data: paginatedData,
            pagination: {
                page,
                pageSize,
                total,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1,
            },
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
    };
};
```

## 🧪 Testing

```typescript
// Example test
test('pagination hook should load data', async () => {
    const mockApiCall = jest.fn().mockResolvedValue({
        data: {
            data: [{ id: 1, name: 'Test' }],
            pagination: { page: 1, pageSize: 10, total: 1, totalPages: 1 }
        }
    });
    
    const { result } = renderHook(() => usePagination({ apiCall: mockApiCall }));
    
    await waitFor(() => {
        expect(result.current.data).toHaveLength(1);
        expect(result.current.isLoading).toBe(false);
    });
});
```

## 🎯 Performance Benefits

- **Reduced Memory Usage**: Only loads current page data
- **Faster Initial Load**: Loads small chunks instead of all data
- **Optimized Re-renders**: Efficient React state management
- **Debounced Search**: Prevents excessive API calls
- **Smart Caching**: Can be extended with React Query for caching

## 🔄 Migration Guide

### From Static Data to API-Driven

1. Replace static data imports with API service
2. Update component to use pagination hook
3. Add loading and error states
4. Implement custom pagination controls
5. Update search functionality

### Example Migration

```tsx
// Before
const data = StaticTemplateData;

// After
const { data, isLoading, error, pagination } = useTemplatePagination();
```

This pagination system provides a robust, scalable solution for handling large datasets with proper backend integration, excellent user experience, and developer-friendly APIs.

## Column Visibility Component

The `ColumnVisibilityDropdown` component provides a user-friendly way to toggle the visibility of table columns.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columnVisibility` | `Record<string, boolean>` | - | Current visibility state of columns |
| `onColumnVisibilityChange` | `(visibility: Record<string, boolean>) => void` | - | Callback to update column visibility |
| `columnOptions` | `Array<{ key: string; label: string; }>` | - | Array of column options to display |
| `buttonText` | `string` | `"View"` | Text to display on the trigger button |
| `buttonClassName` | `string` | `"text-gray-600 border-gray-300"` | Custom class for the trigger button |
| `buttonVariant` | `string` | `"outline"` | Button variant (default, outline, ghost, etc.) |
| `dropdownWidth` | `string` | `"w-[200px]"` | Width class for the dropdown menu |
| `align` | `"start" \| "end" \| "center"` | `"end"` | Dropdown alignment |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Dropdown placement |
| `icon` | `React.ReactNode` | `<EyeOff />` | Icon for the trigger button |
| `showColumnCount` | `boolean` | `true` | Whether to show column count indicator |

### Integration with DataTable

```tsx
function MyDataTableComponent() {
  const [columnVisibility, setColumnVisibility] = useState({
    name: true,
    email: true,
    role: true,
    status: true,
    actions: true,
  });

  // Filter columns based on visibility state
  const visibleColumns = allColumns.filter(column => {
    const key = column.accessorKey || column.id;
    if (!key || key === 'select' || key === 'actions') return true;
    return columnVisibility[key];
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h2>Users</h2>
        <ColumnVisibilityDropdown
          columnVisibility={columnVisibility}
          onColumnVisibilityChange={setColumnVisibility}
          columnOptions={[
            { key: 'name', label: 'Name' },
            { key: 'email', label: 'Email' },
            { key: 'role', label: 'Role' },
            { key: 'status', label: 'Status' },
          ]}
        />
      </div>
      
      <DataTable
        data={users}
        columns={visibleColumns}
        enableColumnVisibility={false} // We handle column visibility externally
      />
    </div>
  );
}
```
