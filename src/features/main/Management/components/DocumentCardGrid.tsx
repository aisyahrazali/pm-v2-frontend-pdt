import { useState, useEffect } from 'react';
import {
  FileText,
  FolderOpen,
  Folder,
  Link as LinkIcon,
  FileImage,
  FileSpreadsheet,
  MoreVertical,
  Download,
  Share2,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  ExternalLink,
  Pin,
  PinOff
} from 'lucide-react';
import type { DocumentItem } from '../types/document.types';
import { formatFileSize, formatRelativeTime, DOCUMENT_CATEGORIES } from '../assets/document.constants';
import { Card, CardContent } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../../../../components/ui/avatar';
import { cn } from '../../../../components/ui/utils';

interface DocumentCardGridProps {
  documents: DocumentItem[];
  onDocumentClick: (document: DocumentItem, event?: React.MouseEvent) => void;
  onDownload?: (document: DocumentItem) => void;
  onShare?: (document: DocumentItem) => void;
  onRename?: (document: DocumentItem) => void;
  onDelete?: (document: DocumentItem) => void;
  onTogglePin?: (document: DocumentItem) => void;
  onContextMenu?: (e: React.MouseEvent, document: DocumentItem) => void;
  onOpenInNewTab?: (document: DocumentItem) => void;
  selectedDocuments?: Set<string>;
}

// Get icon for file type
const getFileIcon = (document: DocumentItem, className: string = "w-12 h-12") => {
  if (document.type === 'folder') {
    return <FolderOpen className={cn(className, "text-blue-500")} />;
  }
  if (document.type === 'link') {
    return <LinkIcon className={cn(className, "text-blue-500")} />;
  }

  // File type specific icons - all blue
  switch (document.fileType) {
    case 'pdf':
      return <FileText className={cn(className, "text-blue-500")} />;
    case 'docx':
    case 'doc':
      return <FileText className={cn(className, "text-blue-500")} />;
    case 'xlsx':
    case 'xls':
      return <FileSpreadsheet className={cn(className, "text-blue-500")} />;
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
      return <FileImage className={cn(className, "text-blue-500")} />;
    default:
      return <FileText className={cn(className, "text-blue-500")} />;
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

function DocumentCard({
  document,
  onDocumentClick,
  onDownload,
  onShare,
  onRename,
  onDelete,
  onTogglePin,
  onContextMenu,
  onOpenInNewTab,
  selectedDocuments
}: {
  document: DocumentItem;
  onDocumentClick: (doc: DocumentItem, event?: React.MouseEvent) => void;
  onDownload?: (doc: DocumentItem) => void;
  onShare?: (doc: DocumentItem) => void;
  onRename?: (doc: DocumentItem) => void;
  onDelete?: (doc: DocumentItem) => void;
  onTogglePin?: (doc: DocumentItem) => void;
  onContextMenu?: (e: React.MouseEvent, doc: DocumentItem) => void;
  onOpenInNewTab?: (doc: DocumentItem) => void;
  selectedDocuments?: Set<string>;
}) {
  const category = DOCUMENT_CATEGORIES.find(c => c.id === document.category);
  const isSelected = selectedDocuments?.has(document.id) || false;

  return (
    <Card
      className={cn(
        "group hover:shadow-lg transition-shadow cursor-pointer relative h-[140px]",
        document.type === 'folder' && "bg-blue-50 border-blue-200",
        isSelected && "ring-2 ring-blue-500 bg-blue-50"
      )}
      onContextMenu={(e) => onContextMenu?.(e, document)}
    >
          <CardContent className="p-4 h-full flex flex-col">
            {/* Document Info */}
            <div className="flex-1 flex flex-col" onClick={(e) => onDocumentClick(document, e)}>

              {/* Icon and Name side by side */}
              <div className="flex items-start gap-2 mb-2">
                {document.type === 'folder' ? (
                  <Folder className="w-5 h-5 text-blue-500 fill-blue-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <div className="flex-shrink-0 mt-0.5">
                    {getFileIcon(document, "w-5 h-5")}
                  </div>
                )}
                <div className="flex-1 flex items-start gap-1">
                  <h4 className="font-medium hover:text-primary transition-colors flex-1" title={document.name}>
                    {document.name.length > 70 ? `${document.name.substring(0, 70)}...` : document.name}
                  </h4>
                  {document.isPinned && (
                    <Pin className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  )}
                </div>
              </div>

              {/* Spacer to push metadata to bottom */}
              <div className="flex-1"></div>

              {/* Metadata - File count for folders, file size for files - Positioned at bottom */}
              <div className="text-xs text-muted-foreground pt-2 border-t mt-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="truncate">
                    {document.updatedBy.name}, {new Date(document.updatedAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit'
                    })}
                  </div>
                  {document.type === 'folder' && document.fileCount !== undefined ? (
                    <span className="flex-shrink-0">{document.fileCount} item{document.fileCount !== 1 ? 's' : ''}</span>
                  ) : document.type === 'file' && document.fileSize ? (
                    <span className="flex-shrink-0">{formatFileSize(document.fileSize)}</span>
                  ) : null}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
  );
}

export function DocumentCardGrid({
  documents,
  onDocumentClick,
  onDownload,
  onShare,
  onRename,
  onDelete,
  onTogglePin,
  onContextMenu,
  onOpenInNewTab,
  selectedDocuments
}: DocumentCardGridProps) {
  // Track sidebar state from localStorage
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    return saved === 'true';
  });

  // Listen for storage changes to update when sidebar is toggled
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('sidebarCollapsed');
      setIsSidebarCollapsed(saved === 'true');
    };

    // Listen for localStorage changes
    window.addEventListener('storage', handleStorageChange);

    // Poll localStorage periodically as a fallback (storage event doesn't fire in same tab)
    const interval = setInterval(handleStorageChange, 100);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Separate folders and files
  const folders = documents.filter(doc => doc.type === 'folder');
  const files = documents.filter(doc => doc.type !== 'folder');

  // Define grid classes based on sidebar state
  const gridClasses = isSidebarCollapsed
    ? "grid gap-4 w-full grid-cols-2 sm:grid-cols-3 md:!grid-cols-6 lg:!grid-cols-6 xl:!grid-cols-6 2xl:!grid-cols-6"
    : "grid gap-4 w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

  return (
    <div className="space-y-6">
      {/* Folders Grid */}
      {folders.length > 0 && (
        <div className={gridClasses}>
          {folders.map((document) => (
            <DocumentCard
              key={document.id}
              document={document}
              onDocumentClick={onDocumentClick}
              onDownload={onDownload}
              onShare={onShare}
              onRename={onRename}
              onDelete={onDelete}
              onTogglePin={onTogglePin}
              onContextMenu={onContextMenu}
              onOpenInNewTab={onOpenInNewTab}
              selectedDocuments={selectedDocuments}
            />
          ))}
        </div>
      )}

      {/* Files Grid */}
      {files.length > 0 && (
        <div className={gridClasses}>
          {files.map((document) => (
            <DocumentCard
              key={document.id}
              document={document}
              onDocumentClick={onDocumentClick}
              onDownload={onDownload}
              onShare={onShare}
              onRename={onRename}
              onDelete={onDelete}
              onTogglePin={onTogglePin}
              onContextMenu={onContextMenu}
              onOpenInNewTab={onOpenInNewTab}
              selectedDocuments={selectedDocuments}
            />
          ))}
        </div>
      )}
    </div>
  );
}
