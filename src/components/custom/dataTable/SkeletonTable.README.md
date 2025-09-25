# SkeletonTable Component

A highly configurable and reusable skeleton loading component for tables that provides realistic loading states with customizable column configurations.

## Features

- **Configurable Columns**: Define custom column types, widths, and styling
- **Realistic Variations**: Automatic width variations for more natural loading appearance
- **Preset Configurations**: Pre-built configurations for common table types
- **Optional Sections**: Toggle header and pagination skeletons independently
- **TypeScript Support**: Full TypeScript support with proper type definitions
- **Customizable Styling**: Flexible styling options for different design systems

## Basic Usage

```tsx
import { SkeletonTable, SkeletonTablePresets } from '@/components/custom/table/SkeletonTable';

// Basic usage with preset
<SkeletonTable
  rows={5}
  columns={SkeletonTablePresets.emailLog}
  showHeader={true}
  showPagination={true}
/>

// Custom configuration
<SkeletonTable
  rows={3}
  columns={[
    { type: 'checkbox' },
    { type: 'text', width: 'w-32' },
    { type: 'text', width: 'w-40' },
    { type: 'badge', width: 'w-20' },
    { type: 'action' }
  ]}
  showHeader={false}
  showPagination={false}
/>
```

## Props

### SkeletonTableProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `rows` | `number` | `5` | Number of skeleton rows to display |
| `columns` | `SkeletonColumnConfig[]` | Required | Configuration for each column |
| `showHeader` | `boolean` | `true` | Whether to show table header skeleton |
| `showPagination` | `boolean` | `true` | Whether to show pagination skeleton |
| `containerClassName` | `string` | `''` | Custom container class |
| `rowClassName` | `string` | `''` | Custom row class |
| `minRowHeight` | `string` | `'min-h-[60px]'` | Minimum row height |

### SkeletonColumnConfig

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'checkbox' \| 'text' \| 'badge' \| 'action' \| 'link'` | `'text'` | Column type for specific styling |
| `width` | `string` | `'w-24'` | Custom width classes (e.g., 'w-32', 'w-40') |
| `widthVariants` | `string[]` | `undefined` | Array of width variants for realistic variation |
| `bgColor` | `string` | `'bg-gray-200'` | Background color for special styling |
| `height` | `string` | `'h-4'` | Custom height classes |

## Column Types

### `checkbox`
- Renders a small checkbox-like skeleton
- Automatically sized (4x4)
- Used for selection columns

### `text`
- Standard text skeleton with rounded edges
- Supports width and height customization
- Most common column type

### `badge`
- Rounded badge-like skeleton
- Slightly taller (h-6) with padding
- Good for status indicators

### `action`
- Small square skeleton for action buttons
- Fixed size (8x8)
- Used for dropdown menus, buttons

### `link`
- Similar to text but with link-like styling
- Default blue background
- Good for clickable content

## Preset Configurations

### `SkeletonTablePresets.emailLog`
Perfect for email/log tables with:
- Checkbox column
- Link column (Date & Time)
- Multiple text columns (Name, Email, Unit, Subject)
- Badge column (Status)
- Text column (Module)
- Action column

### `SkeletonTablePresets.userTable`
Basic user management table with:
- Checkbox column
- Name, Email, Role columns
- Status badge
- Action column

### `SkeletonTablePresets.simpleList`
Simple list table with:
- Title, Description, Date columns
- Action column

## Advanced Examples

### Custom Column with Width Variants
```tsx
const customColumns = [
  { type: 'checkbox' },
  { 
    type: 'link',
    widthVariants: ['w-32', 'w-28', 'w-36'],
    bgColor: 'bg-blue-100'
  },
  { 
    type: 'text',
    widthVariants: ['w-24', 'w-20', 'w-28'],
  },
  { 
    type: 'badge',
    widthVariants: ['w-16', 'w-20'],
    bgColor: 'bg-green-100'
  },
  { type: 'action' }
];

<SkeletonTable
  rows={7}
  columns={customColumns}
  containerClassName="border rounded-lg"
  rowClassName="border-b"
/>
```

### Header-only Skeleton
```tsx
<SkeletonTable
  rows={0}
  columns={SkeletonTablePresets.userTable}
  showHeader={true}
  showPagination={false}
/>
```

### Minimal Configuration
```tsx
<SkeletonTable
  rows={3}
  columns={[
    { type: 'text', width: 'w-40' },
    { type: 'text', width: 'w-32' },
    { type: 'action' }
  ]}
  showHeader={false}
  showPagination={false}
  minRowHeight="min-h-[40px]"
/>
```

## Styling Notes

- Uses Tailwind CSS classes for styling
- Fully responsive design
- Consistent with existing design system
- Supports hover states for realistic interaction
- Automatic animation with `animate-pulse`

## Integration with Data Tables

The skeleton table is designed to seamlessly replace your data table during loading states:

```tsx
{isLoading ? (
  <SkeletonTable
    rows={pageSize}
    columns={SkeletonTablePresets.emailLog}
    showPagination={true}
  />
) : (
  <DataTable
    data={data}
    columns={columns}
    // ... other props
  />
)}
```

## Performance

- Lightweight implementation
- Minimal re-renders
- Efficient array generation
- Optimized for multiple instances
