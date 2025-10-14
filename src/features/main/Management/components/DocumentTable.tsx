import { useMemo } from 'react';
import {
  FileText,
  FolderOpen,
  Link as LinkIcon,
  FileImage,
  FileSpreadsheet,
  Download,
  Share2,
  Edit,
  Trash2,
  Eye,
  ExternalLink,
  Pin,
  PinOff
} from 'lucide-react';
import { type ColumnDef } from '@tanstack/react-table';
import type { DocumentItem } from '../types/document.types';
import { formatFileSize, formatRelativeTime, DOCUMENT_CATEGORIES } from '../assets/document.constants';
import { DataTable, createSelectColumn, createActionsColumn } from '../../../../components/ui/data-table';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../../../components/ui/avatar';

interface DocumentTableProps {
  documents: DocumentItem[];
  onDocumentClick: (document: DocumentItem) => void;
  onDownload?: (document: DocumentItem) => void;
  onShare?: (document: DocumentItem) => void;
  onRename?: (document: DocumentItem) => void;
  onDelete?: (document: DocumentItem) => void;
  onTogglePin?: (document: DocumentItem) => void;
  onContextMenu?: (e: React.MouseEvent, document: DocumentItem) => void;
  onOpenInNewTab?: (document: DocumentItem) => void;
}

// Get icon for file type
const getFileIcon = (document: DocumentItem) => {
  if (document.type === 'folder') {
    return <FolderOpen className="w-5 h-5 text-blue-500" />;
  }
  if (document.type === 'link') {
    return <LinkIcon className="w-5 h-5 text-purple-500" />;
  }

  // File type specific icons
  switch (document.fileType) {
    case 'pdf':
      return <FileText className="w-5 h-5 text-red-500" />;
    case 'docx':
    case 'doc':
      return <FileText className="w-5 h-5 text-blue-600" />;
    case 'xlsx':
    case 'xls':
      return <FileSpreadsheet className="w-5 h-5 text-green-600" />;
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
      return <FileImage className="w-5 h-5 text-pink-500" />;
    default:
      return <FileText className="w-5 h-5 text-gray-500" />;
  }
};

// Get category badge variant
const getCategoryVariant = (categoryId?: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
  if (!categoryId) return 'secondary';
  const category = DOCUMENT_CATEGORIES.find(c => c.id === categoryId);
  // Map category colors to badge variants
  const colorMap: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    blue: 'default',
    orange: 'destructive',
    green: 'default',
    purple: 'secondary',
    red: 'destructive',
    yellow: 'outline',
    gray: 'secondary'
  };
  return colorMap[category?.color || ''] || 'secondary';
};

