import { useState, useEffect } from 'react';
import { Drawer } from 'antd';
import { FileText, Upload, Link as LinkIcon, X, Maximize2, Minimize2, Check, Share2, Plus, ChevronDown, ChevronUp, FolderOpen, CheckCircle2, XCircle } from 'lucide-react';
import type { NewFileFormData, TabType } from '../types/document.types';
import { Input } from '../../../../components/ui/input';
import { FloatingInput } from '../../../../components/ui/floating-input';
import { Label } from '../../../../components/ui/label';
import { Button } from '../../../../components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { Badge } from '../../../../components/ui/badge';
import { ToggleWithText } from '../../../../components/ui/toggle-with-text';
import { FloatingMultipleSelect } from '../../../../components/ui/floating-multiple-select';
import type { FloatingMultipleSelectOption } from '../../../../components/ui/floating-multiple-select';
import Dropzone from '../../../../components/custom/dropzone/Dropzone';
import { toast } from 'sonner';
import { crudToast } from '../../../../components/ui/ToastUtils';

interface NewFileDrawerProps {
  open: boolean;
  onClose: () => void;
  currentPath: string;
  currentTab: TabType;
  onSuccess?: (data: NewFileFormData) => void;
  folderContext?: string; // Name of folder being created, if adding files to a new folder
  onFolderNameChange?: (newName: string) => void; // Callback to update folder name
  existingFiles?: UploadItem[]; // Existing files to edit (for editing mode)
}

interface FileWithName {
  file: File;
  customName: string;
  isSharing: boolean;
  sharedWith: string[];
}

interface LinkItem {
  type: 'link';
  url: string;
  customName: string;
  isSharing: boolean;
  sharedWith: string[];
}

interface FileItem {
  type: 'file';
  file: File;
  customName: string;
  isSharing: boolean;
  sharedWith: string[];
}

type UploadItem = FileItem | LinkItem;

// Mock data for sharing options - converted to FloatingMultipleSelect format
const SHARE_OPTIONS: FloatingMultipleSelectOption[] = [
  {
    value: 'units',
    label: 'Units',
    type: 'division',
    children: [
      { value: 'unit-a-01-01', label: 'Unit A-01-01', type: 'unit' },
      { value: 'unit-a-01-02', label: 'Unit A-01-02', type: 'unit' },
      { value: 'unit-a-02-01', label: 'Unit A-02-01', type: 'unit' },
      { value: 'unit-b-01-01', label: 'Unit B-01-01', type: 'unit' },
    ]
  },
  {
    value: 'roles',
    label: 'User Roles',
    type: 'division',
    children: [
      { value: 'role-owner', label: 'Owner' },
      { value: 'role-tenant', label: 'Tenant' },
      { value: 'role-admin', label: 'Admin' },
      { value: 'role-management', label: 'Management' },
    ]
  },
  {
    value: 'users',
    label: 'Users',
    type: 'division',
    children: [
      { value: 'user-john', label: 'John Doe', type: 'person', avatar: 'JD' },
      { value: 'user-jane', label: 'Jane Smith', type: 'person', avatar: 'JS' },
      { value: 'user-bob', label: 'Bob Johnson', type: 'person', avatar: 'BJ' },
      { value: 'user-alice', label: 'Alice Williams', type: 'person', avatar: 'AW' },
    ]
  },
];

