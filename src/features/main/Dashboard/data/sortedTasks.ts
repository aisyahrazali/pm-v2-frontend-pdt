// Pending Tasks Data
const pendingTasks = [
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
export const sortedTasks = [...pendingTasks].sort((a, b) => {
    const severityOrder = { high: 0, medium: 1, low: 2 };
    return (
      severityOrder[a.severity as keyof typeof severityOrder] -
      severityOrder[b.severity as keyof typeof severityOrder]
    );
  });


  export const getSeverityBorderColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-l-red-500";
      case "medium":
        return "border-l-yellow-500";
      case "low":
        return "border-l-green-500";
      default:
        return "border-l-gray-500";
    }
  };