import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, LayoutGrid, Table as TableIcon, FolderPlus, Pencil, Trash2, Download, Eye, Share2, ExternalLink, Pin, PinOff } from 'lucide-react';
import { Tabs, TabsContent } from '../../../../components/ui/tabs';
import { Button } from '../../../../components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../../../components/ui/dialog';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { cn } from '../../../../components/ui/utils';
import type {
  TabType,
  DocumentItem,
  ViewMode
} from '../types/document.types';
import {
  getDocumentsByPath
} from '../assets/document.constants';
import { DocumentTable } from '../components/DocumentTable';
import { DocumentCardGrid } from '../components/DocumentCardGrid';
import { NewFileDrawer } from '../components/NewFileDrawer';
import { NewFolderDrawer } from '../components/NewFolderDrawer';
import { DocumentDetailPopup } from '../components/DocumentDetailPopup';
import { ShareDocumentPopup } from '../components/ShareDocumentPopup';
import { toast } from 'sonner';

function EDocumentPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Get initial values from URL
  const initialTab = (searchParams.get('tab') as TabType) || 'general';
  const initialPath = searchParams.get('path') || '/';

  // State management - initialize from URL params
  const [currentTab, setCurrentTab] = useState<TabType>(initialTab);
  const [currentPath, setCurrentPath] = useState<string>(initialPath);
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);

  // Drawer states
  const [isNewFileDrawerOpen, setIsNewFileDrawerOpen] = useState(false);
  const [isNewFolderDrawerOpen, setIsNewFolderDrawerOpen] = useState(false);
  const [isDocumentDetailOpen, setIsDocumentDetailOpen] = useState(false);
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);
  const [documentToRename, setDocumentToRename] = useState<DocumentItem | null>(null);
  const [newName, setNewName] = useState('');
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<DocumentItem | null>(null);
  const [isSharePopupOpen, setIsSharePopupOpen] = useState(false);
  const [documentToShare, setDocumentToShare] = useState<DocumentItem | null>(null);

  // Multi-select state
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number>(-1);
  const [isBulkSharePopupOpen, setIsBulkSharePopupOpen] = useState(false);

  // Load view mode from localStorage
  useEffect(() => {
    const savedViewMode = localStorage.getItem('edocument-view-mode');
    if (savedViewMode === 'table' || savedViewMode === 'card') {
      setViewMode(savedViewMode);
    }
  }, []);

  // Save view mode to localStorage
  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    localStorage.setItem('edocument-view-mode', mode);
  };

  // Track previous tab to reset path when tab changes
  const previousTabRef = useRef(currentTab);
  const isFirstRender = useRef(true);

  // Sync URL params when tab or path changes
  useEffect(() => {
    // Skip on first render
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const params = new URLSearchParams();
    if (currentTab !== 'general') params.set('tab', currentTab);
    if (currentPath !== '/') params.set('path', currentPath);

    const currentParams = searchParams.toString();
    const newParams = params.toString();

    // Only update if params actually changed
    if (currentParams !== newParams) {
      setSearchParams(params, { replace: true });
    }
  }, [currentTab, currentPath]);

  // Sync state FROM URL params when they change externally (e.g., breadcrumb click)
  useEffect(() => {
    const urlTab = (searchParams.get('tab') as TabType) || 'general';
    const urlPath = searchParams.get('path') || '/';

    // Only update if values are different
    if (urlTab !== currentTab) {
      setCurrentTab(urlTab);
    }
    if (urlPath !== currentPath) {
      setCurrentPath(urlPath);
    }
  }, [searchParams.toString()]);

  // Reset path when tab changes
  useEffect(() => {
    if (previousTabRef.current !== currentTab) {
      previousTabRef.current = currentTab;
      if (currentPath !== '/') {
        setCurrentPath('/');
      }
    }
  }, [currentTab]);

  // Local state for documents to enable UI updates
  const [documents, setDocuments] = useState<DocumentItem[]>([]);

  // Load custom documents from localStorage
  const loadCustomDocuments = useCallback(() => {
    try {
      const stored = localStorage.getItem('edocument-custom-items');
      if (!stored) return [];

      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      return parsed.map((doc: any) => ({
        ...doc,
        createdAt: new Date(doc.createdAt),
        updatedAt: new Date(doc.updatedAt)
      }));
    } catch (error) {
      console.error('Error loading custom documents:', error);
      return [];
    }
  }, []);

  // Save custom documents to localStorage
  const saveCustomDocuments = useCallback((customDocs: DocumentItem[]) => {
    try {
      localStorage.setItem('edocument-custom-items', JSON.stringify(customDocs));
    } catch (error) {
      console.error('Error saving custom documents:', error);
    }
  }, []);

  // Load documents when tab or path changes
  useEffect(() => {
    const mockDocs = getDocumentsByPath(currentTab, currentPath);

    // Load custom documents directly
    let customDocs: DocumentItem[] = [];
    try {
      const stored = localStorage.getItem('edocument-custom-items');
      if (stored) {
        const parsed = JSON.parse(stored);
        customDocs = parsed.map((doc: any) => ({
          ...doc,
          createdAt: new Date(doc.createdAt),
          updatedAt: new Date(doc.updatedAt)
        }));
      }
    } catch (error) {
      console.error('Error loading custom documents:', error);
    }

    // Filter custom docs for current tab and path
    const relevantCustomDocs = customDocs.filter(
      (doc: DocumentItem) => doc.tabType === currentTab && doc.path === currentPath
    );

    // Get IDs of custom docs to avoid duplicates
    const customDocIds = new Set(relevantCustomDocs.map(doc => doc.id));

    // Filter out mock docs that already exist in custom docs (to avoid duplicates when pinning mock docs)
    const filteredMockDocs = mockDocs.filter(doc => !customDocIds.has(doc.id));

    // Merge custom docs with filtered mock docs
    const allDocs = [...relevantCustomDocs, ...filteredMockDocs];

    // Sort: pinned folders > folders > pinned documents > documents
    const sortedDocs = allDocs.sort((a, b) => {
      // Define sort priority
      const getPriority = (item: DocumentItem) => {
        if (item.type === 'folder' && item.isPinned) return 1; // Pinned folders
        if (item.type === 'folder' && !item.isPinned) return 2; // Regular folders
        if (item.type !== 'folder' && item.isPinned) return 3; // Pinned files/links
        return 4; // Regular files/links
      };

      const priorityA = getPriority(a);
      const priorityB = getPriority(b);

      // First, sort by priority
      if (priorityA !== priorityB) return priorityA - priorityB;

      // Then sort by updatedAt (latest first) within same priority
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

    setDocuments(sortedDocs);
  }, [currentTab, currentPath]);

  // Handle folder navigation
  const handleFolderClick = (folder: DocumentItem) => {
    if (folder.type === 'folder') {
      const newPath = currentPath === '/'
        ? `/${folder.name}`
        : `${currentPath}/${folder.name}`;
      setCurrentPath(newPath);
    }
  };

  // Handle document click with multi-select support
  const handleDocumentClick = (document: DocumentItem, event?: React.MouseEvent) => {
    const currentIndex = documents.findIndex(doc => doc.id === document.id);

    // Ctrl+Shift+Click: Range selection
    if (event?.ctrlKey && event?.shiftKey && lastSelectedIndex !== -1) {
      const start = Math.min(lastSelectedIndex, currentIndex);
      const end = Math.max(lastSelectedIndex, currentIndex);
      const rangeIds = documents.slice(start, end + 1).map(doc => doc.id);

      setSelectedDocuments(prev => {
        const newSet = new Set(prev);
        rangeIds.forEach(id => newSet.add(id));
        return newSet;
      });
      return;
    }

    // Ctrl+Click: Toggle individual selection
    if (event?.ctrlKey) {
      setSelectedDocuments(prev => {
        const newSet = new Set(prev);
        if (newSet.has(document.id)) {
          newSet.delete(document.id);
        } else {
          newSet.add(document.id);
        }
        return newSet;
      });
      setLastSelectedIndex(currentIndex);
      return;
    }

    // Regular click: clear selection and perform normal action
    setSelectedDocuments(new Set());
    setLastSelectedIndex(-1);

    if (document.type === 'folder') {
      handleFolderClick(document);
    } else {
      setSelectedDocument(document);
      setIsDocumentDetailOpen(true);
    }
  };

  // Handle rename
  const handleRename = (document: DocumentItem) => {
    setDocumentToRename(document);
    setNewName(document.name);
    setIsRenameDialogOpen(true);
  };

  const handleRenameSubmit = () => {
    if (!newName.trim() || !documentToRename) return;

    // TODO: Implement actual rename API call
    console.log('Renaming', documentToRename.name, 'to', newName);

    // Update the document in the local state
    setDocuments(prevDocs =>
      prevDocs.map(doc =>
        doc.id === documentToRename.id
          ? { ...doc, name: newName, updatedAt: new Date() }
          : doc
      )
    );

    // Update in localStorage if it's a custom document
    const customDocs = loadCustomDocuments();
    const updatedCustomDocs = customDocs.map((doc: DocumentItem) =>
      doc.id === documentToRename.id
        ? { ...doc, name: newName, updatedAt: new Date() }
        : doc
    );
    saveCustomDocuments(updatedCustomDocs);

    // Show success message
    toast.success("Success", {
      description: `${newName} has been successfully updated!`
    });

    setIsRenameDialogOpen(false);
    setDocumentToRename(null);
    setNewName('');
  };

  // Handle delete
  const handleDelete = (document: DocumentItem) => {
    setDocumentToDelete(document);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    // Handle bulk delete
    if (selectedDocuments.size > 0) {
      // Remove selected documents from the local state
      setDocuments(prevDocs =>
        prevDocs.filter(doc => !selectedDocuments.has(doc.id))
      );

      // Remove from localStorage
      const customDocs = loadCustomDocuments();
      const updatedCustomDocs = customDocs.filter(
        (doc: DocumentItem) => !selectedDocuments.has(doc.id)
      );
      saveCustomDocuments(updatedCustomDocs);

      // Show success message
      toast.success("Success", {
        description: `${selectedDocuments.size} item(s) ${selectedDocuments.size === 1 ? 'has' : 'have'} been successfully deleted!`
      });

      setSelectedDocuments(new Set());
      setLastSelectedIndex(-1);
      setIsDeleteDialogOpen(false);
      return;
    }

    // Handle single delete
    if (!documentToDelete) return;

    // TODO: Implement actual delete API call
    console.log('Deleting', documentToDelete.name);

    // Remove the document from the local state
    setDocuments(prevDocs =>
      prevDocs.filter(doc => doc.id !== documentToDelete.id)
    );

    // Remove from localStorage if it's a custom document
    const customDocs = loadCustomDocuments();
    const updatedCustomDocs = customDocs.filter(
      (doc: DocumentItem) => doc.id !== documentToDelete.id
    );
    saveCustomDocuments(updatedCustomDocs);

    // Show success message
    toast.success("Success", {
      description: `${documentToDelete.name} has been successfully deleted!`
    });

    setIsDeleteDialogOpen(false);
    setDocumentToDelete(null);
  };

  // Handle share
  const handleShare = (document: DocumentItem) => {
    setDocumentToShare(document);
    setIsSharePopupOpen(true);
  };

  // Handle pin/unpin
  const handleTogglePin = (document: DocumentItem) => {
    const newPinState = !document.isPinned;

    // Update the document in the local state with sorting
    setDocuments(prevDocs => {
      const updatedDocs = prevDocs.map(doc =>
        doc.id === document.id
          ? { ...doc, isPinned: newPinState, updatedAt: new Date() }
          : doc
      );

      // Sort: pinned folders > folders > pinned documents > documents
      return updatedDocs.sort((a, b) => {
        // Define sort priority
        const getPriority = (item: DocumentItem) => {
          if (item.type === 'folder' && item.isPinned) return 1; // Pinned folders
          if (item.type === 'folder' && !item.isPinned) return 2; // Regular folders
          if (item.type !== 'folder' && item.isPinned) return 3; // Pinned files/links
          return 4; // Regular files/links
        };

        const priorityA = getPriority(a);
        const priorityB = getPriority(b);

        // First, sort by priority
        if (priorityA !== priorityB) return priorityA - priorityB;

        // Then sort by updatedAt (latest first) within same priority
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
    });

    // Update in localStorage if it's a custom document
    const customDocs = loadCustomDocuments();
    const docExists = customDocs.some((doc: DocumentItem) => doc.id === document.id);

    if (docExists) {
      const updatedCustomDocs = customDocs.map((doc: DocumentItem) =>
        doc.id === document.id
          ? { ...doc, isPinned: newPinState, updatedAt: new Date() }
          : doc
      );
      saveCustomDocuments(updatedCustomDocs);
    } else {
      // If it's a mock document, save it to localStorage with the pin state
      const updatedDoc = { ...document, isPinned: newPinState, updatedAt: new Date() };
      saveCustomDocuments([...customDocs, updatedDoc]);
    }

    // Show success message
    toast.success("Success", {
      description: `${document.name} has been successfully ${newPinState ? 'pinned' : 'unpinned'}!`
    });
  };

  // Handle open folder in new tab
  const handleOpenInNewTab = (folder: DocumentItem) => {
    if (folder.type !== 'folder') return;

    const newPath = currentPath === '/'
      ? `/${folder.name}`
      : `${currentPath}/${folder.name}`;

    const params = new URLSearchParams();
    if (currentTab !== 'general') params.set('tab', currentTab);
    params.set('path', newPath);

    const url = `${window.location.origin}/management/e-document?${params.toString()}`;
    window.open(url, '_blank');
  };

  // Handle folder creation success
  const handleFolderCreated = (folderData: any) => {
    const allNewItems: DocumentItem[] = [];
    const folderId = `folder-${Date.now()}`;
    const folderPath = currentPath === '/' ? `/${folderData.folderName}` : `${currentPath}/${folderData.folderName}`;

    // Create main folder item
    const totalFiles = (folderData.addedFiles?.length || 0) +
      Object.values(folderData.subfolderFiles || {}).reduce((sum: number, files: any[]) => sum + files.length, 0);

    const newFolder: DocumentItem = {
      id: folderId,
      name: folderData.folderName,
      type: 'folder',
      description: folderData.description,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: { id: 'current-user', name: 'Current User' },
      updatedBy: { id: 'current-user', name: 'Current User' },
      path: currentPath,
      tabType: currentTab,
      status: 'private',
      sharedTo: { units: [], tenants: [], users: [] },
      permissions: { requiresAck: false },
      fileCount: totalFiles + (folderData.addedFolders?.length || 0)
    };

    allNewItems.push(newFolder);

    // Create subfolders if any
    if (folderData.addedFolders && folderData.addedFolders.length > 0) {
      folderData.addedFolders.forEach((subfolderName: string, index: number) => {
        const subfolderFileCount = folderData.subfolderFiles?.[index]?.length || 0;
        const subfolder: DocumentItem = {
          id: `folder-${Date.now()}-sub-${index}`,
          name: subfolderName,
          type: 'folder',
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: { id: 'current-user', name: 'Current User' },
          updatedBy: { id: 'current-user', name: 'Current User' },
          path: folderPath,
          tabType: currentTab,
          status: 'private',
          sharedTo: { units: [], tenants: [], users: [] },
          permissions: { requiresAck: false },
          fileCount: subfolderFileCount
        };
        allNewItems.push(subfolder);

        // Create files inside subfolder
        if (folderData.subfolderFiles?.[index]) {
          const subfolderPath = `${folderPath}/${subfolderName}`;
          folderData.subfolderFiles[index].forEach((item: any, fileIndex: number) => {
            const fileItem = createFileItemFromUpload(item, fileIndex, subfolderPath);
            allNewItems.push(fileItem);
          });
        }
      });
    }

    // Create files in main folder
    if (folderData.addedFiles && folderData.addedFiles.length > 0) {
      folderData.addedFiles.forEach((item: any, index: number) => {
        const fileItem = createFileItemFromUpload(item, index, folderPath);
        allNewItems.push(fileItem);
      });
    }

    // Add main folder to current view
    setDocuments(prevDocs => [newFolder, ...prevDocs]);

    // Save all items to localStorage
    const customDocs = loadCustomDocuments();
    saveCustomDocuments([...customDocs, ...allNewItems]);
  };

  // Helper function to create file item from upload data
  const createFileItemFromUpload = (item: any, index: number, path: string): DocumentItem => {
    const baseItem = {
      id: `${item.type}-${Date.now()}-${index}-${Math.random()}`,
      name: item.customName || (item.type === 'file' ? item.file?.name : 'New Link') || 'Untitled',
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: { id: 'current-user', name: 'Current User' },
      updatedBy: { id: 'current-user', name: 'Current User' },
      path: path,
      tabType: currentTab,
      status: item.isSharing ? 'public' : 'private',
      sharedTo: {
        units: item.sharedWith?.filter((v: string) => v.startsWith('unit-')) || [],
        tenants: item.sharedWith?.filter((v: string) => v.startsWith('role-')) || [],
        users: item.sharedWith?.filter((v: string) => v.startsWith('user-')) || []
      },
      permissions: {
        canDownload: true,
        requiresAck: false
      }
    };

    if (item.type === 'file') {
      return {
        ...baseItem,
        type: 'file' as const,
        fileType: item.file?.type || 'application/octet-stream',
        fileSize: item.file?.size || 0
      };
    } else {
      return {
        ...baseItem,
        type: 'link' as const,
        linkUrl: item.url || ''
      };
    }
  };

  // Handle file creation success
  const handleFileCreated = (fileData: any) => {
    if (!fileData.uploadItems || fileData.uploadItems.length === 0) return;

    // Create new file and link items from upload items
    const newItems: DocumentItem[] = fileData.uploadItems.map((item: any, index: number) => {
      const baseItem = {
        id: `${item.type}-${Date.now()}-${index}`,
        name: item.customName || (item.type === 'file' ? item.file.name : 'New Link'),
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: { id: 'current-user', name: 'Current User' }, // TODO: Get from auth context
        updatedBy: { id: 'current-user', name: 'Current User' },
        path: currentPath,
        tabType: currentTab,
        status: item.isSharing ? 'public' : 'private',
        sharedTo: {
          units: item.sharedWith?.filter((v: string) => v.startsWith('unit-')) || [],
          tenants: item.sharedWith?.filter((v: string) => v.startsWith('role-')) || [],
          users: item.sharedWith?.filter((v: string) => v.startsWith('user-')) || []
        },
        permissions: {
          canDownload: true,
          requiresAck: false
        }
      };

      if (item.type === 'file') {
        return {
          ...baseItem,
          type: 'file' as const,
          fileType: item.file.type || 'application/octet-stream',
          fileSize: item.file.size
        };
      } else {
        // Link item
        return {
          ...baseItem,
          type: 'link' as const,
          linkUrl: item.url
        };
      }
    });

    // Add to documents list (prepend to show at top)
    setDocuments(prevDocs => [...newItems, ...prevDocs]);

    // Save to localStorage
    const customDocs = loadCustomDocuments();
    saveCustomDocuments([...customDocs, ...newItems]);
  };

  // Context menu state
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; document?: DocumentItem } | null>(null);

  // Handle right-click context menu for empty space
  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  }, []);

  // Handle right-click context menu for document/folder
  const handleDocumentContextMenu = useCallback((e: React.MouseEvent, document: DocumentItem) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, document });
  }, []);

  // Close context menu
  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  // Keyboard shortcut for new folder (Ctrl+Shift+N)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'N') {
        e.preventDefault();
        setIsNewFolderDrawerOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header with View Toggle and Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">E-Document</h1>
          <p className="text-muted-foreground">Digital document management and sharing system</p>
        </div>
        <div className="flex items-center gap-2">
          {/* View Mode Toggle with Icons */}
          <div className="flex items-center border rounded-lg">
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleViewModeChange('table')}
              className="h-8 w-8 p-0 rounded-r-none"
              title="Table View"
            >
              <TableIcon className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'card' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleViewModeChange('card')}
              className="h-8 w-8 p-0 rounded-l-none"
              title="Card View"
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="default">
                <Plus className="w-4 h-4" />
                Add
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setIsNewFileDrawerOpen(true)}>
                File
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsNewFolderDrawerOpen(true)}>
                Folder
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Lined Tabs */}
      <Tabs value={currentTab} onValueChange={(value) => setCurrentTab(value as TabType)}>
        {/* Custom Lined Tabs List */}
        <div className="border-b border-gray-200">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setCurrentTab('general')}
              className={cn(
                "pb-3 px-1 text-base font-medium transition-colors relative",
                currentTab === 'general'
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              General
              {currentTab === 'general' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setCurrentTab('unit')}
              className={cn(
                "pb-3 px-1 text-base font-medium transition-colors relative",
                currentTab === 'unit'
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Unit
              {currentTab === 'unit' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setCurrentTab('tenant')}
              className={cn(
                "pb-3 px-1 text-base font-medium transition-colors relative",
                currentTab === 'tenant'
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Tenant
              {currentTab === 'tenant' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        {(['general', 'unit', 'tenant'] as TabType[]).map((tab) => (
          <TabsContent key={tab} value={tab} className="space-y-4 mt-4">
            {/* Bulk Actions Toolbar */}
            {selectedDocuments.size > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedDocuments.size} item{selectedDocuments.size !== 1 ? 's' : ''} selected
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedDocuments(new Set());
                      setLastSelectedIndex(-1);
                    }}
                    className="h-8"
                  >
                    Clear Selection
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsBulkSharePopupOpen(true)}
                    className="h-8"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setIsDeleteDialogOpen(true)}
                    className="h-8"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            )}

            {/* Document List */}
            <div
              onContextMenu={handleContextMenu}
              className="relative min-h-[500px] bg-white/30 rounded-lg p-6"
            >
              {documents.length === 0 ? (
                <div className="bg-white rounded-lg border p-4">
                  <div className="text-center py-12 text-muted-foreground">
                    <LayoutGrid className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="font-medium">No documents yet</p>
                    <p className="text-sm">Upload your first file or create a folder to get started</p>
                  </div>
                </div>
              ) : viewMode === 'table' ? (
                <DocumentTable
                  documents={documents}
                  onDocumentClick={handleDocumentClick}
                  onRename={handleRename}
                  onDelete={handleDelete}
                  onShare={handleShare}
                  onTogglePin={handleTogglePin}
                  onContextMenu={handleDocumentContextMenu}
                  onOpenInNewTab={handleOpenInNewTab}
                />
              ) : (
                <DocumentCardGrid
                  documents={documents}
                  onDocumentClick={handleDocumentClick}
                  onRename={handleRename}
                  onDelete={handleDelete}
                  onShare={handleShare}
                  onTogglePin={handleTogglePin}
                  onContextMenu={handleDocumentContextMenu}
                  onOpenInNewTab={handleOpenInNewTab}
                  selectedDocuments={selectedDocuments}
                />
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Context Menu */}
      {contextMenu && (
        <div
          className="fixed bg-white border rounded-lg shadow-lg py-1 z-50 min-w-[180px]"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          {contextMenu.document ? (
            // Context menu for file/folder
            <>
              <button
                onClick={() => {
                  handleDocumentClick(contextMenu.document!);
                  setContextMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                Open
              </button>
              {contextMenu.document.type === 'folder' && (
                <button
                  onClick={() => {
                    handleOpenInNewTab(contextMenu.document!);
                    setContextMenu(null);
                  }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in New Tab
                </button>
              )}
              <button
                onClick={() => {
                  handleRename(contextMenu.document!);
                  setContextMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
              >
                <Pencil className="w-4 h-4" />
                Rename
              </button>
              {contextMenu.document.type === 'file' && (
                <button
                  onClick={() => {
                    // TODO: Implement download
                    console.log('Download', contextMenu.document);
                    setContextMenu(null);
                  }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              )}
              <button
                onClick={() => {
                  handleShare(contextMenu.document!);
                  setContextMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <button
                onClick={() => {
                  handleTogglePin(contextMenu.document!);
                  setContextMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
              >
                {contextMenu.document.isPinned ? (
                  <>
                    <PinOff className="w-4 h-4" />
                    Unpin
                  </>
                ) : (
                  <>
                    <Pin className="w-4 h-4" />
                    Pin
                  </>
                )}
              </button>
              <div className="border-t my-1" />
              <button
                onClick={() => {
                  handleDelete(contextMenu.document!);
                  setContextMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 text-red-600"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </>
          ) : (
            // Context menu for empty space
            <>
              <button
                onClick={() => {
                  setIsNewFolderDrawerOpen(true);
                  setContextMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
              >
                <FolderPlus className="w-4 h-4" />
                Add Folder
              </button>
              <button
                onClick={() => {
                  setIsNewFileDrawerOpen(true);
                  setContextMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add File
              </button>
            </>
          )}
        </div>
      )}

      {/* Drawers and Popups */}
      <NewFileDrawer
        open={isNewFileDrawerOpen}
        onClose={() => setIsNewFileDrawerOpen(false)}
        currentPath={currentPath}
        currentTab={currentTab}
        onSuccess={handleFileCreated}
      />
      <NewFolderDrawer
        open={isNewFolderDrawerOpen}
        onClose={() => setIsNewFolderDrawerOpen(false)}
        currentPath={currentPath}
        currentTab={currentTab}
        onSuccess={handleFolderCreated}
      />
      <DocumentDetailPopup
        open={isDocumentDetailOpen}
        onClose={() => setIsDocumentDetailOpen(false)}
        document={selectedDocument}
      />

      {/* Rename Dialog */}
      <Dialog open={isRenameDialogOpen} onOpenChange={setIsRenameDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename {documentToRename?.type === 'folder' ? 'Folder' : 'Document'}</DialogTitle>
            <DialogDescription>
              Enter a new name for "{documentToRename?.name}"
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="new-name">New Name</Label>
            <Input
              id="new-name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleRenameSubmit();
                }
              }}
              placeholder="Enter new name"
              className="mt-2"
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRenameDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRenameSubmit} disabled={!newName.trim()}>
              Rename
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedDocuments.size > 0
                ? `Delete ${selectedDocuments.size} Item${selectedDocuments.size !== 1 ? 's' : ''}?`
                : `Delete ${documentToDelete?.type === 'folder' ? 'Folder' : 'File'}?`
              }
            </DialogTitle>
            <DialogDescription>
              {selectedDocuments.size > 0
                ? `Are you sure you want to delete ${selectedDocuments.size} selected item${selectedDocuments.size !== 1 ? 's' : ''}? This action cannot be undone.`
                : <>
                    Are you sure you want to delete "{documentToDelete?.name}"?
                    {documentToDelete?.type === 'folder' && ' All contents inside this folder will also be deleted.'}
                    {' '}This action cannot be undone.
                  </>
              }
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteConfirm}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Share Document Popup */}
      <ShareDocumentPopup
        open={isSharePopupOpen}
        onClose={() => setIsSharePopupOpen(false)}
        document={documentToShare}
      />

      {/* Bulk Share Popup */}
      <ShareDocumentPopup
        open={isBulkSharePopupOpen}
        onClose={() => {
          setIsBulkSharePopupOpen(false);
          setSelectedDocuments(new Set());
          setLastSelectedIndex(-1);
        }}
        document={null}
        documents={Array.from(selectedDocuments).map(id => documents.find(doc => doc.id === id)!).filter(Boolean)}
      />
    </div>
  );
}

export default EDocumentPage;
