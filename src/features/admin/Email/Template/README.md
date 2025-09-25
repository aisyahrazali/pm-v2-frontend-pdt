# Template List Page

This page displays a list of email templates with full CRUD functionality.

## Features

✅ **Search & Filter**
- Search by template name, subject, URL, or parameters
- Real-time search with instant results

✅ **Sorting**
- Sort by template name, subject, or template URL
- Ascending/descending order toggle

✅ **View Modes**
- Table view: Detailed list with all columns
- Grid view: Card-based layout for easier browsing

✅ **Pagination**
- Configurable items per page (10, 25, 50, 100)
- Page navigation controls

✅ **Bulk Selection**
- Select individual items or select all
- Bulk actions support

✅ **Actions**
- View template details
- Edit template
- Delete template (with confirmation)

## Data Structure

Each template has the following properties:
- `id`: Unique identifier
- `name`: Template name (e.g., 'ACCOUNT_ACTIVATION_1')
- `subject`: Email subject line
- `template`: Template URL
- `parameters`: Available parameters (e.g., '[name], [link1], [link2]')

## Components Used

- **UI Components**: Button, Card, Input, DropdownMenu, AlertDialog
- **Icons**: Lucide React icons for consistent UI
- **Navigation**: React Router for routing
- **State Management**: React hooks for local state

## Navigation

- **List Page**: `/template/community/template-&-user`
- **Create**: `/template/community/template-&-user/create`
- **View**: `/template/community/template-&-user/show/:id`
- **Edit**: `/template/community/template-&-user/edit/:id`

## Customization

The component is fully customizable:
- Easy to modify columns by updating the table headers and rows
- Search logic can be extended to include more fields
- Sorting can be applied to additional columns
- View modes can be styled differently

## Mock Data

The component uses mock data from `Template.dataMock.ts` with 50+ sample email templates for testing and development.
