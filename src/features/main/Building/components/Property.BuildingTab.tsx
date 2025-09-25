import { ChevronDown } from "lucide-react";
import React, { useCallback, useMemo, useState, useTransition } from "react";
import { Button } from "../../../../components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../../../components/ui/tooltip";
import type { Property } from "../pages/Property.listPage";

interface PropertyBuildingTabProps {
  property: Property;
}

interface HeatmapMode {
  id: string;
  label: string;
  description: string;
  type: "categorical" | "continuous" | "indexed";
}

interface Module {
  id: string;
  label: string;
  description: string;
  color: string;
  bgColor: string;
}

const modules: Module[] = [
  {
    id: "building",
    label: "Building",
    description: "Building infrastructure and units",
    color: "#3b82f6",
    bgColor: "#eff6ff",
  },
  {
    id: "tenant",
    label: "Tenant",
    description: "Tenant and occupancy management",
    color: "#ec4899",
    bgColor: "#fdf2f8",
  },
];

const heatmapModes: HeatmapMode[] = [
  {
    id: "occupancy-status",
    label: "Occupancy Status",
    description: "Current occupancy status of units",
    type: "categorical",
  },
  {
    id: "account-status",
    label: "Account Status",
    description: "Active, pending, and defaulter accounts",
    type: "categorical",
  },
  {
    id: "occupancy-density",
    label: "Occupancy Density",
    description: "Number of occupants per unit",
    type: "continuous",
  },
];

// Facility heatmap modes
const facilityHeatmapModes: HeatmapMode[] = [
  {
    id: "booking-density-per-unit",
    label: "Booking Density per Unit",
    description: "Total facility bookings ÷ units on floor",
    type: "continuous",
  },
  {
    id: "unique-units-using-facilities",
    label: "Unique Units Using Facilities",
    description:
      "% of units on floor that made at least one booking in selected period",
    type: "continuous",
  },
  {
    id: "repeat-user-concentration",
    label: "Repeat User Concentration",
    description:
      "% of total bookings coming from repeat users on that floor",
    type: "continuous",
  },
  {
    id: "no-show-rate-per-unit",
    label: "No-Show Rate per Unit",
    description: "% of bookings where the unit did not attend",
    type: "continuous",
  },
];

// Tenant heatmap modes
const tenantHeatmapModes: HeatmapMode[] = [
  {
    id: "occupancy-type-mix",
    label: "Occupancy Type Mix",
    description: "Different types of tenant occupancy",
    type: "categorical",
  },
  {
    id: "arrears-concentration",
    label: "Arrears Concentration",
    description: "Payment delay relative to baseline",
    type: "indexed",
  },
  {
    id: "tenant-turnover-rate",
    label: "Tenant Turnover Rate",
    description: "Frequency of tenant changes",
    type: "continuous",
  },
  {
    id: "lease-expiry-density",
    label: "Lease Expiry Density",
    description: "Concentration of upcoming lease expirations",
    type: "continuous",
  },
];

// Maintenance heatmap modes
const maintenanceHeatmapModes: HeatmapMode[] = [
  {
    id: "open-requests-density",
    label: "Open Requests Density",
    description: "Number of active maintenance requests",
    type: "continuous",
  },
  {
    id: "sla-breach-hotspots",
    label: "SLA Breach Hotspots",
    description:
      "Areas with service level agreement violations",
    type: "continuous",
  },
  {
    id: "priority-weighted-requests",
    label: "Priority-Weighted Requests",
    description: "Request priority relative to baseline",
    type: "indexed",
  },
  {
    id: "repeat-issue-areas",
    label: "Repeat Issue Areas",
    description: "Frequency of recurring maintenance issues",
    type: "continuous",
  },
];

// Base occupancy types with original colors
const baseOccupancyTypes = [
  {
    type: "Unsold",
    color: "#f1f5f9",
    textColor: "#334155",
  },
  {
    type: "Vacant",
    color: "#fef3c7",
    textColor: "#b45309",
  },
  {
    type: "Non-Member",
    color: "#FFCBE3",
    textColor: "#be185d",
  },
  {
    type: "Owner",
    color: "#bbf7d0",
    textColor: "#065f46",
  },
  {
    type: "Rental",
    color: "#bfdbfe",
    textColor: "#1e40af",
  },
];

// Unit type options
const unitTypeOptions = [
  {
    type: "Studio",
    color: "#fef3c7",
    textColor: "#b45309",
  },
  {
    type: "1BR",
    color: "#bbf7d0",
    textColor: "#065f46",
  },
  {
    type: "2BR",
    color: "#bfdbfe",
    textColor: "#1e40af",
  },
  {
    type: "3BR",
    color: "#e0e7ff",
    textColor: "#4338ca",
  },
  {
    type: "Penthouse",
    color: "#fdf2f8",
    textColor: "#be185d",
  },
];

// Account status types (categorical)
const accountStatusTypes = [
  {
    type: "Active",
    color: "#bbf7d0",
    textColor: "#065f46",
    count: 0,
  },
  {
    type: "Pending",
    color: "#fef3c7",
    textColor: "#b45309",
    count: 0,
  },
  {
    type: "Defaulter",
    color: "#fecaca",
    textColor: "#dc2626",
    count: 0,
  },
];

