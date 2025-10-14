// Mock data constants for E-Document module

import type { DocumentItem, Category, User, SelectOption } from '../types/document.types';

// ===================================
// CATEGORIES
// ===================================

export const DOCUMENT_CATEGORIES: Category[] = [
  {
    id: 'official',
    name: 'Official Documents',
    color: 'blue',
    icon: 'FileText'
  },
  {
    id: 'notices',
    name: 'Notices & Announcements',
    color: 'orange',
    icon: 'Bell'
  },
  {
    id: 'forms',
    name: 'Forms & Templates',
    color: 'green',
    icon: 'FileSpreadsheet'
  },
  {
    id: 'minutes',
    name: 'Meeting Minutes',
    color: 'purple',
    icon: 'Calendar'
  },
  {
    id: 'financial',
    name: 'Financial Reports',
    color: 'emerald',
    icon: 'DollarSign'
  },
  {
    id: 'maintenance',
    name: 'Maintenance Records',
    color: 'amber',
    icon: 'Wrench'
  },
  {
    id: 'guidelines',
    name: 'Community Guidelines',
    color: 'indigo',
    icon: 'BookOpen'
  },
  {
    id: 'external',
    name: 'External Resources',
    color: 'cyan',
    icon: 'ExternalLink'
  },
  {
    id: 'other',
    name: 'Others',
    color: 'gray',
    icon: 'Folder'
  }
];

// ===================================
// MOCK USERS
// ===================================

export const MOCK_USERS: Record<string, User> = {
  admin1: {
    id: 'U001',
    name: 'Sarah Johnson',
    avatar: 'https://i.pravatar.cc/150?img=1',
    email: 'sarah.johnson@example.com'
  },
  admin2: {
    id: 'U002',
    name: 'Michael Chen',
    avatar: 'https://i.pravatar.cc/150?img=2',
    email: 'michael.chen@example.com'
  },
  admin3: {
    id: 'U003',
    name: 'Emily Rodriguez',
    avatar: 'https://i.pravatar.cc/150?img=3',
    email: 'emily.rodriguez@example.com'
  },
  manager: {
    id: 'U004',
    name: 'David Kim',
    avatar: 'https://i.pravatar.cc/150?img=4',
    email: 'david.kim@example.com'
  }
};

// ===================================
// MOCK DOCUMENTS - GENERAL TAB
// ===================================

