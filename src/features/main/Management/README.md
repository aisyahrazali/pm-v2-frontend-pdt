# E-Document Module

A comprehensive digital document management and sharing system for property management.

## Features Implemented

### 1. Main Page ([EDocumentPage.tsx](pages/EDocumentPage.tsx))
- **Tab-based Interface**: General, Unit, and Tenant tabs for document organization
- **Breadcrumb Navigation**: Navigate through folder hierarchies
- **View Modes**: Toggle between Table and Card views (persisted to localStorage)
- **Empty States**: User-friendly messages when no documents exist
- **State Management**: Manages current tab, path, view mode, and drawer/popup states

### 2. Table View ([DocumentTable.tsx](components/DocumentTable.tsx))
- Displays documents in a sortable, filterable DataTable
- Columns: Type Icon, Name, Category, Modified Date, Created By, File Size, Actions
- Action menu with options: View Details, Download, Share, Rename, Delete
- File type-specific icons (PDF, Word, Excel, Images, Links, Folders)
- Category badges with color coding
- User avatars and relative timestamps

### 3. Card View ([DocumentCardGrid.tsx](components/DocumentCardGrid.tsx))
- Responsive grid layout (1-4 columns based on screen size)
- Visual previews for images and link thumbnails
- Hover effects with action menu
- Category badges and metadata display
- Acknowledgment status indicators
- Optimized for mobile and desktop viewing

### 4. New File Drawer ([NewFileDrawer.tsx](components/NewFileDrawer.tsx))
- **Dual Mode Toggle**: Switch between "Upload File" and "Attach Link"
- **Upload File Mode**:
  - Drag & drop file upload (up to 10 files)
  - File preview before upload
  - Support for multiple file types
- **Attach Link Mode**:
  - URL input with validation
  - Link preview support
- **Common Fields**:
  - Title, Description, Category
  - Tags (add/remove with badges)
  - Sharing & Permissions toggles:
    - Allow Download
    - Require Acknowledgment
    - Send Notification
- Follows system design patterns (blue theme #2B7FFF)
- Success toast notifications

### 5. New Folder Drawer ([NewFolderDrawer.tsx](components/NewFolderDrawer.tsx))
- Simple folder creation interface
- Folder name and description fields
- Shows current location context
- Success toast notifications
- Consistent design with system theme

### 6. Document Detail Popup ([DocumentDetailPopup.tsx](components/DocumentDetailPopup.tsx))
- Right-side overlay using StandardPopup
- **Details Tab**:
  - Document preview (images, link thumbnails)
  - Description, category, tags
  - Metadata (size, created/modified dates, authors)
  - Acknowledgment status with progress bar
  - Download button (if permitted)
- **Share Tab**:
  - Shows shared units, tenants, and users
  - Permission details (download, acknowledgment)
- Tab navigation between Details and Share

### 7. Type System ([types/document.types.ts](types/document.types.ts))
- Complete TypeScript interfaces for type safety
- Document types: folder, file, link
- Tab types: general, unit, tenant
- View modes: table, card
- Comprehensive metadata structures
- Form data interfaces for drawers

### 8. Mock Data ([assets/document.constants.ts](assets/document.constants.ts))
- **17 documents** in General tab (folders, PDFs, Word, Excel, images, links)
- **4 documents** in Unit tab
- **3 documents** in Tenant tab
- **9 document categories** with color coding
- **4 mock users** with avatars
- **Helper functions**:
  - `formatFileSize()` - Convert bytes to KB/MB
  - `formatRelativeTime()` - "5 mins ago", "2 days ago"
  - `formatDate()` - Formatted date strings
  - `getDocumentsByTab()` - Filter by tab
  - `getDocumentsByPath()` - Filter by folder path

## Tech Stack

- **React** with TypeScript
- **Ant Design** (Drawer components)
- **shadcn/ui** (Tabs, Button, Badge, Card, Avatar, etc.)
- **Lucide React** (Icons)
- **TanStack Table** (DataTable)
- **Sonner** (Toast notifications)
- **Dropzone** (File uploads)

## Design Patterns

### Consistent Styling
- Primary blue: `#2B7FFF`
- Header backgrounds: `bg-[#2B7FFF]/5`
- Icon badges: `bg-[#2B7FFF]` with white icons
- Rounded corners: `rounded-lg`, `rounded-xl`
- Hover states and transitions

### Component Structure
```
EDocumentPage (Container)
├── Tabs (General/Unit/Tenant)
│   ├── Breadcrumb Navigation
│   ├── Action Bar (New File, New Folder, View Toggle)
│   └── Document List
│       ├── DocumentTable (Table View)
│       └── DocumentCardGrid (Card View)
├── NewFileDrawer
├── NewFolderDrawer
└── DocumentDetailPopup
```

### State Management
- Local state with React hooks
- localStorage persistence for view mode
- Memoized computed values for performance
- Proper cleanup in useEffect hooks

## Usage

```tsx
import EDocumentPage from './features/main/Management/pages/EDocumentPage';

// In router
<Route path="/management/e-document" element={<EDocumentPage />} />
```

## Future Enhancements

- [ ] Actual API integration (replace mock data)
- [ ] Real file upload to server
- [ ] Link preview fetching
- [ ] Drag & drop auto-detection
- [ ] Shared With Me view
- [ ] Recycle Bin with restore
- [ ] Search functionality
- [ ] Advanced filtering
- [ ] Bulk operations
- [ ] Folder move/rename
- [ ] Permission management
- [ ] Acknowledgment tracking
- [ ] Activity logs
- [ ] Document versioning

## Files Created

```
src/features/main/Management/
├── pages/
│   └── EDocumentPage.tsx (updated)
├── components/
│   ├── DocumentTable.tsx
│   ├── DocumentCardGrid.tsx
│   ├── NewFileDrawer.tsx
│   ├── NewFolderDrawer.tsx
│   └── DocumentDetailPopup.tsx
├── types/
│   └── document.types.ts
└── assets/
    └── document.constants.ts
```

## Notes

- All components follow existing system patterns
- Consistent with Building module design
- TypeScript errors: None (verified with build)
- Responsive design for mobile and desktop
- Accessible and user-friendly interface
