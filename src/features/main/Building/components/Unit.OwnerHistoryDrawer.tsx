import {
  ChevronDown,
  ChevronUp,
  Clock,
  History,
  X
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Switch } from "../../../../components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../../../components/ui/tooltip";

interface UnitOwnerHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  unitName?: string;
}

export function UnitOwnerHistoryDrawer({
  isOpen,
  onClose,
  unitName = "A-01-01",
}: UnitOwnerHistoryDrawerProps) {
  const [hasHistory, setHasHistory] = useState(false);
  const [expandedRecords, setExpandedRecords] = useState<
    number[]
  >([]);

  // Mock owner history data with multiple owners per period
  const ownerHistory = [
    {
      id: 1,
      primaryOwner: {
        name: "John Smith",
        avatar: "JS",
        email: "john.smith@email.com",
      },
      coOwners: [
        {
          name: "Jane Smith",
          avatar: "JS",
          email: "jane.smith@email.com",
        },
      ],
      startDate: "01/03/2024",
      endDate: "Current",
      duration: "10 months",
      status: "Active Owner",
      type: "Owner",
      ownershipType: "Individual",
      transferType: "Full Transfer",
    },
    {
      id: 2,
      primaryOwner: {
        name: "Sarah Johnson",
        avatar: "SJ",
        email: "sarah.johnson@email.com",
      },
      coOwners: [
        {
          name: "David Johnson",
          avatar: "DJ",
          email: "david.johnson@email.com",
        },
        {
          name: "Emily Johnson",
          avatar: "EJ",
          email: "emily.johnson@email.com",
        },
        {
          name: "Robert Johnson",
          avatar: "RJ",
          email: "robert.johnson@email.com",
        },
      ],
      startDate: "15/08/2022",
      endDate: "28/02/2024",
      duration: "1 year 6 months",
      status: "Previous Owner",
      type: "Owner",
      ownershipType: "Individual",
      transferType: "Full Transfer",
    },
    {
      id: 3,
      primaryOwner: {
        name: "Michael Chen",
        avatar: "MC",
        email: "michael.chen@email.com",
      },
      coOwners: [
        {
          name: "Lisa Chen",
          avatar: "LC",
          email: "lisa.chen@email.com",
        },
      ],
      startDate: "22/01/2021",
      endDate: "10/08/2022",
      duration: "1 year 7 months",
      status: "Previous Owner",
      type: "Owner",
      ownershipType: "Company",
      transferType: "Full Transfer",
    },
    {
      id: 4,
      primaryOwner: {
        name: "Developer",
        avatar: "D",
        email: "developer@company.com",
      },
      coOwners: [],
      startDate: "01/01/2020",
      endDate: "15/01/2021",
      duration: "1 year",
      status: "Initial",
      type: "Unsold",
      ownershipType: "Company",
      transferType: "New Ownership",
    },
  ];

  const toggleRecordExpansion = (recordId: number) => {
    setExpandedRecords((prev) =>
      prev.includes(recordId)
        ? prev.filter((id) => id !== recordId)
        : [...prev, recordId],
    );
  };

  const handleExportHistory = () => {
    // Mock export functionality
    console.log(`Exporting history for unit ${unitName}`);
    // In real app, this would trigger a download of history data
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-black/55 z-[9998] transition-all duration-300 ease-out"
          onClick={onClose}
        />
      )}

      {/* Unit History Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col w-[55%] max-w-[55%] rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${isOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0"
          }`}
        style={{
          width: "55%",
          maxWidth: "55%",
        }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 text-left">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                  <History className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-[#2B7FFF] mr-4">
                  Owner History
                </h3>
                <Switch
                  id="history-toggle"
                  checked={hasHistory}
                  onCheckedChange={setHasHistory}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                {hasHistory
                  ? `View comprehensive activity history and timeline for unit ${unitName}.`
                  : "Enable to view unit history and ownership timeline."}
              </p>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 ml-4 text-gray-500 transition-all duration-200 rounded-md hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-white sidebar-scroll">
          {hasHistory ? (
            <div className="space-y-6">
              {/* Timeline Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200/50">
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Ownership Timeline
                  </h4>
                  <p className="text-sm text-gray-600">
                    Chronological history of unit ownership
                  </p>
                </div>
                <div className="text-sm text-gray-500">
                  {ownerHistory.length} records
                </div>
              </div>

              {/* Timeline Items */}
              <div className="relative">
                {/* Vertical Timeline Line */}
                <div className="absolute w-px bg-gray-200 left-3 top-6 bottom-6"></div>

                {ownerHistory.map((record, index) => {
                  const hasMultipleOwners =
                    record.coOwners.length > 0;
                  const isExpanded = expandedRecords.includes(
                    record.id,
                  );
                  const totalOwners =
                    1 + record.coOwners.length;
                  const isCurrentOwner = index === 0;
                  const isInitialRecord =
                    record.status === "Initial";

                  // Determine marker label
                  let markerLabel = "";
                  if (isInitialRecord) {
                    markerLabel = "D";
                  } else {
                    markerLabel = (
                      ownerHistory.length -
                      index -
                      1
                    ).toString();
                  }

                  return (
                    <div
                      key={record.id}
                      className={`relative flex items-start space-x-4 ${index < ownerHistory.length - 1 ? "pb-8" : ""}`}
                    >
                      {/* Timeline Marker */}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="relative z-10 flex-shrink-0">
                            <div
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-semibold cursor-pointer transition-all hover:scale-110 ${isCurrentOwner
                                ? "bg-[#2B7FFF] border-[#2B7FFF] text-white shadow-lg"
                                : isInitialRecord
                                  ? "bg-gray-400 border-gray-400 text-white"
                                  : "bg-white border-gray-300 text-gray-600 hover:border-[#2B7FFF]"
                                }`}
                            >
                              {markerLabel}
                            </div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent
                          side="left"
                          sideOffset={12}
                        >
                          <div className="text-center">
                            <div className="font-medium">
                              {record.primaryOwner.name}
                            </div>
                            <div className="text-xs opacity-90">
                              {record.startDate}
                            </div>
                            <div className="text-xs opacity-90">
                              {record.status}
                            </div>
                          </div>
                        </TooltipContent>
                      </Tooltip>

                      {/* Card Content */}
                      <div
                        className={`flex-1 rounded-lg border transition-all duration-200 ${isCurrentOwner
                          ? "bg-[#2B7FFF]/5 border-[#2B7FFF]/20 shadow-sm"
                          : "bg-white border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        <div className="p-3">
                          {/* Header with owner name, status, and co-owners */}
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center flex-1 space-x-2">
                              <h5 className="font-semibold text-gray-900">
                                {record.primaryOwner.name}
                              </h5>
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${record.status ===
                                  "Active Owner"
                                  ? "bg-green-100 text-green-800"
                                  : record.status ===
                                    "Previous Owner"
                                    ? "bg-gray-100 text-gray-800"
                                    : "bg-blue-100 text-blue-800"
                                  }`}
                              >
                                {record.status}
                              </span>
                              {hasMultipleOwners && (
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                  +{record.coOwners.length}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center text-xs text-gray-600">
                              <Clock className="w-3 h-3 mr-1" />
                              <span>{record.duration}</span>
                            </div>
                          </div>

                          {/* Dates */}
                          <div className="mb-2 text-xs text-gray-600">
                            <span className="font-medium">
                              {record.startDate}
                            </span>
                            <span className="mx-2">→</span>
                            <span className="font-medium">
                              {record.endDate}
                            </span>
                          </div>

                          {/* Occupancy, Ownership and Transfer Type */}
                          {(record.type ||
                            record.ownershipType ||
                            record.transferType) && (
                              <div
                                className={`pt-2 border-t ${isCurrentOwner
                                  ? "border-[#2B7FFF]/15"
                                  : "border-gray-100"
                                  }`}
                              >
                                <div className="flex items-center justify-between text-xs">
                                  {record.ownershipType && (
                                    <div className="flex items-center space-x-1">
                                      <span className="text-gray-500">
                                        Owner Type:
                                      </span>
                                      <span
                                        className={`font-medium ${record.ownershipType ===
                                          "Individual"
                                          ? "text-purple-600"
                                          : "text-orange-600"
                                          }`}
                                      >
                                        {record.ownershipType}
                                      </span>
                                    </div>
                                  )}
                                  {record.type && (
                                    <div className="flex items-center space-x-1">
                                      <span className="text-gray-500">
                                        Occupancy Type:
                                      </span>
                                      <span
                                        className={`font-medium ${record.type === "Owner"
                                          ? "text-[#2B7FFF]"
                                          : "text-gray-600"
                                          }`}
                                      >
                                        {record.type}
                                      </span>
                                    </div>
                                  )}
                                  {record.transferType &&
                                    !isInitialRecord && (
                                      <div className="flex items-center space-x-1">
                                        <span className="text-gray-500">
                                          Transfer:
                                        </span>
                                        <span
                                          className={`font-medium ${record.transferType ===
                                            "Full Transfer"
                                            ? "text-green-600"
                                            : "text-blue-600"
                                            }`}
                                        >
                                          {record.transferType}
                                        </span>
                                      </div>
                                    )}
                                </div>
                              </div>
                            )}

                          {/* Expand/Collapse Button */}
                          {hasMultipleOwners && (
                            <div
                              className={`mt-2 pt-2 border-t ${isCurrentOwner
                                ? "border-[#2B7FFF]/15"
                                : "border-gray-100"
                                }`}
                            >
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  toggleRecordExpansion(
                                    record.id,
                                  )
                                }
                                className="h-auto p-0 text-[#2B7FFF] hover:text-[#2B7FFF]/80 font-medium text-xs"
                              >
                                <span className="mr-1">
                                  {isExpanded
                                    ? "Show less"
                                    : `View all ${totalOwners} owners`}
                                </span>
                                {isExpanded ? (
                                  <ChevronUp className="w-3 h-3" />
                                ) : (
                                  <ChevronDown className="w-3 h-3" />
                                )}
                              </Button>
                            </div>
                          )}
                        </div>

                        {/* Expanded Co-owners Section */}
                        {hasMultipleOwners && (
                          <div
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${isExpanded
                              ? "max-h-96 opacity-100"
                              : "max-h-0 opacity-0"
                              }`}
                          >
                            <div className="px-4 pb-4">
                              <div className="p-3 space-y-3 rounded-lg bg-gray-50/50">
                                <h6 className="text-xs font-medium tracking-wide text-gray-700 uppercase">
                                  Co-Owners (
                                  {record.coOwners.length})
                                </h6>
                                <div className="space-y-2">
                                  {record.coOwners.map(
                                    (coOwner, coIndex) => (
                                      <div
                                        key={coIndex}
                                        className="flex items-center p-2 space-x-3 bg-white rounded-lg"
                                      >
                                        <div className="w-8 h-8 rounded-full bg-[#2B7FFF] flex items-center justify-center">
                                          <span className="text-xs font-medium text-white">
                                            {coOwner.avatar}
                                          </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <p className="text-sm font-medium text-gray-900 truncate">
                                            {coOwner.name}
                                          </p>
                                          <p className="text-xs text-gray-500 truncate">
                                            {coOwner.email}
                                          </p>
                                        </div>
                                      </div>
                                    ),
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              <div className="max-w-sm text-center">
                <h4 className="mb-2 text-lg font-semibold text-gray-800">
                  No History Found
                </h4>
                <p className="text-sm leading-relaxed text-gray-600">
                  No activity recorded yet. History will appear
                  here once activities are logged.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Action Buttons */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl shrink-0">
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="px-6 py-2 transition-all duration-200 bg-white border-gray-300 rounded-lg text-slate-600 hover:bg-slate-50"
            >
              Close
            </Button>
            <Button
              onClick={handleExportHistory}
              disabled={!hasHistory}
              className="px-6 py-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90 transition-all duration-200 rounded-lg disabled:opacity-75 disabled:cursor-not-allowed"
            >
              Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}