// Tenant occupancy types (categorical)
const tenantOccupancyTypes = [
  {
    type: "Long-term Tenant",
    color: "#bbf7d0",
    textColor: "#065f46",
    count: 0,
  },
  {
    type: "Short-term Rental",
    color: "#bfdbfe",
    textColor: "#1e40af",
    count: 0,
  },
  {
    type: "Corporate Lease",
    color: "#e0e7ff",
    textColor: "#4338ca",
    count: 0,
  },
  {
    type: "Sublease",
    color: "#fef3c7",
    textColor: "#b45309",
    count: 0,
  },
  {
    type: "Vacant - Available",
    color: "#f1f5f9",
    textColor: "#334155",
    count: 0,
  },
];

const getOccupancyTypes = (totalUnits: number) => {
  return baseOccupancyTypes.map((type) => ({
    ...type,
    count: getTypeCount(type.type, totalUnits),
  }));
};

const getAccountStatusTypes = (totalUnits: number) => {
  return accountStatusTypes.map((type) => ({
    ...type,
    count: getAccountStatusCount(type.type, totalUnits),
  }));
};

const getTenantOccupancyTypes = (totalUnits: number) => {
  return tenantOccupancyTypes.map((type) => ({
    ...type,
    count: Math.floor(totalUnits * 0.2),
  }));
};

function getTypeCount(
  type: string,
  totalUnits: number,
): number {
  const percentages: Record<string, number> = {
    Unsold: 0.188,
    Vacant: 0.117,
    "Non-Member": 0.217,
    Owner: 0.371,
    Rental: 0.107,
  };
  return Math.round(totalUnits * (percentages[type] || 0));
}