export const MOCK_DOCUMENTS_GENERAL: DocumentItem[] = [
  // ========== FOLDERS ==========
  {
    id: 'DOC-001',
    name: 'Building Documents',
    type: 'folder',
    description: 'Strata titles, certificates, and building plans',
    category: 'official',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-10'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103'],
      tenants: [],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'general',
    fileCount: 12,
    isPinned: true
  },
  {
    id: 'DOC-002',
    name: 'Financial Reports',
    type: 'folder',
    description: 'Monthly and quarterly financial statements',
    category: 'financial',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-03-15'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: [],
      users: ['U001', 'U002']
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'general',
    fileCount: 8
  },
  {
    id: 'DOC-003',
    name: 'Meeting Minutes',
    type: 'folder',
    description: 'AGM and committee meeting records',
    category: 'minutes',
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2024-03-20'),
    createdBy: MOCK_USERS.admin3,
    updatedBy: MOCK_USERS.manager,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105'],
      tenants: [],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'general',
    fileCount: 24
  },

  // ========== PDF FILES ==========
  {
    id: 'DOC-004',
    name: 'Strata Title Certificate.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 2457600, // 2.4 MB
    fileUrl: '/documents/strata-title-certificate.pdf',
    description: 'Official strata title certificate for the building',
    tags: ['strata', 'certificate', 'official'],
    category: 'official',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 5,
      acknowledged: 3,
      pending: 2
    },
    path: '/Building Documents',
    tabType: 'general'
  },
  {
    id: 'DOC-005',
    name: 'House Rules & By-Laws.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 1843200, // 1.8 MB
    fileUrl: '/documents/house-rules-by-laws.pdf',
    description: 'Building house rules and by-laws for all residents',
    tags: ['rules', 'by-laws', 'guidelines'],
    category: 'guidelines',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-05'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 6,
      acknowledged: 6,
      pending: 0
    },
    path: '/',
    tabType: 'general',
    isPinned: true
  },
  {
    id: 'DOC-006',
    name: 'AGM Minutes - March 2024.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 982400, // 960 KB
    fileUrl: '/documents/agm-minutes-march-2024.pdf',
    description: 'Minutes from the Annual General Meeting held on March 15, 2024',
    tags: ['AGM', 'meeting', 'minutes', 'march'],
    category: 'minutes',
    createdAt: new Date('2024-03-16'),
    updatedAt: new Date('2024-03-16'),
    createdBy: MOCK_USERS.manager,
    updatedBy: MOCK_USERS.manager,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Meeting Minutes',
    tabType: 'general'
  },
  {
    id: 'DOC-007',
    name: 'Financial Statement Q1 2024.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 3251200, // 3.1 MB
    fileUrl: '/documents/financial-statement-q1-2024.pdf',
    description: 'First quarter financial statement with income and expenses',
    tags: ['financial', 'Q1', '2024', 'statement'],
    category: 'financial',
    createdAt: new Date('2024-04-05'),
    updatedAt: new Date('2024-04-05'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: [],
      users: ['U001', 'U002', 'U004']
    },
    permissions: {
      canDownload: false,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 3,
      acknowledged: 2,
      pending: 1
    },
    path: '/Financial Reports',
    tabType: 'general'
  },

  // ========== WORD DOCUMENTS ==========
  {
    id: 'DOC-008',
    name: 'Facility Booking Form.docx',
    type: 'file',
    fileType: 'docx',
    fileSize: 524288, // 512 KB
    fileUrl: '/documents/facility-booking-form.docx',
    description: 'Template form for booking clubhouse, BBQ pit, and other facilities',
    tags: ['form', 'booking', 'facility', 'template'],
    category: 'forms',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-02-10'),
    createdBy: MOCK_USERS.admin3,
    updatedBy: MOCK_USERS.admin3,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: ['T001', 'T002'],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/',
    tabType: 'general'
  },

  // ========== EXCEL FILES ==========
  {
    id: 'DOC-009',
    name: 'Contact Directory.xlsx',
    type: 'file',
    fileType: 'xlsx',
    fileSize: 716800, // 700 KB
    fileUrl: '/documents/contact-directory.xlsx',
    description: 'Management office and emergency contact numbers',
    tags: ['contacts', 'emergency', 'directory'],
    category: 'official',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-04-01'),
    createdBy: MOCK_USERS.manager,
    updatedBy: MOCK_USERS.manager,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/',
    tabType: 'general',
    isPinned: true
  },
  {
    id: 'DOC-010',
    name: 'Maintenance Fee Schedule 2024.xlsx',
    type: 'file',
    fileType: 'xlsx',
    fileSize: 1228800, // 1.2 MB
    fileUrl: '/documents/maintenance-fee-schedule-2024.xlsx',
    description: 'Monthly maintenance charges breakdown by unit type',
    tags: ['maintenance', 'fees', '2024', 'charges'],
    category: 'financial',
    createdAt: new Date('2024-03-25'),
    updatedAt: new Date('2024-03-28'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 6,
      acknowledged: 4,
      pending: 2
    },
    path: '/',
    tabType: 'general'
  },

  // ========== IMAGE FILES ==========
  {
    id: 'DOC-011',
    name: 'Building Floor Plans.jpg',
    type: 'file',
    fileType: 'jpg',
    fileSize: 2048000, // 2 MB
    fileUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
    description: 'Floor plans with emergency evacuation routes',
    tags: ['floor plan', 'emergency', 'evacuation'],
    category: 'official',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Building Documents',
    tabType: 'general'
  },
  {
    id: 'DOC-012',
    name: 'Parking Bay Map.png',
    type: 'file',
    fileType: 'png',
    fileSize: 1536000, // 1.5 MB
    fileUrl: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800',
    description: 'Parking lot layout with bay numbers and assignments',
    tags: ['parking', 'bay', 'map'],
    category: 'official',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
    createdBy: MOCK_USERS.admin3,
    updatedBy: MOCK_USERS.admin3,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/',
    tabType: 'general',
    isPinned: true
  },

  // ========== LINKS ==========
  {
    id: 'DOC-013',
    name: 'Online Payment Portal',
    type: 'link',
    linkUrl: 'https://example.com/payment-portal',
    linkPreview: {
      title: 'Resident Payment Portal',
      description: 'Pay your maintenance fees and view payment history online',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400'
    },
    description: 'Online portal for maintenance fee payment and statements',
    tags: ['payment', 'online', 'maintenance fee'],
    category: 'external',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-20'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: ['T001', 'T002'],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'general'
  },
  {
    id: 'DOC-014',
    name: 'Facility Booking System',
    type: 'link',
    linkUrl: 'https://example.com/facility-booking',
    linkPreview: {
      title: 'Online Facility Booking',
      description: 'Book clubhouse, BBQ pit, and other facilities online',
      thumbnail: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400'
    },
    description: 'Book and manage facility reservations online',
    tags: ['booking', 'facility', 'online'],
    category: 'external',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-03-05'),
    createdBy: MOCK_USERS.manager,
    updatedBy: MOCK_USERS.manager,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'general'
  },
  {
    id: 'DOC-015',
    name: 'Maintenance Request Portal',
    type: 'link',
    linkUrl: 'https://example.com/maintenance-request',
    linkPreview: {
      title: 'Submit Maintenance Request',
      description: 'Report issues and track maintenance requests online',
      thumbnail: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400'
    },
    description: 'Submit and track maintenance requests online',
    tags: ['maintenance', 'request', 'online'],
    category: 'external',
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'general'
  },

  // ========== RECENT UPLOADS ==========
  {
    id: 'DOC-016',
    name: 'Lift Maintenance Notice - May 2024.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 409600, // 400 KB
    fileUrl: '/documents/lift-maintenance-may-2024.pdf',
    description: 'Scheduled lift maintenance and servicing for May 2024',
    tags: ['maintenance', 'lift', 'notice', 'May'],
    category: 'maintenance',
    createdAt: new Date('2024-04-10'),
    updatedAt: new Date('2024-04-10'),
    createdBy: MOCK_USERS.admin3,
    updatedBy: MOCK_USERS.admin3,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/',
    tabType: 'general'
  },
  {
    id: 'DOC-017',
    name: 'Water Disruption Advisory - 20 May 2024.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 307200, // 300 KB
    fileUrl: '/documents/water-disruption-advisory.pdf',
    description: 'Advisory on temporary water supply interruption on 20 May 2024',
    tags: ['notice', 'water', 'disruption', 'advisory'],
    category: 'notices',
    createdAt: new Date('2024-04-12'),
    updatedAt: new Date('2024-04-12'),
    createdBy: MOCK_USERS.manager,
    updatedBy: MOCK_USERS.manager,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 6,
      acknowledged: 2,
      pending: 4
    },
    path: '/',
    tabType: 'general',
    isPinned: true
  },
  {
    id: 'DOC-018',
    name: 'Fire Safety Certificate 2024.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 614400, // 600 KB
    fileUrl: '/documents/fire-safety-certificate-2024.pdf',
    description: 'Annual fire safety compliance certificate from Fire Department',
    tags: ['fire', 'safety', 'certificate', '2024'],
    category: 'official',
    createdAt: new Date('2024-03-20'),
    updatedAt: new Date('2024-03-20'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/',
    tabType: 'general'
  },
  {
    id: 'DOC-019',
    name: 'AGM Notice - June 2024.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 512000, // 500 KB
    fileUrl: '/documents/agm-notice-june-2024.pdf',
    description: 'Notice of Annual General Meeting to be held on 15 June 2024',
    tags: ['AGM', 'notice', 'meeting', 'June'],
    category: 'notices',
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2024-05-01'),
    createdBy: MOCK_USERS.manager,
    updatedBy: MOCK_USERS.manager,
    status: 'public',
    sharedTo: {
      units: ['U101', 'U102', 'U103', 'U104', 'U105', 'U106'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 6,
      acknowledged: 3,
      pending: 3
    },
    path: '/',
    tabType: 'general',
    isPinned: true
  }
];

// ===================================
// MOCK DOCUMENTS - UNIT TAB
// ===================================

export const MOCK_DOCUMENTS_UNIT: DocumentItem[] = [
  {
    id: 'DOC-U001',
    name: 'Unit A-05-12',
    type: 'folder',
    description: 'Documents for Unit A-05-12',
    category: 'other',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-03-15'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: ['U101'],
      tenants: [],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'unit',
    fileCount: 5
  },
  {
    id: 'DOC-U002',
    name: 'Strata Title (Individual).pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 1536000,
    fileUrl: '/documents/unit-a0512-strata-title.pdf',
    description: 'Individual strata title for Unit A-05-12',
    tags: ['strata', 'title', 'ownership'],
    category: 'official',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: ['U101'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 1,
      acknowledged: 1,
      pending: 0
    },
    path: '/Unit A-05-12',
    tabType: 'unit'
  },
  {
    id: 'DOC-U003',
    name: 'Unit B-10-03',
    type: 'folder',
    description: 'Documents for Unit B-10-03',
    category: 'other',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-03-20'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: ['U102'],
      tenants: [],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'unit',
    fileCount: 3
  },
  {
    id: 'DOC-U004',
    name: 'Renovation Permit Approval.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 819200,
    fileUrl: '/documents/unit-b1003-renovation-permit.pdf',
    description: 'Approved renovation permit and plans for Unit B-10-03',
    tags: ['renovation', 'permit', 'approval'],
    category: 'official',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'private',
    sharedTo: {
      units: ['U102'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Unit B-10-03',
    tabType: 'unit'
  },
  {
    id: 'DOC-U005',
    name: 'Sale & Purchase Agreement.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 2048000,
    fileUrl: '/documents/unit-a0512-spa.pdf',
    description: 'Sale and Purchase Agreement for Unit A-05-12',
    tags: ['SPA', 'purchase', 'agreement'],
    category: 'official',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: ['U101'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Unit A-05-12',
    tabType: 'unit'
  },
  {
    id: 'DOC-U006',
    name: 'Defect Liability Certificate.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 512000,
    fileUrl: '/documents/unit-a0512-defect-certificate.pdf',
    description: 'Defect liability period certificate for Unit A-05-12',
    tags: ['defect', 'liability', 'certificate'],
    category: 'official',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: ['U101'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Unit A-05-12',
    tabType: 'unit'
  },
  {
    id: 'DOC-U007',
    name: 'Unit Handover Form.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 716800,
    fileUrl: '/documents/unit-b1003-handover.pdf',
    description: 'Unit handover inspection form for Unit B-10-03',
    tags: ['handover', 'inspection', 'form'],
    category: 'forms',
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'private',
    sharedTo: {
      units: ['U102'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Unit B-10-03',
    tabType: 'unit'
  },
  {
    id: 'DOC-U008',
    name: 'Access Card Records.xlsx',
    type: 'file',
    fileType: 'xlsx',
    fileSize: 307200,
    fileUrl: '/documents/unit-a0512-access-cards.xlsx',
    description: 'Access card issuance records for Unit A-05-12',
    tags: ['access card', 'records', 'security'],
    category: 'official',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-04-15'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: ['U101'],
      tenants: [],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Unit A-05-12',
    tabType: 'unit'
  }
];

// ===================================
// MOCK DOCUMENTS - TENANT TAB
// ===================================

export const MOCK_DOCUMENTS_TENANT: DocumentItem[] = [
  {
    id: 'DOC-T001',
    name: 'Tenant - Ahmad Rahman (A-05-12)',
    type: 'folder',
    description: 'Documents for tenant Ahmad Rahman, Unit A-05-12',
    category: 'other',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-03-10'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T001'],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'tenant',
    fileCount: 6
  },
  {
    id: 'DOC-T002',
    name: 'Tenancy Agreement 2024-2025.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 1228800,
    fileUrl: '/documents/tenant-ahmad-rahman-agreement.pdf',
    description: 'Signed tenancy agreement for 1-year term',
    tags: ['tenancy', 'agreement', 'contract', '2024'],
    category: 'official',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T001'],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: true
    },
    acknowledgmentStatus: {
      total: 1,
      acknowledged: 1,
      pending: 0
    },
    path: '/Tenant - Ahmad Rahman (A-05-12)',
    tabType: 'tenant'
  },
  {
    id: 'DOC-T003',
    name: 'Move-in Inspection Checklist.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 512000,
    fileUrl: '/documents/tenant-ahmad-move-in-checklist.pdf',
    description: 'Move-in condition inspection and inventory checklist',
    tags: ['move-in', 'checklist', 'inspection'],
    category: 'forms',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    createdBy: MOCK_USERS.manager,
    updatedBy: MOCK_USERS.manager,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T001'],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Tenant - Ahmad Rahman (A-05-12)',
    tabType: 'tenant'
  },
  {
    id: 'DOC-T004',
    name: 'Tenant - Lisa Wong (B-10-03)',
    type: 'folder',
    description: 'Documents for tenant Lisa Wong, Unit B-10-03',
    category: 'other',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-04-10'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T002'],
      users: []
    },
    permissions: {
      requiresAck: false
    },
    path: '/',
    tabType: 'tenant',
    fileCount: 4
  },
  {
    id: 'DOC-T005',
    name: 'Security Deposit Receipt.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 307200,
    fileUrl: '/documents/tenant-ahmad-deposit-receipt.pdf',
    description: 'Security deposit payment receipt',
    tags: ['deposit', 'receipt', 'payment'],
    category: 'financial',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T001'],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Tenant - Ahmad Rahman (A-05-12)',
    tabType: 'tenant'
  },
  {
    id: 'DOC-T006',
    name: 'Tenant Registration Form.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 409600,
    fileUrl: '/documents/tenant-ahmad-registration.pdf',
    description: 'Tenant registration form submitted to management',
    tags: ['registration', 'form', 'tenant'],
    category: 'forms',
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
    createdBy: MOCK_USERS.manager,
    updatedBy: MOCK_USERS.manager,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T001'],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Tenant - Ahmad Rahman (A-05-12)',
    tabType: 'tenant'
  },
  {
    id: 'DOC-T007',
    name: 'House Rules Acknowledgement.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 204800,
    fileUrl: '/documents/tenant-ahmad-house-rules-ack.pdf',
    description: 'Signed acknowledgement of house rules and by-laws',
    tags: ['acknowledgement', 'house rules', 'signed'],
    category: 'guidelines',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    createdBy: MOCK_USERS.admin1,
    updatedBy: MOCK_USERS.admin1,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T001'],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Tenant - Ahmad Rahman (A-05-12)',
    tabType: 'tenant'
  },
  {
    id: 'DOC-T008',
    name: 'Utility Transfer Authorization.pdf',
    type: 'file',
    fileType: 'pdf',
    fileSize: 358400,
    fileUrl: '/documents/tenant-lisa-utility-transfer.pdf',
    description: 'Authorization to transfer utility accounts to tenant name',
    tags: ['utility', 'transfer', 'authorization'],
    category: 'forms',
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-05'),
    createdBy: MOCK_USERS.admin2,
    updatedBy: MOCK_USERS.admin2,
    status: 'private',
    sharedTo: {
      units: [],
      tenants: ['T002'],
      users: []
    },
    permissions: {
      canDownload: true,
      requiresAck: false
    },
    path: '/Tenant - Lisa Wong (B-10-03)',
    tabType: 'tenant'
  }
];

// ===================================
// HELPER FUNCTIONS
// ===================================

export const getAllDocuments = (): DocumentItem[] => {
  return [
    ...MOCK_DOCUMENTS_GENERAL,
    ...MOCK_DOCUMENTS_UNIT,
    ...MOCK_DOCUMENTS_TENANT
  ];
};

export const getDocumentsByTab = (tab: 'general' | 'unit' | 'tenant'): DocumentItem[] => {
  return getAllDocuments().filter(doc => doc.tabType === tab);
};

export const getDocumentsByPath = (tab: 'general' | 'unit' | 'tenant', path: string): DocumentItem[] => {
  return getDocumentsByTab(tab).filter(doc => doc.path === path);
};

export const getCategoryById = (id: string): Category | undefined => {
  return DOCUMENT_CATEGORIES.find(cat => cat.id === id);
};

export const getCategoryOptions = (): SelectOption[] => {
  return DOCUMENT_CATEGORIES.map(cat => ({
    value: cat.id,
    label: cat.name
  }));
};

// ===================================
// UNIT & TENANT OPTIONS (for sharing)
// ===================================

export const UNIT_OPTIONS: SelectOption[] = [
  { value: 'U101', label: 'Unit 101' },
  { value: 'U102', label: 'Unit 102' },
  { value: 'U103', label: 'Unit 103' },
  { value: 'U104', label: 'Unit 104' },
  { value: 'U105', label: 'Unit 105' },
  { value: 'U106', label: 'Unit 106' }
];

export const TENANT_OPTIONS: SelectOption[] = [
  { value: 'T001', label: 'John Smith' },
  { value: 'T002', label: 'Jane Doe' },
  { value: 'T003', label: 'Robert Johnson' }
];

// ===================================
// UTILITY FUNCTIONS
// ===================================

export const formatFileSize = (bytes?: number): string => {
  if (!bytes) return '—';
  if (bytes < 1024) return bytes + ' B';
  else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  else return (bytes / 1048576).toFixed(1) + ' MB';
};

export const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDays / 365)} year${Math.floor(diffDays / 365) > 1 ? 's' : ''} ago`;
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};
