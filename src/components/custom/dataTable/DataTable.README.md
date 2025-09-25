# Modern DataTable Component

A powerful, reusable data table component built with TanStack Table and Shadcn UI components, designed to provide maximum flexibility and modern functionality.

## Features

### 🔍 **Search & Filter**
- Global search across all columns
- Real-time filtering with instant results
- Clear search functionality

### 🔄 **Sorting**
- Multi-column sorting support
- Visual sort indicators
- Ascending/descending toggle
- Sortable header clicks

### 📊 **Column Management**
- Show/hide columns dynamically
- Column visibility persistence
- Flexible column definitions
- Custom cell renderers

### 📄 **Pagination**
- Configurable page sizes
- Navigation controls (first, previous, next, last)
- Page information display
- Customizable page size options

### ✅ **Row Selection**
- Individual row selection
- Select all functionality
- Bulk selection support
- Selection state management

### 🎨 **Customization**
- Custom row actions (dropdowns, buttons)
- Custom toolbar actions
- Custom empty states
- Flexible styling options
- Row click handlers

### 📱 **Responsive Design**
- Mobile-friendly tables
- Horizontal scrolling for overflow
- Responsive pagination controls
- Touch-friendly interactions

## Usage Examples

### Basic Implementation

```tsx
import { DataTable } from '../components/ui/DataTable';
import { type ColumnDef } from '@tanstack/react-table';

const columns: ColumnDef<YourDataType, any>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    enableSorting: true,
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
];

function MyComponent() {
  return (
    <DataTable
      data={yourData}
      columns={columns}
      title="My Data Table"
      enablePagination={true}
      enableRowSelection={true}
    />
  );
}
```

### Advanced Implementation with Custom Renderers

```tsx
import { DataTable, createSelectionColumn } from '../components/ui/DataTable';
import { Button } from '../components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu';

const columns: ColumnDef<YourDataType, any>[] = [
  createSelectionColumn<YourDataType>(),
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => (
      <button onClick={() => handleRowClick(row.original.id)}>
        {row.getValue('name')}
      </button>
    ),
  },
  // ... more columns
];

const renderRowActions = (row: any) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="sm">
        Actions
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem onClick={() => editItem(row.original.id)}>
        Edit
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => deleteItem(row.original.id)}>
        Delete
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

const renderToolbarActions = () => (
  <>
    <Button variant="outline">Export</Button>
    <Button>Add New</Button>
  </>
);

function AdvancedTable() {
  return (
    <DataTable
      data={yourData}
      columns={columns}
      title="Advanced Data Table"
      description="With custom actions and renderers"
      enableRowSelection={true}
      enableColumnVisibility={true}
      enableGlobalFilter={true}
      renderRowActions={renderRowActions}
      renderToolbarActions={renderToolbarActions}
      onRowClick={(row) => console.log('Row clicked:', row.original)}
    />
  );
}
```

## Component API

### DataTable Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `TData[]` | required | Array of data to display |
| `columns` | `ColumnDef<TData, TValue>[]` | required | Column definitions |
| `title` | `string` | optional | Table title |
| `description` | `string` | optional | Table description |
| `searchPlaceholder` | `string` | `"Search..."` | Placeholder for search input |
| `enableRowSelection` | `boolean` | `false` | Enable row selection |
| `enableColumnVisibility` | `boolean` | `true` | Enable column visibility toggle |
| `enableGlobalFilter` | `boolean` | `true` | Enable global search |
| `enableSorting` | `boolean` | `true` | Enable column sorting |
| `enablePagination` | `boolean` | `true` | Enable pagination |
| `enableViewToggle` | `boolean` | `false` | Enable table/grid view toggle |
| `pageSize` | `number` | `10` | Initial page size |
| `pageSizeOptions` | `number[]` | `[10, 20, 30, 40, 50]` | Available page sizes |
| `onRowClick` | `(row: Row<TData>) => void` | optional | Row click handler |
| `renderRowActions` | `(row: Row<TData>) => ReactNode` | optional | Custom row actions renderer |
| `renderToolbarActions` | `() => ReactNode` | optional | Custom toolbar actions renderer |
| `renderEmptyState` | `() => ReactNode` | optional | Custom empty state renderer |
| `className` | `string` | `""` | Additional CSS classes |

### Helper Functions

#### `createSelectionColumn<TData>()`
Creates a standardized selection column with checkboxes.

```tsx
const columns = [
  createSelectionColumn<YourDataType>(),
  // ... other columns
];
```

#### `createSortableColumn<TData, TValue>(accessor, header, cell?)`
Creates a sortable column with optional custom cell renderer.

```tsx
const columns = [
  createSortableColumn<User, string>('name', 'Full Name'),
  createSortableColumn<User, string>('email', 'Email Address', (value) => (
    <a href={`mailto:${value}`}>{value}</a>
  )),
];
```

## Sub-components

The DataTable is composed of several sub-components that can be used independently:

- `DataTableToolbar` - Search, filters, and action buttons
- `DataTableHeader` - Table headers with sorting
- `DataTableBody` - Table rows and cells
- `DataTablePagination` - Pagination controls
- `DataTableEmptyState` - Empty state display

## Styling

The component uses Tailwind CSS classes and follows the design system established in your application. Key styling features:

- **Colors**: Blue for primary actions, gray for neutral elements
- **Spacing**: Consistent padding and margins using Tailwind spacing scale
- **Typography**: Font weights and sizes for hierarchy
- **Borders**: Subtle borders for separation
- **Hover States**: Interactive feedback for all clickable elements
- **Focus States**: Keyboard navigation support

## Accessibility

- Keyboard navigation support
- Screen reader friendly
- ARIA labels and roles
- Focus management
- Semantic HTML structure

## Performance

- Virtual scrolling ready (can be extended)
- Efficient re-rendering with React.memo
- Optimized sorting and filtering
- Minimal DOM updates
- Lazy loading support (can be extended)

## Dependencies

- `@tanstack/react-table` - Table logic and state management
- `lucide-react` - Icons
- `tailwindcss` - Styling
- Shadcn UI components (`button`, `input`, `dropdown-menu`, `select`)

## Best Practices

1. **Column Definitions**: Define columns outside the component or use `useMemo` to prevent unnecessary re-renders
2. **Data Structure**: Ensure consistent data structure across all rows
3. **Performance**: Use React.memo for custom cell components if they're complex
4. **Accessibility**: Always provide meaningful headers and aria-labels
5. **Error Handling**: Implement error boundaries for robust error handling
6. **Loading States**: Consider adding loading states for async data

## Migration from Existing Tables

The component is designed to be a drop-in replacement for existing table implementations. Key migration steps:

1. Replace table markup with `<DataTable>` component
2. Convert existing column structure to TanStack column definitions
3. Move search/filter logic to use built-in functionality
4. Replace custom pagination with built-in pagination
5. Update styling to use the provided class structure

This modern DataTable component provides a solid foundation for all your data display needs while maintaining flexibility for customization and extension.