function getAccountStatusCount(
  type: string,
  totalUnits: number,
): number {
  const percentages: Record<string, number> = {
    Active: 0.78, // 78% active accounts
    Pending: 0.15, // 15% pending
    Defaulter: 0.07, // 7% defaulters
  };
  return Math.round(totalUnits * (percentages[type] || 0));
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateFloorUnits(
  floorNumber: number,
  unitsPerFloor: number,
  _totalFloors: number, // Renamed with underscore to indicate unused
  selectedTypes: Set<string>,
  heatmapMode: string,
) {
  const units = [];

  for (let i = 1; i <= unitsPerFloor; i++) {
    const unitNumber = `${floorNumber.toString().padStart(2, "0")}-${i.toString().padStart(2, "0")}`;

    const seed = floorNumber * 1000 + i;
    // const rand = seededRandom(seed); // Variable not used - commented out

    // Generate unit data based on heatmap mode
    const unitData = generateUnitData(
      seed,
      floorNumber,
      heatmapMode,
    );

    // Get color and type based on heatmap mode
    const { color, textColor, type, value } =
      getHeatmapModeData(heatmapMode, unitData, selectedTypes);

    units.push({
      unitNumber,
      floor: floorNumber,
      unitIndex: i,
      type,
      color,
      textColor,
      value,
      className: "hover:shadow-lg",
      ...unitData,
    });
  }

  return units;
}

function generateUnitData(
  seed: number,
  _floor: number, // Renamed with underscore to indicate unused
  _heatmapMode: string, // Renamed with underscore to indicate unused
) {
  const rand = seededRandom(seed);

  // Generate occupancy type
  let occupancyType;
  if (rand < 0.188) occupancyType = "Unsold";
  else if (rand < 0.305) occupancyType = "Vacant";
  else if (rand < 0.522) occupancyType = "Non-Member";
  else if (rand < 0.893) occupancyType = "Owner";
  else occupancyType = "Rental";

  // Unit type
  const unitTypes = [
    "Studio",
    "1BR",
    "2BR",
    "3BR",
    "Penthouse",
  ];
  const unitTypeIndex = Math.floor(
    seededRandom(seed + 10) * unitTypes.length,
  );
  const unitType = unitTypes[unitTypeIndex];

  // Occupancy density (1-6 people)
  const occupancyDensity =
    Math.floor(seededRandom(seed + 20) * 6) + 1;

  // Maintenance load (0-5 requests)
  const maintenanceLoad = Math.floor(
    seededRandom(seed + 30) * 6,
  );

  // Generate tenant occupancy type
  let tenantOccupancyType;
  if (seededRandom(seed + 40) < 0.4)
    tenantOccupancyType = "Long-term Tenant";
  else if (seededRandom(seed + 41) < 0.65)
    tenantOccupancyType = "Short-term Rental";
  else if (seededRandom(seed + 42) < 0.8)
    tenantOccupancyType = "Corporate Lease";
  else if (seededRandom(seed + 43) < 0.92)
    tenantOccupancyType = "Sublease";
  else tenantOccupancyType = "Vacant - Available";

  // Facility-specific data
  const bookingDensity = Math.floor(
    seededRandom(seed + 50) * 16,
  );
  const uniqueUnitsUsage = Math.floor(
    seededRandom(seed + 51) * 101,
  );
  const repeatUserConcentration = Math.floor(
    seededRandom(seed + 52) * 81,
  );
  const noShowRate = Math.floor(seededRandom(seed + 53) * 41);

  // Tenant-specific data
  const arrears = (seededRandom(seed + 54) - 0.5) * 200;
  const turnoverRate = Math.floor(seededRandom(seed + 55) * 5);
  const leaseExpiry =
    Math.floor(seededRandom(seed + 56) * 24) + 1;

  // Maintenance-specific data
  const openRequests = Math.floor(seededRandom(seed + 57) * 9);
  const slaBreaches = Math.floor(seededRandom(seed + 58) * 6);
  const priorityWeight = (seededRandom(seed + 59) - 0.5) * 200;
  const repeatIssues = Math.floor(seededRandom(seed + 60) * 7);

  // Generate account status
  let accountStatus;
  if (seededRandom(seed + 70) < 0.78) accountStatus = "Active";
  else if (seededRandom(seed + 71) < 0.93)
    accountStatus = "Pending"; // 15% more (78% + 15% = 93%)
  else accountStatus = "Defaulter";

  return {
    occupancyType,
    unitType,
    occupancyDensity,
    maintenanceLoad,
    tenantOccupancyType,
    bookingDensity,
    uniqueUnitsUsage,
    repeatUserConcentration,
    noShowRate,
    arrears,
    turnoverRate,
    leaseExpiry,
    openRequests,
    slaBreaches,
    priorityWeight,
    repeatIssues,
    accountStatus,
  };
}

function getHeatmapModeData(
  mode: string,
  unitData: any,
  selectedTypes: Set<string>,
) {
  switch (mode) {
    case "unit-type":
      const typeData =
        unitTypeOptions.find(
          (t) => t.type === unitData.unitType,
        ) || unitTypeOptions[0];
      const isTypeSelected =
        selectedTypes.size === 0 ||
        selectedTypes.has(unitData.unitType);
      return {
        type: unitData.unitType,
        color: isTypeSelected ? typeData.color : "#f3f4f6",
        textColor: isTypeSelected
          ? typeData.textColor
          : "#9ca3af",
        value: unitData.unitType,
      };

    case "occupancy-density":
      const density = unitData.occupancyDensity;
      const densityIntensity = (density - 1) / 5; // normalize to 0-1
      // Blue gradient: from-blue-200 (#dbeafe) to-blue-600 (#2563eb)
      return {
        type: `${density} users`,
        color: `hsl(${217}, ${91 - densityIntensity * 24}%, ${85 - densityIntensity * 35}%)`,
        textColor:
          densityIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${density} users`,
      };

    case "maintenance-load":
      const load = unitData.maintenanceLoad;
      const baseline = 2.5; // baseline for outstanding requests
      const deviation = load - baseline;
      const absDeviation = Math.abs(deviation);
      const isAboveBaseline = deviation > 0;
      const intensity = Math.min(absDeviation / 2.5, 1); // normalize to 0-1

      let color, textColor;
      if (Math.abs(deviation) < 0.5) {
        // Near baseline: neutral gray
        color = "#f3f4f6";
        textColor = "#1f2937";
      } else if (isAboveBaseline) {
        // Above baseline (high load): red gradient matching from-green-300 via-gray-200 to-red-400 (red side)
        color = `hsl(${0}, ${70 + intensity * 15}%, ${70 - intensity * 30}%)`;
        textColor = intensity > 0.5 ? "#ffffff" : "#1f2937";
      } else {
        // Below baseline (low load): green gradient matching from-green-300 via-gray-200 to-red-400 (green side)
        color = `hsl(${142}, ${70 + intensity * 15}%, ${70 - intensity * 25}%)`;
        textColor = intensity > 0.6 ? "#ffffff" : "#1f2937";
      }

      return {
        type: `${load} requests`,
        color,
        textColor,
        value: `${load}`,
      };

    // Facility heatmap modes
    case "booking-density-per-unit":
      const bookingDensity = unitData.bookingDensity;
      const bookingIntensity = bookingDensity / 15; // normalize to 0-1
      return {
        type: `${bookingDensity} bookings`,
        color: `hsl(${217}, ${91 - bookingIntensity * 24}%, ${85 - bookingIntensity * 35}%)`,
        textColor:
          bookingIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${bookingDensity}`,
      };

    case "unique-units-using-facilities":
      const uniqueUsage = unitData.uniqueUnitsUsage;
      const uniqueIntensity = uniqueUsage / 100; // normalize to 0-1
      return {
        type: `${uniqueUsage}%`,
        color: `hsl(${142}, ${76 - uniqueIntensity * 19}%, ${80 - uniqueIntensity * 37}%)`,
        textColor:
          uniqueIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${uniqueUsage}%`,
      };

    case "repeat-user-concentration":
      const repeatConcentration =
        unitData.repeatUserConcentration;
      const repeatIntensity = repeatConcentration / 80; // normalize to 0-1
      return {
        type: `${repeatConcentration}%`,
        color: `hsl(${277}, ${100 - repeatIntensity * 13}%, ${85 - repeatIntensity * 40}%)`,
        textColor:
          repeatIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${repeatConcentration}%`,
      };

    case "no-show-rate-per-unit":
      const noShowRate = unitData.noShowRate;
      const noShowIntensity = noShowRate / 40; // normalize to 0-1
      return {
        type: `${noShowRate}%`,
        color: `hsl(${54 - noShowIntensity * 54}, ${91 - noShowIntensity * 6}%, ${80 - noShowIntensity * 40}%)`,
        textColor:
          noShowIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${noShowRate}%`,
      };

    // Tenant heatmap modes
    case "occupancy-type-mix":
      const tenantTypeData =
        tenantOccupancyTypes.find(
          (t) => t.type === unitData.tenantOccupancyType,
        ) || tenantOccupancyTypes[0];
      const isTenantTypeSelected =
        selectedTypes.size === 0 ||
        selectedTypes.has(unitData.tenantOccupancyType);
      return {
        type: unitData.tenantOccupancyType,
        color: isTenantTypeSelected
          ? tenantTypeData.color
          : "#f3f4f6",
        textColor: isTenantTypeSelected
          ? tenantTypeData.textColor
          : "#9ca3af",
        value: unitData.tenantOccupancyType,
      };

    case "arrears-concentration":
      const arrears = unitData.arrears;
      const absArrears = Math.abs(arrears);
      const isPositiveArrears = arrears > 0;
      const arrearsIntensity = Math.min(absArrears / 100, 1);

      let arrearsColor, arrearsTextColor;
      if (Math.abs(arrears) < 20) {
        arrearsColor = "#f3f4f6";
        arrearsTextColor = "#1f2937";
      } else if (isPositiveArrears) {
        arrearsColor = `hsl(${142}, ${70 + arrearsIntensity * 15}%, ${70 - arrearsIntensity * 25}%)`;
        arrearsTextColor =
          arrearsIntensity > 0.6 ? "#ffffff" : "#1f2937";
      } else {
        arrearsColor = `hsl(${0}, ${70 + arrearsIntensity * 15}%, ${70 - arrearsIntensity * 30}%)`;
        arrearsTextColor =
          arrearsIntensity > 0.5 ? "#ffffff" : "#1f2937";
      }

      return {
        type: `${arrears > 0 ? "+" : ""}${Math.round(arrears)}`,
        color: arrearsColor,
        textColor: arrearsTextColor,
        value: `${arrears > 0 ? "+" : ""}${Math.round(arrears)}`,
      };

    case "tenant-turnover-rate":
      const turnover = unitData.turnoverRate;
      const turnoverIntensity = turnover / 4; // normalize to 0-1
      return {
        type: `${turnover}/year`,
        color: `hsl(${54 - turnoverIntensity * 54}, ${91 - turnoverIntensity * 6}%, ${80 - turnoverIntensity * 40}%)`,
        textColor:
          turnoverIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${turnover}/yr`,
      };

    case "lease-expiry-density":
      const months = unitData.leaseExpiry;
      const expiryIntensity = (24 - months) / 23; // inverse - sooner = higher intensity
      return {
        type: `${months}mo`,
        color: `hsl(${142 - expiryIntensity * 142}, ${76 - expiryIntensity * 19}%, ${80 - expiryIntensity * 40}%)`,
        textColor:
          expiryIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${months}mo`,
      };

    // Maintenance heatmap modes
    case "open-requests-density":
      const openRequests = unitData.openRequests;
      const openRequestsIntensity = openRequests / 8; // normalize to 0-1
      return {
        type: `${openRequests} open`,
        color: `hsl(${25 - openRequestsIntensity * 25}, ${85 - openRequestsIntensity * 10}%, ${75 - openRequestsIntensity * 35}%)`,
        textColor:
          openRequestsIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${openRequests}`,
      };

    case "sla-breach-hotspots":
      const breaches = unitData.slaBreaches;
      const breachIntensity = breaches / 5; // normalize to 0-1
      return {
        type: `${breaches} breach${breaches !== 1 ? "es" : ""}`,
        color: `hsl(${0}, ${84 - breachIntensity * 8}%, ${80 - breachIntensity * 45}%)`,
        textColor:
          breachIntensity > 0.4 ? "#ffffff" : "#1f2937",
        value: `${breaches}`,
      };

    case "priority-weighted-requests":
      const priority = unitData.priorityWeight;
      const absPriority = Math.abs(priority);
      const isHighPriority = priority > 0;
      const priorityIntensity = Math.min(absPriority / 100, 1);

      let priorityColor, priorityTextColor;
      if (Math.abs(priority) < 20) {
        priorityColor = "#f3f4f6";
        priorityTextColor = "#1f2937";
      } else if (isHighPriority) {
        priorityColor = `hsl(${0}, ${70 + priorityIntensity * 15}%, ${70 - priorityIntensity * 30}%)`;
        priorityTextColor =
          priorityIntensity > 0.5 ? "#ffffff" : "#1f2937";
      } else {
        priorityColor = `hsl(${142}, ${70 + priorityIntensity * 15}%, ${70 - priorityIntensity * 25}%)`;
        priorityTextColor =
          priorityIntensity > 0.6 ? "#ffffff" : "#1f2937";
      }

      return {
        type: `${priority > 0 ? "+" : ""}${Math.round(priority)}`,
        color: priorityColor,
        textColor: priorityTextColor,
        value: `${priority > 0 ? "+" : ""}${Math.round(priority)}`,
      };

    case "repeat-issue-areas":
      const repeats = unitData.repeatIssues;
      const repeatsIntensity = repeats / 6; // normalize to 0-1
      return {
        type: `${repeats} repeats`,
        color: `hsl(${277}, ${100 - repeatsIntensity * 13}%, ${85 - repeatsIntensity * 40}%)`,
        textColor:
          repeatsIntensity > 0.5 ? "#ffffff" : "#1f2937",
        value: `${repeats}`,
      };

    case "account-status":
      const accountStatusData =
        accountStatusTypes.find(
          (t) => t.type === unitData.accountStatus,
        ) || accountStatusTypes[0];
      const isAccountStatusSelected =
        selectedTypes.size === 0 ||
        selectedTypes.has(unitData.accountStatus);
      return {
        type: unitData.accountStatus,
        color: isAccountStatusSelected
          ? accountStatusData.color
          : "#f3f4f6",
        textColor: isAccountStatusSelected
          ? accountStatusData.textColor
          : "#9ca3af",
        value: unitData.accountStatus,
      };

    default: // occupancy-status
      const occupancy =
        baseOccupancyTypes.find(
          (t) => t.type === unitData.occupancyType,
        ) || baseOccupancyTypes[0];
      const isStatusSelected = selectedTypes.has(
        occupancy.type,
      );
      return {
        type: occupancy.type,
        color: isStatusSelected ? occupancy.color : "#e5e7eb",
        textColor: isStatusSelected
          ? occupancy.textColor
          : "#6b7280",
        value: occupancy.type,
      };
  }
}

function getCategoricalOptions(
  mode: string,
  totalUnits: number,
) {
  switch (mode) {
    case "occupancy-status":
      return getOccupancyTypes(totalUnits);
    case "account-status":
      return getAccountStatusTypes(totalUnits);
    case "unit-type":
      return unitTypeOptions.map((type) => ({
        ...type,
        count: Math.floor(totalUnits * 0.2),
      }));
    case "occupancy-type-mix":
      return getTenantOccupancyTypes(totalUnits);
    default:
      return [];
  }
}

function formatTooltipContent(unit: any, mode: string) {
  // Return only mode-specific information
  const modeSpecificInfo = [];
  switch (mode) {
    case "occupancy-status":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Occupancy Status",
          value: unit.occupancyType,
        },
      );
      break;
    case "account-status":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        { label: "Account Status", value: unit.accountStatus },
      );
      break;
    case "occupancy-density":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Occupants",
          value: `${unit.occupancyDensity} users`,
        },
      );
      break;
    case "maintenance-load":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Outstanding Balance",
          value: `${unit.maintenanceLoad} items`,
        },
      );
      break;
    case "unit-type":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        { label: "Size Category", value: unit.unitType },
      );
      break;
    // Facility modes
    case "booking-density-per-unit":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Bookings",
          value: `${unit.bookingDensity} total`,
        },
      );
      break;
    case "unique-units-using-facilities":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Usage Rate",
          value: `${unit.uniqueUnitsUsage}%`,
        },
      );
      break;
    case "repeat-user-concentration":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Repeat Usage",
          value: `${unit.repeatUserConcentration}%`,
        },
      );
      break;
    case "no-show-rate-per-unit":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        { label: "No-Show Rate", value: `${unit.noShowRate}%` },
      );
      break;
    // Tenant modes
    case "occupancy-type-mix":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Tenant Type",
          value: unit.tenantOccupancyType,
        },
      );
      break;
    case "arrears-concentration":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Arrears",
          value: `${unit.arrears > 0 ? "+" : ""}${Math.round(unit.arrears)}`,
        },
      );
      break;
    case "tenant-turnover-rate":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Turnover Rate",
          value: `${unit.turnoverRate}/year`,
        },
      );
      break;
    case "lease-expiry-density":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Lease Expiry",
          value: `${unit.leaseExpiry} months`,
        },
      );
      break;
    // Maintenance modes
    case "open-requests-density":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Open Requests",
          value: `${unit.openRequests} active`,
        },
      );
      break;
    case "sla-breach-hotspots":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "SLA Breaches",
          value: `${unit.slaBreaches} total`,
        },
      );
      break;
    case "priority-weighted-requests":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Priority Weight",
          value: `${unit.priorityWeight > 0 ? "+" : ""}${Math.round(unit.priorityWeight)}`,
        },
      );
      break;
    case "repeat-issue-areas":
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        {
          label: "Repeat Issues",
          value: `${unit.repeatIssues} occurrences`,
        },
      );
      break;
    default: // unit-status
      modeSpecificInfo.push(
        { label: "Unit No.", value: unit.unitNumber },
        { label: "Current Status", value: unit.occupancyType },
      );
      break;
  }

  return modeSpecificInfo;
}

