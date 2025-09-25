import {
  Building2,
  HardHat,
  ClipboardList,
  Trophy,
  CalendarDays,
  AlertTriangle,
  MessageSquare,
  UserCog,
  FileBarChart,
  Settings,
} from "lucide-react";
// Enhanced core modules comprehensive data
export const coreModulesData = {
  building: {
    totalBuildings: 24,
    completedProfiles: 21,
    totalBlocks: 8,
    totalZones: 156,
    completionRate: 87,
    pendingUpdates: 3,
    icon: Building2,
    color: "var(--icon-gradient-2)",
    bgColor: "bg-module-building",
  },
  developer: {
    totalKeys: 245,
    pendingKeys: 12,
    activeDefects: 8,
    resolvedDefects: 142,
    scheduledAppointments: 15,
    completedHandovers: 142,
    icon: HardHat,
    color: "var(--icon-gradient-3)",
    bgColor: "bg-module-developer",
  },
  management: {
    totalDocuments: 156,
    activeDocuments: 45,
    pendingApprovals: 7,
    contactUpdates: 3,
    activePollsCount: 2,
    meetingsScheduled: 4,
    icon: ClipboardList,
    color: "var(--icon-gradient-4)",
    bgColor: "bg-module-management",
  },
  facility: {
    totalFacilities: 18,
    activeBookings: 23,
    pendingBookings: 5,
    utilizationRate: 78,
    monthlyBookings: 145,
    cancelledBookings: 3,
    icon: Trophy,
    color: "var(--icon-gradient-5)",
    bgColor: "bg-module-facility",
  },
  event: {
    totalEvents: 45,
    upcomingEvents: 6,
    activeEvents: 2,
    monthlyEvents: 12,
    attendanceRate: 85,
    registrations: 234,
    icon: CalendarDays,
    color: "var(--icon-gradient-6)",
    bgColor: "bg-module-event",
  },
  emergency: {
    emergencyContacts: 156,
    rollCallCompleted: 94,
    activePanicAlerts: 0,
    responseTime: 3.2,
    drillsCompleted: 4,
    systemHealth: 99,
    icon: AlertTriangle,
    color: "var(--icon-gradient-7)",
    bgColor: "bg-module-emergency",
  },
  community: {
    totalFeedback: 89,
    activeFeedback: 18,
    openDiscussions: 7,
    resolutionRate: 89,
    satisfactionScore: 4.2,
    activeMembers: 234,
    icon: MessageSquare,
    color: "var(--icon-gradient-8)",
    bgColor: "bg-module-community",
  },
  role: {
    totalUsers: 45,
    adminUsers: 8,
    securityPersonnel: 12,
    committeeMembers: 15,
    activeRoles: 35,
    recentLogins: 28,
    icon: UserCog,
    color: "var(--icon-gradient-9)",
    bgColor: "bg-module-role",
  },
  reports: {
    totalReports: 234,
    generalReports: 156,
    auditReports: 23,
    securityReports: 45,
    monthlyGenerated: 89,
    pendingReviews: 12,
    icon: FileBarChart,
    color: "var(--icon-gradient-10)",
    bgColor: "bg-module-reports",
  },
  settings: {
    moduleConfigs: 10,
    completedConfigs: 8,
    holidayDates: 24,
    greetingMessages: 5,
    systemHealth: 98,
    lastUpdate: "2 hours ago",
    icon: Settings,
    color: "var(--icon-gradient-11)",
    bgColor: "bg-module-settings",
  },
};

// Account-related metrics for the dashboard
export const accountMetrics = {
  totalUnits: 1247,
  occupancyRate: 87.5,
  activationRate: 52.3,
  defaulterCount: 23,
  monthlyRevenue: 284500,
  collectionRate: 94.2,
  userEngagement: 78.9,
};

// Building Management Data
export const buildingData = {
  totalBlocks: 8,
  totalUnits: 1247,
  totalUsers: 892,
  totalActivated: 654,
  activationTrend: [
    { month: "Jan", activations: 45 },
    { month: "Feb", activations: 52 },
    { month: "Mar", activations: 48 },
    { month: "Apr", activations: 61 },
    { month: "May", activations: 58 },
    { month: "Jun", activations: 65 },
  ],
};

