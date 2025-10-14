// Type definitions for E-Document module

export type DocumentType = 'folder' | 'file' | 'link';
export type TabType = 'general' | 'unit' | 'tenant';
export type DocumentStatus = 'public' | 'private' | 'archived';
export type ViewMode = 'table' | 'card';

export interface User {
  id: string;
  name: string;
  avatar?: string;
  email?: string;
}

export interface LinkPreview {
  title?: string;
  description?: string;
  thumbnail?: string;
}

export interface SharedTo {
  units?: string[];
  tenants?: string[];
  users?: string[];
}

export interface Permissions {
  canDownload?: boolean; // Only for files
  requiresAck: boolean;
}

export interface AcknowledgmentStatus {
  total: number;
  acknowledged: number;
  pending: number;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: DocumentType;

  // For files
  fileType?: string; // 'pdf', 'docx', 'jpg', 'xlsx', etc.
  fileSize?: number; // in bytes
  fileUrl?: string;

  // For links
  linkUrl?: string;
  linkPreview?: LinkPreview;

  // For folders
  fileCount?: number; // Number of files/folders inside this folder

  // Common metadata
  description?: string;
  tags?: string[];
  category?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: User;
  updatedBy: User;

  // Sharing & Permissions
  status: DocumentStatus;
  sharedTo: SharedTo;
  permissions: Permissions;

  // Acknowledgment tracking
  acknowledgmentStatus?: AcknowledgmentStatus;

  // Path
  path: string; // e.g., "/" or "/Official Documents"
  tabType: TabType;

  // Pin status
  isPinned?: boolean;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

// Upload item interfaces for NewFileDrawer
export interface FileItem {
  type: 'file';
  file: File;
  customName: string;
  isSharing: boolean;
  sharedWith: string[];
}

export interface LinkItem {
  type: 'link';
  url: string;
  customName: string;
  isSharing: boolean;
  sharedWith: string[];
}

export type UploadItem = FileItem | LinkItem;

// Form data interfaces
export interface NewFileFormData {
  mode: 'file' | 'link';

  // File upload
  files?: File[];

  // Link attachment
  linkUrl?: string;
  linkPreview?: LinkPreview;

  // Common fields
  title: string;
  description?: string;
  category?: string;
  tags: string[];

  // Sharing
  selectedUnits: string[];
  selectedTenants: string[];
  canDownload: boolean;
  requiresAck: boolean;
  sendNotification: boolean;

  // Context
  currentPath: string;
  currentTab: TabType;

  // Upload items with custom names and share settings
  uploadItems?: UploadItem[];

  // Folder context (when uploading files to a new folder)
  folderName?: string;
}

export interface NewFolderFormData {
  folderName: string;
  description?: string;
  currentPath: string;
  currentTab: TabType;
  addedFilesCount?: number;
  addedFiles?: UploadItem[];
  addedFolders?: string[];
  subfolderFiles?: Record<number, UploadItem[]>;
}