export function NewFileDrawer({
  open,
  onClose,
  currentPath,
  currentTab,
  onSuccess,
  folderContext,
  onFolderNameChange,
  existingFiles
}: NewFileDrawerProps) {
  const [mode, setMode] = useState<'file' | 'link'>('file');
  const [isExpanded, setIsExpanded] = useState(false);
  const [uploadItems, setUploadItems] = useState<UploadItem[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkName, setLinkName] = useState('');
  const [status, setStatus] = useState<'idle' | 'creating' | 'created'>('idle');
  const [shareAll, setShareAll] = useState(false);
  const [shareAllWith, setShareAllWith] = useState<string[]>([]);
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const [isEditingFolderName, setIsEditingFolderName] = useState(false);
  const [folderNameValue, setFolderNameValue] = useState('');

  // Reset form when drawer opens/closes
  useEffect(() => {
    if (!open) {
      setUploadItems([]);
      setEditingIndex(null);
      setEditingValue('');
      setLinkUrl('');
      setLinkName('');
      setStatus('idle');
      setIsExpanded(false);
      setExpandedItems(new Set());
      setIsEditingFolderName(false);
      setFolderNameValue('');
      setShareAll(false);
      setShareAllWith([]);
    } else {
      // Initialize folder name value when drawer opens
      setFolderNameValue(folderContext || '');

      // Initialize with existing files if in edit mode
      if (existingFiles && existingFiles.length > 0) {
        setUploadItems(existingFiles);
        // Auto-expand shared items
        const sharedIndices = new Set<number>();
        existingFiles.forEach((file, index) => {
          if (file.isSharing) {
            sharedIndices.add(index);
          }
        });
        setExpandedItems(sharedIndices);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, folderContext]);

  const handleStartEditFolderName = () => {
    setIsEditingFolderName(true);
  };

  const handleSaveFolderName = () => {
    if (folderNameValue.trim() && onFolderNameChange) {
      onFolderNameChange(folderNameValue.trim());
    }
    setIsEditingFolderName(false);
  };

  const handleCancelEditFolderName = () => {
    setFolderNameValue(folderContext || '');
    setIsEditingFolderName(false);
  };

  const handleFilesSelected = (files: File[]) => {
    const newFileItems: FileItem[] = files.map(file => ({
      type: 'file',
      file,
      customName: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
      isSharing: false,
      sharedWith: []
    }));
    setUploadItems(prev => [...newFileItems, ...prev]);
  };

  const handleAddLink = () => {
    if (!linkUrl.trim() || !linkName.trim()) {
      toast.error('Please enter both link name and URL');
      return;
    }

    const newLinkItem: LinkItem = {
      type: 'link',
      url: linkUrl,
      customName: linkName,
      isSharing: false,
      sharedWith: []
    };

    setUploadItems(prev => [newLinkItem, ...prev]);
    setLinkUrl('');
    setLinkName('');
  };

  const toggleItemSharing = (index: number) => {
    setUploadItems(prev => {
      const updated = [...prev];
      const isSharing = !updated[index].isSharing;
      updated[index] = { ...updated[index], isSharing };

      // Auto expand when sharing is enabled
      if (isSharing) {
        setExpandedItems(prevExpanded => {
          const newSet = new Set(prevExpanded);
          newSet.add(index);
          return newSet;
        });
      }

      return updated;
    });
  };

  const toggleItemExpanded = (index: number) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const handleItemShareChange = (index: number, selectedValues: string[]) => {
    setUploadItems(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], sharedWith: selectedValues };
      return updated;
    });
  };

  const handleStartEdit = (index: number) => {
    setEditingIndex(index);
    setEditingValue(uploadItems[index].customName);
  };

  const handleSaveEdit = () => {
    if (editingIndex !== null && editingValue.trim()) {
      setUploadItems(prev => {
        const updated = [...prev];
        updated[editingIndex] = { ...updated[editingIndex], customName: editingValue };
        return updated;
      });
      setEditingIndex(null);
      setEditingValue('');
    }
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditingValue('');
  };

  const handleRemoveItem = (index: number) => {
    setUploadItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleShareAllToggle = (enabled: boolean) => {
    setShareAll(enabled);
    if (enabled) {
      // Apply shareAllWith to all items
      setUploadItems(prev =>
        prev.map(item => ({
          ...item,
          isSharing: true,
          sharedWith: shareAllWith
        }))
      );
    } else {
      // Unshare all items
      setUploadItems(prev =>
        prev.map(item => ({
          ...item,
          isSharing: false,
          sharedWith: []
        }))
      );
    }
  };

  const handleShareAllWithChange = (selectedValues: string[]) => {
    setShareAllWith(selectedValues);
    // Apply to all items if shareAll is enabled
    if (shareAll) {
      setUploadItems(prev =>
        prev.map(item => ({
          ...item,
          isSharing: true,
          sharedWith: selectedValues
        }))
      );
    }
  };

  const handleSubmit = () => {
    // Validation
    if (uploadItems.length === 0) {
      toast.error('Please add at least one file or link');
      return;
    }

    // Check if all items have names
    const emptyNames = uploadItems.some(item => !item.customName.trim());
    if (emptyNames) {
      toast.error('Please provide names for all items');
      return;
    }

    // If adding files to a folder, validate folder name
    if (folderContext && !folderNameValue.trim()) {
      toast.error('Please provide a folder name');
      return;
    }

    setStatus('creating');

    // Simulate API call
    setTimeout(() => {
      setStatus('created');

      const fileCount = uploadItems.filter(item => item.type === 'file').length;
      const linkCount = uploadItems.filter(item => item.type === 'link').length;

      // Show success message based on context
      if (folderContext) {
        toast.success("Success", {
          description: `Folder "${folderNameValue}" with ${fileCount + linkCount} item(s) has been successfully added!`,
          duration: 4000,
        });
      } else {
        if (fileCount > 0 && linkCount > 0) {
          toast.success("Success", {
            description: `${fileCount} file(s) and ${linkCount} link(s) have been successfully added!`,
            duration: 4000,
          });
        } else if (fileCount > 0) {
          const plural = fileCount > 1 ? 'have' : 'has';
          toast.success("Success", {
            description: `${fileCount} file(s) ${plural} been successfully added!`,
            duration: 4000,
          });
        } else {
          const plural = linkCount > 1 ? 'have' : 'has';
          toast.success("Success", {
            description: `${linkCount} link(s) ${plural} been successfully added!`,
            duration: 4000,
          });
        }
      }

      if (onSuccess) {
        const files = uploadItems
          .filter((item): item is FileItem => item.type === 'file')
          .map(item => item.file);

        const formData: NewFileFormData = {
          mode: 'file',
          files,
          linkUrl: '',
          title: uploadItems[0]?.customName || '',
          description: '',
          category: '',
          tags: [],
          selectedUnits: [],
          selectedTenants: [],
          canDownload: true,
          requiresAck: false,
          sendNotification: false,
          currentPath,
          currentTab,
          uploadItems, // Pass the full upload items with custom names and share settings
          folderName: folderContext ? folderNameValue : undefined // Include folder name if in folder context
        };
        onSuccess(formData);
      }

      // Close after 1 second
      setTimeout(() => {
        onClose();
      }, 1000);
    }, 1500);
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      width={isExpanded ? '55%' : '40%'}
      closable={false}
      styles={{
        body: { padding: 0, height: '100%' },
        header: { display: 'none' },
        wrapper: {
          borderRadius: '12px',
          overflow: 'hidden',
          marginTop: '16px',
          marginBottom: '16px',
          marginRight: '16px',
          height: 'calc(100vh - 32px)'
        }
      }}
      style={{
        borderRadius: '12px',
        overflow: 'hidden'
      }}
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 bg-[#2B7FFF]/5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#2B7FFF]">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">
                {existingFiles && existingFiles.length > 0 ? 'Edit Files' : 'New File'}
              </h2>
              <p className="text-sm text-muted-foreground">
                {existingFiles && existingFiles.length > 0
                  ? 'Edit file names and sharing settings'
                  : 'Upload a file or attach a link'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="h-8 w-8 p-0"
              title={isExpanded ? 'Minimize' : 'Expand'}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Folder Context Banner */}
        {folderContext && (
          <div className="flex-shrink-0 px-6 py-3 bg-blue-50 border-b border-blue-100">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-blue-600 flex-shrink-0" />
              {isEditingFolderName ? (
                <div className="flex items-center gap-2 flex-1">
                  <p className="text-sm font-medium text-blue-900">Files will be added to folder</p>
                  <Input
                    value={folderNameValue}
                    onChange={(e) => setFolderNameValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSaveFolderName();
                      } else if (e.key === 'Escape') {
                        handleCancelEditFolderName();
                      }
                    }}
                    className="h-7 text-sm font-bold flex-1 max-w-xs border-gray-300 focus:border-blue-300 focus-visible:border-blue-300 focus:ring-1 focus:ring-blue-300 focus-visible:ring-1 focus-visible:ring-blue-300"
                    autoFocus
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleSaveFolderName}
                    className="h-7 w-7 p-0 text-gray-500 hover:text-gray-700 hover:bg-transparent focus:ring-0 focus:ring-offset-0"
                    title="Save"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCancelEditFolderName}
                    className="h-7 w-7 p-0 text-gray-500 hover:text-gray-700 hover:bg-transparent focus:ring-0 focus:ring-offset-0"
                    title="Cancel"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <p className="text-sm font-medium text-blue-900">
                  Files will be added to folder{' '}
                  <span
                    className="font-bold cursor-pointer hover:underline"
                    onDoubleClick={handleStartEditFolderName}
                    title="Double-click to edit folder name"
                  >
                    {folderNameValue || folderContext}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-96">
          {/* File Option Toggle - Only show when not editing */}
          {!(existingFiles && existingFiles.length > 0) && (
            <>
              <div>
                <Label className="text-sm font-medium mb-3 block">File Option</Label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setMode('file')}
                    className={`flex-1 h-10 flex items-center justify-center px-6 rounded-lg transition-all ${
                      mode === 'file'
                        ? 'bg-[#EFF6FF] border border-[#3B82F6]'
                        : 'bg-white border border-[#E2E8F0]'
                    }`}
                  >
                    <span
                      className={`text-sm font-normal ${
                        mode === 'file' ? 'text-[#3B82F6] font-medium' : 'text-black'
                      }`}
                    >
                      Upload File
                    </span>
                  </button>
                  <button
                    onClick={() => setMode('link')}
                    className={`flex-1 h-10 flex items-center justify-center px-6 rounded-lg transition-all ${
                      mode === 'link'
                        ? 'bg-[#EFF6FF] border border-[#3B82F6]'
                        : 'bg-white border border-[#E2E8F0]'
                    }`}
                  >
                    <span
                      className={`text-sm font-normal ${
                        mode === 'link' ? 'text-[#3B82F6] font-medium' : 'text-black'
                      }`}
                    >
                      Attach Link
                    </span>
                  </button>
                </div>
              </div>

              {/* File Upload Section */}
              {mode === 'file' && (
                <div>
                  <Dropzone
                    onFilesSelected={handleFilesSelected}
                    multiple={true}
                    maxFiles={50}
                  />
                </div>
              )}

              {/* Link Attachment Section */}
              {mode === 'link' && (
                <div className="space-y-4">
                  <FloatingInput
                    label="Link Name"
                    value={linkName}
                    onChange={(e) => {
                      if (e.target.value.length <= 200) {
                        setLinkName(e.target.value);
                      }
                    }}
                    maxLength={200}
                    required
                  />
                  <FloatingInput
                    label="Link URL"
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    required
                  />
                  <Button
                    onClick={handleAddLink}
                    variant="outline"
                    className="h-10 w-full"
                    disabled={!linkUrl.trim() || !linkName.trim()}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Link
                  </Button>
                </div>
              )}
            </>
          )}

          {/* Uploaded Items Section */}
          {uploadItems.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">
                  {uploadItems.length} file{uploadItems.length > 1 ? 's' : ''} added
                </Label>
                {uploadItems.length > 1 && (
                  <button
                    onClick={() => handleShareAllToggle(!shareAll)}
                    className="text-sm text-blue-600 hover:text-blue-700 underline font-medium transition-colors"
                    title={shareAll ? 'Remove sharing from all files' : 'Apply the same recipients to all files'}
                  >
                    {shareAll ? 'Unshare All' : 'Share All'}
                  </button>
                )}
              </div>

              {/* Share All Section */}
              {shareAll && uploadItems.length > 1 && (
                <div className="bg-blue-50 rounded-lg border border-blue-200 p-4 animate-in slide-in-from-top-2 duration-200">
                  <FloatingMultipleSelect
                    label="Share with"
                    options={SHARE_OPTIONS}
                    value={shareAllWith}
                    onChange={handleShareAllWithChange}
                    placeholder=""
                    searchPlaceholder="Search..."
                    showSelectAll={true}
                    allowExpansion={true}
                  />
                </div>
              )}

              <div className="space-y-3">
                {uploadItems.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg border p-3 space-y-3 relative"
                  >
                    {/* Item Header */}
                    <div className="flex items-center gap-3">
                      {item.type === 'file' ? (
                        <FileText className="w-5 h-5 text-gray-600 flex-shrink-0" />
                      ) : (
                        <LinkIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      )}

                      <div className="flex-1 min-w-0">
                        {editingIndex === index ? (
                          <Input
                            value={editingValue}
                            onChange={(e) => {
                              if (e.target.value.length <= 200) {
                                setEditingValue(e.target.value);
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleSaveEdit();
                              } else if (e.key === 'Escape') {
                                handleCancelEdit();
                              }
                            }}
                            placeholder="Enter name"
                            className="h-8 text-sm"
                            maxLength={200}
                            autoFocus
                          />
                        ) : (
                          <p
                            onDoubleClick={() => handleStartEdit(index)}
                            className="text-sm font-medium truncate cursor-text hover:text-blue-600 transition-colors"
                            title={`Double-click to edit: ${item.customName}`}
                          >
                            {item.customName}
                          </p>
                        )}
                      </div>

                      {editingIndex === index ? (
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleSaveEdit}
                            className="h-8 w-8 p-0 hover:bg-green-50"
                          >
                            <Check className="w-4 h-4 text-green-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleCancelEdit}
                            className="h-8 w-8 p-0 hover:bg-red-50"
                          >
                            <X className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <ToggleWithText
                            checked={item.isSharing}
                            onCheckedChange={() => toggleItemSharing(index)}
                            checkedText="Share"
                            uncheckedText="Unshare"
                          />
                          {item.isSharing && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleItemExpanded(index)}
                              className="h-8 w-8 p-0"
                            >
                              {expandedItems.has(index) ? (
                                <ChevronUp className="w-4 h-4 text-gray-600" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-gray-600" />
                              )}
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(index)}
                            className="h-8 w-8 p-0 hover:bg-red-50"
                          >
                            <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Share With Section - Collapsible */}
                    {item.isSharing && expandedItems.has(index) && (
                      <div className="px-3 pt-3 pb-2 animate-in slide-in-from-top-2 duration-200">
                        <FloatingMultipleSelect
                          label="Share with"
                          options={SHARE_OPTIONS}
                          value={item.sharedWith}
                          onChange={(values) => handleItemShareChange(index, values)}
                          placeholder=""
                          searchPlaceholder="Search..."
                          showSelectAll={true}
                          allowExpansion={true}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 flex items-center justify-between gap-2 px-6 py-4 bg-[#2B7FFF]/5 backdrop-blur-md border-t">
          <Button variant="outline" onClick={onClose} disabled={status === 'creating'}>
            Back
          </Button>
          <Button
            variant="default"
            onClick={handleSubmit}
            disabled={status === 'creating' || status === 'created'}
          >
            {status === 'creating' ? 'Adding...' : status === 'created' ? 'Added!' : 'Add'}
          </Button>
        </div>
      </div>
    </Drawer>
  );
}