function renderLegend(
  mode: HeatmapMode,
  selectedTypes: Set<string>,
  toggleType: (type: string) => void,
  toggleAll: () => void,
  isAllSelected: boolean,
  totalUnits: number,
) {
  if (mode.type === "categorical") {
    const options = getCategoricalOptions(mode.id, totalUnits);
    return (
      <div className="flex flex-wrap gap-3">
        {options.map((type, index) => {
          const isSelected = selectedTypes.has(type.type);
          return (
            <button
              key={index}
              onClick={() => toggleType(type.type)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md border transition-all duration-200 hover:scale-105 ${isSelected
                ? "border-gray-300 bg-white shadow-sm"
                : "border-gray-200 bg-gray-50 opacity-60 hover:opacity-80"
                }`}
            >
              <div
                className={`w-4 h-4 rounded border-2 transition-all duration-200 ${isSelected
                  ? "border-white shadow-sm"
                  : "border-gray-300"
                  }`}
                style={{
                  backgroundColor: isSelected
                    ? type.color
                    : "#e5e7eb",
                }}
              ></div>
              <span
                className={`text-sm transition-colors duration-200 ${isSelected ? "text-gray-900" : "text-gray-500"
                  }`}
              >
                {type.type} ({type.count})
              </span>
            </button>
          );
        })}
        <Button
          type="button"
          variant="ghost"
          onClick={toggleAll}
          className="text-xs flex items-center justify-center gap-2 text-[#2B7FFF] hover:text-[#2B7FFF]/80 hover:bg-[#2B7FFF]/10 px-2 py-1 transition-colors duration-200"
        >
          {isAllSelected ? "Deselect All" : "Select All"}
        </Button>
      </div>
    );
  } else if (
    mode.type === "continuous" ||
    mode.type === "indexed"
  ) {
    let gradientClass = "from-blue-200 to-blue-600";
    let label = "Intensity";
    let range = "";
    let leftLabel = "Low";
    let rightLabel = "High";

    switch (mode.id) {
      case "occupancy-density":
        gradientClass = "from-blue-200 to-blue-600";
        label = "Occupancy";
        range = "Number of occupants";
        leftLabel = "Fewer Users";
        rightLabel = "More Users";
        break;
      case "maintenance-load":
        gradientClass =
          "from-green-300 via-gray-200 to-red-400";
        label = "Unit Outstanding";
        range = "Performance vs baseline";
        leftLabel = "Good Performance";
        rightLabel = "Needs Attention";
        break;
      // Facility mode legends
      case "booking-density-per-unit":
        gradientClass = "from-blue-200 to-blue-600";
        label = "Booking Density";
        range = "0-15 bookings";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      case "unique-units-using-facilities":
        gradientClass = "from-green-200 to-green-600";
        label = "Usage Rate";
        range = "0-100%";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      case "repeat-user-concentration":
        gradientClass = "from-purple-200 to-purple-600";
        label = "Repeat Usage";
        range = "0-80%";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      case "no-show-rate-per-unit":
        gradientClass = "from-yellow-200 to-red-600";
        label = "No-Show Rate";
        range = "0-40%";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      // Tenant mode legends
      case "arrears-concentration":
        gradientClass =
          "from-red-300 via-gray-200 to-green-400";
        label = "Performance";
        range = "Baseline comparison";
        leftLabel = "Behind";
        rightLabel = "Ahead";
        break;
      case "tenant-turnover-rate":
        gradientClass = "from-yellow-200 to-red-600";
        label = "Turnover Rate";
        range = "0-4 per year";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      case "lease-expiry-density":
        gradientClass = "from-green-200 to-red-600";
        label = "Lease Expiry";
        range = "1-24 months";
        leftLabel = "Later";
        rightLabel = "Sooner";
        break;
      // Maintenance mode legends
      case "open-requests-density":
        gradientClass = "from-orange-200 to-red-600";
        label = "Open Requests";
        range = "0-8 requests";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      case "sla-breach-hotspots":
        gradientClass = "from-red-200 to-red-700";
        label = "SLA Breaches";
        range = "0-5 breaches";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      case "priority-weighted-requests":
        gradientClass =
          "from-green-300 via-gray-200 to-red-400";
        label = "Priority Level";
        range = "Baseline comparison";
        leftLabel = "Low";
        rightLabel = "High";
        break;
      case "repeat-issue-areas":
        gradientClass = "from-purple-200 to-purple-600";
        label = "Repeat Issues";
        range = "0-6 repeats";
        leftLabel = "Low";
        rightLabel = "High";
        break;
    }

    return (
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">
          {label}:
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">
            {leftLabel}
          </span>
          <div
            className={`w-32 h-4 rounded-full bg-gradient-to-r ${gradientClass} border border-gray-200`}
          ></div>
          <span className="text-xs text-gray-500">
            {rightLabel}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">
          {range}
        </span>
      </div>
    );
  }

  return null;
}

export function PropertyBuildingTab({
  property,
}: PropertyBuildingTabProps) {
  const [selectedTypes, setSelectedTypes] = useState<
    Set<string>
  >(new Set(baseOccupancyTypes.map((type) => type.type)));
  const [heatmapMode, setHeatmapMode] = useState<string>(
    "occupancy-status",
  );
  const [selectedModule, setSelectedModule] =
    useState<string>("building");
  const [heatmapDropdownOpen, setHeatmapDropdownOpen] =
    useState(false);
  const [moduleDropdownOpen, setModuleDropdownOpen] =
    useState(false);

  // Use transition to prevent blinking during state updates
  const [, startTransition] = useTransition(); // isPending not used currently

  // Memoize the heatmap modes calculation
  const availableHeatmapModes = useMemo(() => {
    switch (selectedModule) {
      case "tenant":
        return tenantHeatmapModes;
      case "facility":
        return facilityHeatmapModes;
      case "maintenance":
        return maintenanceHeatmapModes;
      case "building":
      default:
        return heatmapModes;
    }
  }, [selectedModule]);

  // Memoize current mode and module
  const currentMode = useMemo(
    () =>
      availableHeatmapModes.find((m) => m.id === heatmapMode) ||
      availableHeatmapModes[0],
    [availableHeatmapModes, heatmapMode]
  );

  const currentModule = useMemo(
    () => modules.find((m) => m.id === selectedModule) || modules[0],
    [selectedModule]
  );

  // Memoize available types
  const availableTypes = useMemo(() => {
    switch (heatmapMode) {
      case "unit-type":
        return unitTypeOptions.map((t) => t.type);
      case "occupancy-status":
        return baseOccupancyTypes.map((type) => type.type);
      case "account-status":
        return accountStatusTypes.map((type) => type.type);
      case "occupancy-type-mix":
        return tenantOccupancyTypes.map((t) => t.type);
      default:
        return [];
    }
  }, [heatmapMode]);

  const isAllSelected = useMemo(
    () =>
      currentMode.type === "categorical"
        ? selectedTypes.size === availableTypes.length
        : true,
    [currentMode.type, selectedTypes.size, availableTypes.length]
  );

  // Memoize callback functions
  const toggleType = useCallback((type: string) => {
    setSelectedTypes(prev => {
      const newSelectedTypes = new Set(prev);
      if (newSelectedTypes.has(type)) {
        newSelectedTypes.delete(type);
      } else {
        newSelectedTypes.add(type);
      }
      return newSelectedTypes;
    });
  }, []);

  const toggleAll = useCallback(() => {
    if (currentMode.type === "categorical") {
      if (isAllSelected) {
        setSelectedTypes(new Set());
      } else {
        setSelectedTypes(new Set(availableTypes));
      }
    }
  }, [currentMode.type, isAllSelected, availableTypes]);

  const handleModuleChange = useCallback((moduleId: string) => {
    if (moduleId !== "tenant") {
      setSelectedModule(moduleId);
      setModuleDropdownOpen(false);
    }
  }, []);

  const handleHeatmapModeChange = useCallback((modeId: string) => {
    startTransition(() => {
      setHeatmapMode(modeId);
      setHeatmapDropdownOpen(false);
    });
  }, []);

  // Memoize floor units calculation
  const floorUnitsData = useMemo(() => {
    return Array.from({ length: property.levels }, (_, floorIndex) => {
      const floorNumber = property.levels - floorIndex;
      const unitsPerFloor = Math.ceil(property.units / property.levels);
      const floorUnits = generateFloorUnits(
        floorNumber,
        unitsPerFloor,
        property.levels,
        selectedTypes,
        heatmapMode,
      );
      return { floorNumber, unitsPerFloor, floorUnits };
    });
  }, [property.levels, property.units, selectedTypes, heatmapMode]);

  // Update selected types and heatmap mode when module changes
  React.useEffect(() => {
    startTransition(() => {
      const firstMode = availableHeatmapModes[0];
      setHeatmapMode(firstMode.id);

      if (firstMode.type === "categorical") {
        // Get new available types for the first mode
        const newAvailableTypes = (() => {
          switch (firstMode.id) {
            case "unit-type":
              return unitTypeOptions.map((t) => t.type);
            case "occupancy-status":
              return baseOccupancyTypes.map((type) => type.type);
            case "account-status":
              return accountStatusTypes.map((type) => type.type);
            case "occupancy-type-mix":
              return tenantOccupancyTypes.map((t) => t.type);
            default:
              return [];
          }
        })();
        setSelectedTypes(new Set(newAvailableTypes));
      } else {
        setSelectedTypes(new Set(["all"]));
      }
    });
  }, [selectedModule, availableHeatmapModes]);

  // Update selected types when heatmap mode changes
  React.useEffect(() => {
    startTransition(() => {
      if (currentMode.type === "categorical") {
        setSelectedTypes(new Set(availableTypes));
      } else {
        setSelectedTypes(new Set(["all"]));
      }
    });
  }, [currentMode.type, availableTypes]);

  return (
    <div className="p-6 space-y-6 bg-white border rounded-lg">
      {/* Card Header with Module and Heatmap Mode */}
      <div
        className="p-4 rounded-lg"
        style={{ backgroundColor: currentModule.bgColor }}
      >
        <div className="flex items-center justify-between gap-6">
          <div>
            <h2
              className="text-lg font-semibold"
              style={{ color: currentModule.color }}
            >
              {currentModule.label} Heatmap: {currentMode.label}
            </h2>
            <p
              className="text-sm"
              style={{ color: `${currentModule.color}CC` }}
            >
              {currentMode.description}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Module Selection */}
            <div className="flex items-center gap-3">
              <span
                className="text-sm font-medium"
                style={{ color: currentModule.color }}
              >
                Module:
              </span>
              <div className="relative">
                <button
                  onClick={() =>
                    setModuleDropdownOpen(!moduleDropdownOpen)
                  }
                  className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <span>{currentModule.label}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {moduleDropdownOpen && (
                  <div className="absolute right-0 z-20 w-64 mt-1 bg-white border border-gray-200 rounded-md shadow-lg top-full">
                    {modules.map((module) => (
                      <button
                        key={module.id}
                        onClick={() => {
                          handleModuleChange(module.id);
                        }}
                        disabled={module.id === "tenant"}
                        className={`w-full text-left px-3 py-2 text-sm transition-colors border-b border-gray-100 last:border-b-0 ${module.id === "tenant"
                          ? "cursor-not-allowed opacity-60"
                          : "hover:bg-gray-50 cursor-pointer"
                          } ${selectedModule === module.id
                            ? "text-white"
                            : "text-gray-700"
                          }`}
                        style={{
                          backgroundColor:
                            selectedModule === module.id
                              ? module.color
                              : "transparent",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">
                              {module.label}
                            </div>
                            <div
                              className={`text-xs mt-0.5 ${selectedModule === module.id
                                ? "text-white opacity-90"
                                : "text-gray-500"
                                }`}
                            >
                              {module.description}
                            </div>
                          </div>
                          {module.id === "tenant" && (
                            <span className="bg-new-gradient text-white text-xs px-1.5 py-0.5 rounded-full">
                              Soon
                            </span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Heatmap Mode Selection */}
            <div className="flex items-center gap-3">
              <span
                className="text-sm font-medium"
                style={{ color: currentModule.color }}
              >
                Heatmap Mode:
              </span>
              <div className="relative">
                <button
                  onClick={() =>
                    setHeatmapDropdownOpen(!heatmapDropdownOpen)
                  }
                  className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <span>{currentMode.label}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {heatmapDropdownOpen && (
                  <div className="absolute right-0 z-10 w-64 mt-1 bg-white border border-gray-200 rounded-md shadow-lg top-full">
                    {availableHeatmapModes.map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => {
                          handleHeatmapModeChange(mode.id);
                        }}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 ${heatmapMode === mode.id
                          ? "text-white"
                          : "text-gray-700"
                          }`}
                        style={{
                          backgroundColor:
                            heatmapMode === mode.id
                              ? currentModule.color
                              : "transparent",
                        }}
                      >
                        <div className="font-medium">
                          {mode.label}
                        </div>
                        <div
                          className={`text-xs mt-0.5 ${heatmapMode === mode.id
                            ? "text-white opacity-90"
                            : "text-gray-500"
                            }`}
                        >
                          {mode.description}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {currentMode.type === "categorical" &&
              !isAllSelected && (
                <div
                  className="px-2 py-1 text-sm text-white rounded-md whitespace-nowrap"
                  style={{
                    backgroundColor: currentModule.color,
                  }}
                >
                  Showing {selectedTypes.size} of{" "}
                  {availableTypes.length} types
                </div>
              )}
          </div>
        </div>
      </div>

      {/* Dynamic Legend & Filters */}
      {renderLegend(
        currentMode,
        selectedTypes,
        toggleType,
        toggleAll,
        isAllSelected,
        property.units,
      )}

      {/* Heatmap Grid */}
      <TooltipProvider>
        <div className="space-y-3 overflow-y-auto max-h-96">
          {floorUnitsData.map((floorData) => {
            const { floorNumber, unitsPerFloor, floorUnits } = floorData;
            return (
              <div
                key={`floor-${floorNumber}`}
                className="space-y-2"
              >
                <div className="flex items-center gap-4">
                  <h4 className="w-16 text-sm font-medium text-right text-gray-600">
                    Level{" "}
                    {floorNumber.toString().padStart(2, "0")}
                  </h4>
                  <div className="flex-1 space-y-1">
                    <div
                      className="grid gap-1"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(unitsPerFloor, 32)}, minmax(24px, 1fr))`,
                      }}
                    >
                      {floorUnits.map((unit, unitIndex) => {
                        const tooltipInfo =
                          formatTooltipContent(
                            unit,
                            heatmapMode,
                          );
                        return (
                          <Tooltip
                            key={`floor-${floorNumber}-unit-${unitIndex}`}
                          >
                            <TooltipTrigger asChild>
                              <div
                                className="h-[32px] text-center text-xs rounded-sm cursor-pointer border flex items-center justify-center hover:ring-2 hover:ring-blue-400 hover:ring-opacity-50"
                                style={{
                                  backgroundColor: unit.color,
                                  color: unit.textColor,
                                  borderColor: "#ffffff",
                                }}
                              >
                                <span className="font-medium">
                                  {unitIndex + 1}
                                </span>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs text-white border-0 shadow-xl bg-gradient-to-br from-blue-600 to-purple-600">
                              <div className="space-y-1">
                                <div className="pb-1 mb-2 text-sm font-semibold border-b border-white/20">
                                  Unit Information
                                </div>
                                {tooltipInfo.map(
                                  (info, idx) => (
                                    <div
                                      key={idx}
                                      className="flex items-center justify-between text-xs"
                                    >
                                      <span className="text-blue-100">
                                        {info.label}:
                                      </span>
                                      <span className="font-medium">
                                        {info.value}
                                      </span>
                                    </div>
                                  ),
                                )}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        );
                      })}
                    </div>
                  </div>
                  <div className="w-12 text-xs text-gray-400">
                    {floorUnits.length}/{unitsPerFloor}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
}