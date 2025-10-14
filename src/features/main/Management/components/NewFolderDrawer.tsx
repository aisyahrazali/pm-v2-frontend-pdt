import { useState, useEffect } from 'react';
import { Drawer } from 'antd';
import { FolderOpen, X, Maximize2, Minimize2, Plus, FileText, Trash2, Folder, Check, X as XIcon, Pencil } from 'lucide-react';
import type { NewFolderFormData, TabType, UploadItem, NewFileFormData } from '../types/document.types';
import { FloatingInput } from '../../../../components/ui/floating-input';
import { Button } from '../../../../components/ui/button';
import { toast } from 'sonner';
import { crudToast } from '../../../../components/ui/ToastUtils';
import { NewFileDrawer } from './NewFileDrawer';

interface NewFolderDrawerProps {
  open: boolean;
  onClose: () => void;
  currentPath: string;
  currentTab: TabType;
  onSuccess?: (data: NewFolderFormData) => void;
}

export function NewFolderDrawer({
  open,
  onClose,
  currentPath,
  currentTab,
  onSuccess
}: NewFolderDrawerProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState<NewFolderFormData>({
    folderName: '',
    description: '',
    currentPath,
    currentTab
  });

  const [status, setStatus] = useState<'idle' | 'creating' | 'created'>('idle');
  const [isAddFileDrawerOpen, setIsAddFileDrawerOpen] = useState(false);
  const [addedFiles, setAddedFiles] = useState<UploadItem[]>([]);
  const [addedFolders, setAddedFolders] = useState<string[]>([]);
  const [subfolderFiles, setSubfolderFiles] = useState<Record<number, UploadItem[]>>({});
  const [isAddingFolder, setIsAddingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [editingFolderIndex, setEditingFolderIndex] = useState<number | null>(null);
  const [editingFolderName, setEditingFolderName] = useState('');
  const [addingFilesToSubfolderIndex, setAddingFilesToSubfolderIndex] = useState<number | null>(null);
  const [editingFilesInSubfolderIndex, setEditingFilesInSubfolderIndex] = useState<number | null>(null);
  const [isEditingMainFolderFiles, setIsEditingMainFolderFiles] = useState(false);

  // Reset form when drawer opens/closes
  useEffect(() => {
    if (!open) {
      setFormData({
        folderName: '',
        description: '',
        currentPath,
        currentTab
      });
      setStatus('idle');
      setIsExpanded(false);
      setIsAddFileDrawerOpen(false);
      setAddedFiles([]);
      setAddedFolders([]);
      setSubfolderFiles({});
      setIsAddingFolder(false);
      setNewFolderName('');
      setEditingFolderIndex(null);
      setEditingFolderName('');
      setAddingFilesToSubfolderIndex(null);
      setEditingFilesInSubfolderIndex(null);
      setIsEditingMainFolderFiles(false);
    } else {
      setFormData(prev => ({
        ...prev,
        currentPath,
        currentTab
      }));
    }
  }, [open, currentPath, currentTab]);

  const handleFileDrawerSuccess = (data: NewFileFormData) => {
    // Check if we're editing main folder files
    if (isEditingMainFolderFiles && data.uploadItems) {
      setAddedFiles(data.uploadItems);
      setIsEditingMainFolderFiles(false);
    }
    // Check if we're editing files in a subfolder
    else if (editingFilesInSubfolderIndex !== null && data.uploadItems) {
      setSubfolderFiles(prev => ({
        ...prev,
        [editingFilesInSubfolderIndex]: data.uploadItems
      }));
      setEditingFilesInSubfolderIndex(null);
    }
    // Check if we're adding files to a subfolder
    else if (addingFilesToSubfolderIndex !== null && data.uploadItems && data.uploadItems.length > 0) {
      setSubfolderFiles(prev => ({
        ...prev,
        [addingFilesToSubfolderIndex]: [
          ...(prev[addingFilesToSubfolderIndex] || []),
          ...data.uploadItems
        ]
      }));
      setAddingFilesToSubfolderIndex(null);
    } else if (data.uploadItems && data.uploadItems.length > 0) {
      // Add files to main folder
      setAddedFiles(prev => [...prev, ...data.uploadItems]);
    }
    setIsAddFileDrawerOpen(false);
  };

  const handleFolderNameChange = (newName: string) => {
    setFormData(prev => ({ ...prev, folderName: newName }));
  };

  const handleRemoveFile = (index: number) => {
    setAddedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddFolder = () => {
    setIsAddingFolder(true);
    setNewFolderName('');
  };

  const handleConfirmNewFolder = () => {
    if (newFolderName.trim()) {
      setAddedFolders(prev => [...prev, newFolderName.trim()]);
      setNewFolderName('');
      setIsAddingFolder(false);
    } else {
      toast.error('Please enter a folder name');
    }
  };

  const handleCancelNewFolder = () => {
    setNewFolderName('');
    setIsAddingFolder(false);
  };

  const handleRemoveFolder = (index: number) => {
    setAddedFolders(prev => prev.filter((_, i) => i !== index));
  };

  const handleDoubleClickFolder = (index: number, folderName: string) => {
    setEditingFolderIndex(index);
    setEditingFolderName(folderName);
  };

  const handleConfirmEditFolder = () => {
    if (editingFolderIndex !== null && editingFolderName.trim()) {
      setAddedFolders(prev =>
        prev.map((name, i) => i === editingFolderIndex ? editingFolderName.trim() : name)
      );
      setEditingFolderIndex(null);
      setEditingFolderName('');
    } else {
      toast.error('Please enter a folder name');
    }
  };

  const handleCancelEditFolder = () => {
    setEditingFolderIndex(null);
    setEditingFolderName('');
  };

  const handleAddFilesToSubfolder = (subfolderIndex: number) => {
    setAddingFilesToSubfolderIndex(subfolderIndex);
    setIsAddFileDrawerOpen(true);
  };

  const handleRemoveFileFromSubfolder = (subfolderIndex: number, fileIndex: number) => {
    setSubfolderFiles(prev => ({
      ...prev,
      [subfolderIndex]: (prev[subfolderIndex] || []).filter((_, i) => i !== fileIndex)
    }));
  };

  const handleEditFilesInSubfolder = (subfolderIndex: number) => {
    setEditingFilesInSubfolderIndex(subfolderIndex);
    setIsAddFileDrawerOpen(true);
  };

  const handleEditMainFolderFiles = () => {
    setIsEditingMainFolderFiles(true);
    setIsAddFileDrawerOpen(true);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.folderName.trim()) {
      toast.error('Please enter a folder name');
      return;
    }

    setStatus('creating');

    // Simulate API call
    setTimeout(() => {
      setStatus('created');
      crudToast.added(formData.folderName);

      if (onSuccess) {
        onSuccess({
          ...formData,
          addedFilesCount: addedFiles.length,
          addedFiles: addedFiles,
          addedFolders: addedFolders,
          subfolderFiles: subfolderFiles
        });
      }

      // Close after 1 second
      setTimeout(() => {
        onClose();
      }, 1000);
    }, 1000);
  };

  return (
    <>
    <Drawer
      open={open && !isAddFileDrawerOpen}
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
              <FolderOpen className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">New Folder</h2>
              <p className="text-sm text-muted-foreground">
                Create a new folder to organize documents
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

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <FloatingInput
            label="Folder Name"
            value={formData.folderName}
            onChange={(e) => setFormData(prev => ({ ...prev, folderName: e.target.value }))}
            placeholder="Enter folder name"
            required
          />

          {/* Action Buttons - Always visible */}
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddFolder}
              className="h-9 text-xs border-blue-500 text-blue-600 hover:bg-blue-50 hover:border-blue-600"
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Subfolder
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAddFileDrawerOpen(true)}
              className="h-9 text-xs border-blue-500 text-blue-600 hover:bg-blue-50 hover:border-blue-600"
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Files
            </Button>
          </div>

          {/* Folder Structure Section - Only show if there are files/folders */}
          {(addedFolders.length > 0 || addedFiles.length > 0 || isAddingFolder) && (
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Folder Structure</h3>

              {/* Folder Preview */}
              <div className="border rounded-lg overflow-hidden bg-white">
                {/* Main Folder Header */}
                <div className="bg-blue-50 border-b px-4 py-2 flex items-center gap-2 group/mainheader">
                  <Folder className="w-4 h-4 text-blue-600 fill-blue-600" />
                  <span className="text-sm font-medium text-blue-900">
                    {formData.folderName || 'New Folder'}
                  </span>
                  <span className="text-xs text-blue-600 ml-auto">
                    (Main Folder)
                  </span>
                  {addedFiles.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleEditMainFolderFiles}
                      className="h-6 px-2 text-xs opacity-0 group-hover/mainheader:opacity-100 transition-opacity"
                      title="Edit files in main folder"
                    >
                      <Pencil className="w-3 h-3" />
                    </Button>
                  )}
                </div>

                {/* Content Area */}
                <div className="max-h-96 overflow-y-auto">
                  {/* Subfolders */}
                  {addedFolders.map((folderName, index) => (
                    <div key={index} className="border-b last:border-b-0">
                      <div className="flex items-center justify-between py-3 px-6 hover:bg-gray-50 transition-colors group">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-2 border-l border-b border-gray-300 h-3"></div>
                          <Folder className="w-4 h-4 text-amber-500 flex-shrink-0 fill-amber-500" />

                          {/* Editable folder name */}
                          {editingFolderIndex === index ? (
                            <div className="flex items-center gap-2 flex-1">
                              <input
                                type="text"
                                value={editingFolderName}
                                onChange={(e) => setEditingFolderName(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleConfirmEditFolder();
                                  if (e.key === 'Escape') handleCancelEditFolder();
                                }}
                                className="flex-1 px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                autoFocus
                              />
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleConfirmEditFolder}
                                className="h-7 w-7 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleCancelEditFolder}
                                className="h-7 w-7 p-0 text-gray-600 hover:text-gray-700 hover:bg-gray-100"
                              >
                                <XIcon className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex-1 flex items-center justify-between">
                              <div
                                className="flex-1 min-w-0 cursor-pointer py-1"
                                onDoubleClick={() => handleDoubleClickFolder(index, folderName)}
                                title="Double-click to edit"
                              >
                                <p className="text-sm font-medium truncate">{folderName}</p>
                                {subfolderFiles[index] && subfolderFiles[index].length > 0 && (
                                  <p className="text-xs text-muted-foreground">
                                    {subfolderFiles[index].length} file{subfolderFiles[index].length !== 1 ? 's' : ''}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                {subfolderFiles[index] && subfolderFiles[index].length > 0 && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleEditFilesInSubfolder(index)}
                                    className="h-7 px-2 text-xs"
                                    title="Edit files in this subfolder"
                                  >
                                    <Pencil className="w-3 h-3" />
                                  </Button>
                                )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleAddFilesToSubfolder(index)}
                                  className="h-7 px-2 text-xs"
                                  title="Add files to this subfolder"
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveFolder(index)}
                                  className="h-7 w-7 p-0 text-red-500 hover:text-red-600"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Files inside subfolder */}
                      {subfolderFiles[index] && subfolderFiles[index].length > 0 && (
                        <div className="bg-gray-50/50 px-6 py-2 space-y-1">
                          {subfolderFiles[index].map((file, fileIndex) => (
                            <div key={fileIndex} className="flex items-center justify-between py-1.5 px-3 hover:bg-white/50 rounded group/file">
                              <div className="flex items-center gap-3 flex-1 min-w-0">
                                <div className="w-2"></div>
                                <FileText className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-medium truncate text-gray-700">
                                    {file.customName || (file.type === 'file' ? file.file.name : file.url)}
                                  </p>
                                  {file.type === 'file' && file.file && (
                                    <p className="text-xs text-gray-500">
                                      {formatFileSize(file.file.size)}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveFileFromSubfolder(index, fileIndex)}
                                className="h-6 w-6 p-0 text-red-400 hover:text-red-600 opacity-0 group-hover/file:opacity-100 transition-opacity"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* New folder input */}
                  {isAddingFolder && (
                    <div className="border-b last:border-b-0">
                      <div className="flex items-center justify-between py-3 px-6 bg-amber-50/50 transition-colors">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-2 border-l border-b border-amber-300 h-3"></div>
                          <Folder className="w-4 h-4 text-amber-500 flex-shrink-0 fill-amber-500" />

                          <div className="flex items-center gap-2 flex-1">
                            <input
                              type="text"
                              value={newFolderName}
                              onChange={(e) => setNewFolderName(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleConfirmNewFolder();
                                if (e.key === 'Escape') handleCancelNewFolder();
                              }}
                              placeholder="Enter subfolder name..."
                              className="flex-1 px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                              autoFocus
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleConfirmNewFolder}
                              className="h-7 w-7 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleCancelNewFolder}
                              className="h-7 w-7 p-0 text-gray-600 hover:text-gray-700 hover:bg-gray-100"
                            >
                              <XIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Main Folder Files */}
                  {addedFiles.map((item, index) => (
                    <div key={index} className="border-b last:border-b-0">
                      <div className="flex items-center justify-between py-3 px-6 hover:bg-gray-50 transition-colors group/mainfile">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-2 border-l border-b border-gray-300 h-3"></div>
                          <FileText className="w-4 h-4 text-blue-500 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">
                              {item.customName || (item.type === 'file' ? item.file.name : item.url)}
                            </p>
                            {item.type === 'file' && item.file && (
                              <p className="text-xs text-muted-foreground">
                                {formatFileSize(item.file.size)}
                              </p>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFile(index)}
                          className="h-7 w-7 p-0 text-red-500 hover:text-red-600 opacity-0 group-hover/mainfile:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 flex items-center justify-end gap-2 px-6 py-4 bg-[#2B7FFF]/5 backdrop-blur-md border-t">
          <Button variant="outline" onClick={onClose} disabled={status === 'creating'}>
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleSubmit}
            disabled={status === 'creating' || status === 'created'}
          >
            {status === 'creating' ? 'Creating...' : status === 'created' ? 'Created!' : 'Create Folder'}
          </Button>
        </div>
      </div>
    </Drawer>

    {/* Add File Drawer - separate */}
    <NewFileDrawer
      open={isAddFileDrawerOpen}
      onClose={() => {
        setIsAddFileDrawerOpen(false);
        setAddingFilesToSubfolderIndex(null);
        setEditingFilesInSubfolderIndex(null);
        setIsEditingMainFolderFiles(false);
      }}
      currentPath={currentPath}
      currentTab={currentTab}
      onSuccess={handleFileDrawerSuccess}
      folderContext={
        addingFilesToSubfolderIndex !== null
          ? addedFolders[addingFilesToSubfolderIndex]
          : editingFilesInSubfolderIndex !== null
          ? addedFolders[editingFilesInSubfolderIndex]
          : formData.folderName || 'New Folder'
      }
      onFolderNameChange={handleFolderNameChange}
      existingFiles={
        isEditingMainFolderFiles
          ? addedFiles
          : editingFilesInSubfolderIndex !== null
          ? subfolderFiles[editingFilesInSubfolderIndex]
          : undefined
      }
    />
    </>
  );
}