export function DocumentTable({
  documents,
  onDocumentClick,
  onDownload,
  onShare,
  onRename,
  onDelete,
  onTogglePin,
  onContextMenu,
  onOpenInNewTab
}: DocumentTableProps) {
  // Action definitions for the actions column
  const actionDefinitions = useMemo(() => {
    const actions: any[] = [
      {
        label: "View Details",
        onClick: (doc: DocumentItem) => onDocumentClick(doc),
        icon: <Eye className="h-4 w-4" />,
      },
    ];

    // Add "Open in New Tab" for folders
    if (onOpenInNewTab) {
      actions.push({
        label: "Open in New Tab",
        onClick: (doc: DocumentItem) => doc.type === 'folder' && onOpenInNewTab(doc),
        icon: <ExternalLink className="h-4 w-4" />,
        show: (doc: DocumentItem) => doc.type === 'folder',
      });
    }

    actions.push(
      {
        label: "Download",
        onClick: (doc: DocumentItem) => onDownload?.(doc),
        icon: <Download className="h-4 w-4" />,
        show: (doc: DocumentItem) => doc.type === 'file',
      },
      {
        label: "Share",
        onClick: (doc: DocumentItem) => onShare?.(doc),
        icon: <Share2 className="h-4 w-4" />,
      },
      {
        label: "Rename",
        onClick: (doc: DocumentItem) => onRename?.(doc),
        icon: <Edit className="h-4 w-4" />,
      },
      {
        label: (doc: DocumentItem) => doc.isPinned ? "Unpin" : "Pin",
        onClick: (doc: DocumentItem) => onTogglePin?.(doc),
        icon: (doc: DocumentItem) => doc.isPinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />,
      },
      {
        label: "Delete",
        onClick: (doc: DocumentItem) => onDelete?.(doc),
        icon: <Trash2 className="h-4 w-4 text-red-600" />,
      }
    );

    return actions;
  }, [onDocumentClick, onDownload, onShare, onRename, onDelete, onTogglePin, onOpenInNewTab]);

  const columns = useMemo<ColumnDef<DocumentItem>[]>(
    () => [
      // Select column
      createSelectColumn<DocumentItem>(),

      {
        id: 'type',
        header: '',
        cell: ({ row }) => getFileIcon(row.original),
        size: 50,
        enableSorting: false,
      },
      {
        accessorKey: 'name',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-4 text-xs uppercase tracking-wide font-semibold"
          >
            Name
          </Button>
        ),
        cell: ({ row }) => {
          const doc = row.original;
          return (
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onDocumentClick(doc)}
                  className="font-medium text-left hover:text-primary transition-colors text-sm"
                >
                  {doc.name}
                </button>
                {doc.isPinned && (
                  <Pin className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                )}
              </div>
              {doc.description && (
                <span className="text-xs text-muted-foreground line-clamp-1">
                  {doc.description}
                </span>
              )}
            </div>
          );
        },
        size: 250,
        meta: {
          filterType: 'text',
          filterPlaceholder: 'Filter by name...',
        },
      },
      {
        accessorKey: 'category',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-4 text-xs uppercase tracking-wide font-semibold"
          >
            Category
          </Button>
        ),
        cell: ({ row }) => {
          const doc = row.original;
          if (!doc.category) return <span className="text-muted-foreground">—</span>;
          const category = DOCUMENT_CATEGORIES.find(c => c.id === doc.category);
          return category ? (
            <Badge variant={getCategoryVariant(doc.category)}>
              {category.name}
            </Badge>
          ) : null;
        },
        size: 130,
        meta: {
          filterType: 'select',
          filterPlaceholder: 'All Categories',
          filterOptions: DOCUMENT_CATEGORIES.map(cat => ({
            value: cat.id,
            label: cat.name
          })),
        },
      },
      {
        accessorKey: 'updatedAt',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-4 text-xs uppercase tracking-wide font-semibold"
          >
            Modified
          </Button>
        ),
        cell: ({ row }) => {
          return (
            <span className="text-sm text-muted-foreground">
              {formatRelativeTime(row.original.updatedAt)}
            </span>
          );
        },
        size: 140,
      },
      {
        accessorKey: 'createdBy',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-4 text-xs uppercase tracking-wide font-semibold"
          >
            Created By
          </Button>
        ),
        cell: ({ row }) => {
          const user = row.original.createdBy;
          return (
            <div className="flex items-center gap-2">
              <Avatar className="w-6 h-6">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="text-xs">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm">{user.name}</span>
            </div>
          );
        },
        size: 180,
        meta: {
          filterType: 'text',
          filterPlaceholder: 'Filter by creator...',
        },
      },
      {
        accessorKey: 'fileSize',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-4 text-xs uppercase tracking-wide font-semibold"
          >
            Size
          </Button>
        ),
        cell: ({ row }) => {
          const doc = row.original;
          if (doc.type === 'folder') {
            return doc.fileCount !== undefined ? (
              <span className="text-sm text-muted-foreground">
                {doc.fileCount} item{doc.fileCount !== 1 ? 's' : ''}
              </span>
            ) : (
              <span className="text-muted-foreground">—</span>
            );
          }
          return (
            <span className="text-sm text-muted-foreground">
              {formatFileSize(doc.fileSize)}
            </span>
          );
        },
        size: 100,
      },
      // Actions Column
      createActionsColumn<DocumentItem>(actionDefinitions),
    ],
    [actionDefinitions]
  );

  return (
    <DataTable
      data={documents}
      columns={columns}
      searchKey="name"
      searchPlaceholder="Search documents..."
      enablePagination={true}
      enableRowSelection={true}
      enableFilterRow={true}
      pageSize={10}
      onRowContextMenu={onContextMenu}
    />
  );
}
