export const UnitShowPage = {
  unitId: 'A-12-05',
  unitName: 'A-12-05',
  property: 'Pavilion Residences',
  site: 'Pavilion Residences KL',
  level: '12',
  type: 'Residential',
  unitType: 'Type A - 3 Bedroom',
  status: 'Occupied',
  occupancyStatus: 'owner',
  floorPlan: 'Type A',
  builtUp: '1,250 sq ft',
  unitSize: '1,250 sq ft',
  bedrooms: 3,
  bathrooms: 2,
  balcony: 1,
  parking: 1,
  costCenter: 'CC-001',
  description: 'Modern 3-bedroom unit with city view and premium fittings.',
  tags: ['Premium', 'City View', '3BR', 'Furnished'],
  totalUsers: 4,
  accessoryParcel: 2,
  vehicles: 1,
  openInquiries: 0,
  
  // Unit photos for the gallery
  unitPhotos: [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
      title: 'Living Room',
      fileName: 'A-12-05_Living_Room.jpg',
      description: 'Spacious living area with modern furnishing'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      title: 'Master Bedroom',
      fileName: 'A-12-05_Master_Bedroom.jpg',
      description: 'Large master bedroom with en-suite bathroom'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=800&h=600&fit=crop',
      title: 'Kitchen',
      fileName: 'A-12-05_Kitchen.jpg',
      description: 'Modern kitchen with premium appliances'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=600&fit=crop',
      title: 'Bathroom',
      fileName: 'A-12-05_Bathroom.jpg',
      description: 'Designer bathroom with premium fixtures'
    }
  ],

  // Photos for the gallery (legacy support)
  photos: [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
      title: 'Living Room',
      description: 'Spacious living area with modern furnishing'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      title: 'Master Bedroom',
      description: 'Large master bedroom with en-suite bathroom'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=800&h=600&fit=crop',
      title: 'Kitchen',
      description: 'Modern kitchen with premium appliances'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=600&fit=crop',
      title: 'Bathroom',
      description: 'Designer bathroom with premium fixtures'
    }
  ],

  // Floor plan images
  floorPlans: [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop',
      title: 'Floor Plan - Level 12',
      fileName: 'A-12-05_Floor_Plan.pdf',
      description: 'Unit layout and dimensions'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop',
      title: '3D Floor Plan',
      fileName: 'A-12-05_3D_Floor_Plan.pdf',
      description: '3D visualization of unit layout'
    }
  ],

  // Owner information
  owner: {
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '+60 12-345 6789',
    emergencyContact: '+60 12-987 6543',
    moveInDate: '15/01/2023',
    leaseExpiry: null, // Owner doesn't have lease expiry
    documents: ['Ownership Certificate', 'Property Tax Receipt']
  },

  // Owners array (new structure)
  owners: [
    {
      id: 1,
      name: 'Sarah Chen',
      email: 'sarah.chen@email.com',
      phone: '+60 12-345 6789',
      relationship: 'Primary Owner',
      moveInDate: '15/01/2023',
      status: 'Active'
    }
  ],

  // Occupants data
  occupants: [
    {
      id: 1,
      name: 'Sarah Chen',
      type: 'Unit Owner',
      relationship: 'Primary Owner',
      phone: '+60 12-345 6789',
      email: 'sarah.chen@email.com',
      moveInDate: '15/01/2023',
      status: 'Active',
      emergencyContact: '+60 12-987 6543',
      documents: ['IC Copy', 'Ownership Certificate']
    },
    {
      id: 2,
      name: 'Michael Chen',
      type: 'Unit Member',
      relationship: 'Spouse',
      phone: '+60 12-456 7890',
      email: 'michael.chen@email.com',
      moveInDate: '15/01/2023',
      status: 'Active',
      emergencyContact: '+60 12-987 6543',
      documents: ['IC Copy', 'Marriage Certificate']
    },
    {
      id: 3,
      name: 'Emma Chen',
      type: 'Unit Member',
      relationship: 'Daughter',
      phone: '+60 12-567 8901',
      email: 'emma.chen@email.com',
      moveInDate: '15/01/2023',
      status: 'Active',
      emergencyContact: '+60 12-345 6789',
      documents: ['IC Copy', 'Birth Certificate']
    },
    {
      id: 4,
      name: 'Amy Wong',
      type: 'Tenant',
      relationship: 'Tenant',
      phone: '+60 12-678 9012',
      email: 'amy.wong@email.com',
      moveInDate: '01/03/2024',
      status: 'Active',
      emergencyContact: '+60 12-789 0123',
      documents: ['IC Copy', 'Lease Agreement']
    }
  ],

  // Intercom numbers
  intercomNumbers: [
    {
      id: 1,
      number: '12345678',
      personName: 'Sarah Chen',
      personType: 'Owner',
      status: 'Active',
      notes: 'Primary contact for unit owner',
      isVisible: true,
      sequence: 1
    },
    {
      id: 2,
      number: '12456789',
      personName: 'Michael Chen',
      personType: 'Unit Member',
      status: 'Active',
      notes: 'Spouse contact number',
      isVisible: true,
      sequence: 2
    },
    {
      id: 3,
      number: '12567890',
      personName: 'Emma Chen', 
      personType: 'Unit Member',
      status: 'Active',
      notes: 'Daughter contact for emergencies',
      isVisible: false,
      sequence: 3
    }
  ],

  // Financial information
  financial: {
    monthlyMaintenance: 450.00,
    lastPaymentDate: '01/03/2024',
    paymentStatus: 'Paid',
    outstanding: 0.00,
    securityDeposit: 1350.00,
    utilityDeposit: 200.00
  },

  // Facilities access
  facilities: {
    pool: true,
    gym: true,
    parking: true,
    clubhouse: true,
    tennis: false,
    bbq: true
  },

  // Recent activity
  recentActivity: [
    {
      id: 1,
      type: 'payment',
      description: 'Maintenance fee payment received',
      date: '01/03/2024',
      time: '14:30',
      user: 'System'
    },
    {
      id: 2,
      type: 'maintenance',
      description: 'Air conditioning service completed',
      date: '28/02/2024',
      time: '11:15',
      user: 'Maintenance Team'
    },
    {
      id: 3,
      type: 'visitor',
      description: 'Visitor registration - John Doe',
      date: '25/02/2024',
      time: '16:45',
      user: 'Security'
    }
  ]
};

// Additional mock data for various components
export const mockOwnerHistory = [
  {
    id: 1,
    ownerName: 'Robert Tan',
    period: '01/01/2020 - 14/01/2023',
    duration: '3 years 13 days',
    transferReason: 'Sale to current owner',
    documents: ['Sale & Purchase Agreement', 'Transfer Documents']
  },
  {
    id: 2,
    ownerName: 'ABC Development Sdn Bhd',
    period: '15/03/2018 - 31/12/2019',
    duration: '1 year 9 months',
    transferReason: 'Sale to individual buyer',
    documents: ['Original Title', 'Developer Transfer']
  }
];

export const mockVisitorLogs = [
  {
    id: 1,
    visitorName: 'John Doe',
    purpose: 'Personal Visit',
    checkIn: '25/02/2024 16:45',
    checkOut: '25/02/2024 19:30',
    registeredBy: 'Sarah Chen',
    status: 'Completed'
  },
  {
    id: 2,
    visitorName: 'ABC Delivery Service',
    purpose: 'Package Delivery',
    checkIn: '24/02/2024 14:20',
    checkOut: '24/02/2024 14:35',
    registeredBy: 'Security',
    status: 'Completed'
  }
];