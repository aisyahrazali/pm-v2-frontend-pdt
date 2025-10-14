import { useState } from 'react';
import {
  FileText,
  FolderOpen,
  Link as LinkIcon,
  FileImage,
  FileSpreadsheet,
  Download,
  ExternalLink,
  Calendar,
  User,
  Tag,
  CheckCircle2,
  Users,
  Building
} from 'lucide-react';
import type { DocumentItem } from '../types/document.types';
import { formatFileSize, formatDate, DOCUMENT_CATEGORIES } from '../assets/document.constants';
import { StandardPopup } from '../../../../components/ui/standard-popup';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../../../components/ui/tabs';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../../../components/ui/avatar';
import { cn } from '../../../../components/ui/utils';

interface DocumentDetailPopupProps {
  open: boolean;
  onClose: () => void;
  document: DocumentItem | null;
}

// Get icon for file type
const getFileIcon = (document: DocumentItem, className: string = "w-4 h-4") => {
  if (document.type === 'folder') {
    return <FolderOpen className={cn(className, "text-white")} />;
  }
  if (document.type === 'link') {
    return <LinkIcon className={cn(className, "text-white")} />;
  }

  // File type specific icons
  switch (document.fileType) {
    case 'pdf':
    case 'docx':
    case 'doc':
      return <FileText className={cn(className, "text-white")} />;
    case 'xlsx':
    case 'xls':
      return <FileSpreadsheet className={cn(className, "text-white")} />;
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
      return <FileImage className={cn(className, "text-white")} />;
    default:
      return <FileText className={cn(className, "text-white")} />;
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

export function DocumentDetailPopup({ open, onClose, document }: DocumentDetailPopupProps) {
  const [activeTab, setActiveTab] = useState('details');

  if (!document) return null;

  const category = DOCUMENT_CATEGORIES.find(c => c.id === document.category);

  return (
    <StandardPopup
      isOpen={open}
      onClose={onClose}
      title={document.name}
      description={document.type === 'folder' ? 'Folder' : document.type === 'link' ? 'External Link' : `${document.fileType?.toUpperCase()} File`}
      icon={getFileIcon(document)}
      width="lg"
    >
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="share">Share</TabsTrigger>
        </TabsList>

        {/* Details Tab */}
        <TabsContent value="details" className="space-y-6 mt-6">
          {/* Preview Section */}
          {document.type === 'link' && document.linkPreview?.thumbnail && (
            <div className="rounded-lg overflow-hidden border">
              <img
                src={document.linkPreview.thumbnail}
                alt={document.name}
                className="w-full h-48 object-cover"
              />
            </div>
          )}

          {document.type === 'file' && (document.fileType === 'jpg' || document.fileType === 'jpeg' || document.fileType === 'png') && (
            <div className="rounded-lg overflow-hidden border">
              <img
                src={document.fileUrl}
                alt={document.name}
                className="w-full h-48 object-cover"
              />
            </div>
          )}

          {/* Description */}
          {document.description && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{document.description}</p>
            </div>
          )}

          {/* Link URL */}
          {document.type === 'link' && document.linkUrl && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">URL</h4>
              <a
                href={document.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-2"
              >
                {document.linkUrl}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Category */}
          {category && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Category</h4>
              <Badge variant={getCategoryVariant(document.category)}>{category.name}</Badge>
            </div>
          )}

          {/* Tags */}
          {document.tags && document.tags.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {document.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="space-y-4 pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-700">Metadata</h4>

            {/* File Size */}
            {document.type === 'file' && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">File Size</span>
                <span className="font-medium">{formatFileSize(document.fileSize)}</span>
              </div>
            )}

            {/* Created */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Created
              </span>
              <div className="text-right">
                <p className="font-medium">{formatDate(document.createdAt)}</p>
                <div className="flex items-center gap-2 justify-end mt-1">
                  <Avatar className="w-5 h-5">
                    <AvatarImage src={document.createdBy.avatar} alt={document.createdBy.name} />
                    <AvatarFallback className="text-[10px]">
                      {document.createdBy.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">{document.createdBy.name}</span>
                </div>
              </div>
            </div>

            {/* Modified */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Modified
              </span>
              <div className="text-right">
                <p className="font-medium">{formatDate(document.updatedAt)}</p>
                <div className="flex items-center gap-2 justify-end mt-1">
                  <Avatar className="w-5 h-5">
                    <AvatarImage src={document.updatedBy.avatar} alt={document.updatedBy.name} />
                    <AvatarFallback className="text-[10px]">
                      {document.updatedBy.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">{document.updatedBy.name}</span>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <Badge variant={document.status === 'public' ? 'default' : 'secondary'}>
                {document.status}
              </Badge>
            </div>
          </div>

          {/* Acknowledgment Status */}
          {document.permissions.requiresAck && document.acknowledgmentStatus && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Acknowledgment Status
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total Recipients</span>
                  <span className="font-medium">{document.acknowledgmentStatus.total}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Acknowledged</span>
                  <span className="font-medium text-green-600">{document.acknowledgmentStatus.acknowledged}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Pending</span>
                  <span className="font-medium text-orange-600">{document.acknowledgmentStatus.pending}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${(document.acknowledgmentStatus.acknowledged / document.acknowledgmentStatus.total) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          {document.type === 'file' && document.permissions.canDownload && (
            <div className="pt-4 border-t">
              <Button variant="default" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download File
              </Button>
            </div>
          )}
        </TabsContent>

        {/* Share Tab */}
        <TabsContent value="share" className="space-y-6 mt-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Shared With</h4>

            {/* Units */}
            {document.sharedTo.units && document.sharedTo.units.length > 0 && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Building className="w-4 h-4 text-gray-600" />
                  <h5 className="text-sm font-medium">Units ({document.sharedTo.units.length})</h5>
                </div>
                <div className="space-y-2">
                  {document.sharedTo.units.map((unit, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      {unit}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tenants */}
            {document.sharedTo.tenants && document.sharedTo.tenants.length > 0 && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-gray-600" />
                  <h5 className="text-sm font-medium">Tenants ({document.sharedTo.tenants.length})</h5>
                </div>
                <div className="space-y-2">
                  {document.sharedTo.tenants.map((tenant, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      {tenant}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Users */}
            {document.sharedTo.users && document.sharedTo.users.length > 0 && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <User className="w-4 h-4 text-gray-600" />
                  <h5 className="text-sm font-medium">Individual Users ({document.sharedTo.users.length})</h5>
                </div>
                <div className="space-y-2">
                  {document.sharedTo.users.map((user, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      {user}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Permissions */}
            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Permissions</h4>
              <div className="space-y-2">
                {document.type === 'file' && (
                  <div className="flex items-center justify-between text-sm p-3 bg-gray-50 rounded-lg">
                    <span className="text-muted-foreground">Download Allowed</span>
                    <Badge variant={document.permissions.canDownload ? 'default' : 'secondary'}>
                      {document.permissions.canDownload ? 'Yes' : 'No'}
                    </Badge>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm p-3 bg-gray-50 rounded-lg">
                  <span className="text-muted-foreground">Requires Acknowledgment</span>
                  <Badge variant={document.permissions.requiresAck ? 'default' : 'secondary'}>
                    {document.permissions.requiresAck ? 'Yes' : 'No'}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </StandardPopup>
  );
}