// Pending Tasks Data
export const pendingTasks = [
  {
    id: 1,
    module: "Building",
    subject: "Complete Building Profile - Block D",
    severity: "high",
  },
  {
    id: 2,
    module: "Management",
    subject: "Approve Committee Minutes",
    severity: "medium",
  },
  {
    id: 3,
    module: "Emergency",
    subject: "Update Response Protocols",
    severity: "high",
  },
  {
    id: 4,
    module: "Developer",
    subject: "Review Defect Report #DR-2024-089",
    severity: "medium",
  },
  {
    id: 5,
    module: "Facility",
    subject: "Resolve Booking Conflict",
    severity: "low",
  },
  {
    id: 6,
    module: "Community",
    subject: "Respond to Feedback #FB-456",
    severity: "medium",
  },
  {
    id: 7,
    module: "Event",
    subject: "Finalize Event Registration",
    severity: "high",
  },
  {
    id: 8,
    module: "Reports",
    subject: "Generate Monthly Security Report",
    severity: "medium",
  },
  {
    id: 9,
    module: "Role",
    subject: "Update Admin User Permissions",
    severity: "high",
  },
  {
    id: 10,
    module: "Settings",
    subject: "Configure Holiday Calendar",
    severity: "low",
  },
];

// Community Activity Data
export const communityData = {
  activeFeedback: 18,
  feedbackClosed: 45,
  activeDiscussion: 7,
  pendingReplies: 12,
  feedbackTrend: [
    { month: "Jan", received: 12, closed: 15 },
    { month: "Feb", received: 18, closed: 14 },
    { month: "Mar", received: 22, closed: 19 },
    { month: "Apr", received: 16, closed: 18 },
    { month: "May", received: 25, closed: 22 },
    { month: "Jun", received: 19, closed: 17 },
  ],
};

// Management Data
export const managementData = {
  recentNotices: [
    {
      id: 1,
      title: "Annual General Meeting Notice",
      date: "2024-06-15",
      type: "Meeting",
    },
    {
      id: 3,
      title: "Committee Election Results",
      date: "2024-06-10",
      type: "Election",
    },
  ],
  pendingForms: 7,
  pollingResults: [
    {
      topic: "Playground Renovation",
      votes: 89,
      percentage: 73,
    },
    {
      topic: "Security System Upgrade",
      votes: 67,
      percentage: 85,
    },
  ],
};

// Facility Data
export const facilityData = {
  utilizationRate: 78,
  activeBookings: [
    {
      facility: "Function Hall",
      time: "2:00 PM - 6:00 PM",
      date: "Today",
    },
    {
      facility: "Swimming Pool",
      time: "9:00 AM - 11:00 AM",
      date: "Tomorrow",
    },
    {
      facility: "Tennis Court",
      time: "7:00 PM - 9:00 PM",
      date: "Today",
    },
  ],
  pendingBookings: 5,
  monthlyBookings: 145,
};

// Event Data
export const eventData = {
  upcomingEvents: [
    {
      id: 2,
      title: "Safety Workshop",
      date: "2024-06-25",
      time: "2:00 PM",
      location: "Meeting Room A",
      attendees: 23,
      capacity: 30,
      status: "confirmed",
    },
  ],
  pastEvents: [
    {
      id: 3,
      title: "Monthly Committee Meeting",
      date: "2024-06-05",
      attendees: 12,
    },
    {
      id: 4,
      title: "Fire Drill Exercise",
      date: "2024-05-28",
      attendees: 156,
    },
    {
      id: 5,
      title: "Residents Gathering",
      date: "2024-05-15",
      attendees: 89,
    },
  ],
};

// Developer Portal Data
export const developerData = {
  ongoingDefects: 8,
  ticketsClosed: 142,
  pendingHandover: 3,
  upcomingAppointments: 15,
};

// Emergency Data
export const emergencyData = {
  lastRollCall: {
    date: "2024-06-10",
    time: "10:30 AM",
    type: "Fire Drill",
    totalResidents: 1247,
    participated: 1172,
    responseTime: "3.2 minutes",
    status: "Completed",
    absenteeCount: 75,
    wardenReports:
      "All blocks evacuated successfully. Minor delays in Block C due to elevator maintenance.",
    nextScheduled: "2024-09-10",
  },
};

