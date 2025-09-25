import { Drawer } from "antd";
import {
  Building2,
  Camera,
  Car,
  ChevronLeft,
  ChevronRight,
  FileText,
  Hash,
  Home,
  MapPin,
  Megaphone,
  Plus,
  Settings,
  Trees,
  X
} from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { FloatingSelect } from "../../../../components/ui/floating-select";
import { FloatingTextarea } from "../../../../components/ui/floating-textarea";
import { ImageWithFallback } from "../../../../components/ui/ImageWithFallback";
import { Label } from "../../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import { Switch } from "../../../../components/ui/switch";
import { crudToast } from "../../../../components/ui/ToastUtils";

// Types matching the original AddUnit component structure
interface FormData {
  // Section 1: General
  unitType: string;
  blockTower: string;
  levels: string[];
  unitsPerLevel: number;
  unitIdMode: "auto" | "custom";
  prefix: string;
  startNumber: number;
  resetPerLevel: boolean;
  customUnitId: string;
  tags: string[];

  // Section 2: Unit Information (Dynamic based on Unit Type)
  // All fields from template configuration
  unitTypeFields: Record<string, any>;

  // Section 3: Unit Settings
  // Advanced configuration from template
  advancedConfig: {
    assignEmployees?: boolean;
    assignResidents?: boolean;
    assignTenants?: boolean;
    ebillingModule?: boolean;
    accessModule?: boolean;
    maintenanceModule?: boolean;
    facilityModule?: boolean;
    tenantModule?: boolean;
    visitorModule?: boolean;
    qrCodeRequired?: boolean;
    visibleForUsers?: boolean;
  };

  // Legacy fields (for compatibility)
  moduleLinks: string[];
  showPreviewTable: boolean;
}

interface UnitType {
  id: string;
  name: string;
  icon: any;
  description: string;
}

interface FieldConfig {
  id: string;
  name: string;
  type: string;
  enabled: boolean;
  mandatory: boolean;
  defaultValue: any;
  placeholder?: string;
  options?: string[];
}

interface TemplateConfig {
  name: string;
  description: string;
  codePrefix: string;
  startingNumber: number;
  digits: number;
  resetNumberPerLevel: boolean;
  autoNamingPattern: string;
  allowOverride: boolean;
  icon: string;
  autoGenerateIds: boolean;
  allowLinkingToParcelUnits: boolean;
  defaultOccupancyStatus: string;
  defaultStatus: string;
  bookingRequired: boolean;
  rentalRequired: boolean;
  classAsParcelUnit?: boolean;
}

interface AdvancedConfig {
  assignEmployees: boolean;
  assignResidents: boolean;
  assignTenants: boolean;
  ebillingModule: boolean;
  accessModule: boolean;
  maintenanceModule: boolean;
  facilityModule: boolean;
  tenantModule: boolean;
  visitorModule: boolean;
  qrCodeRequired: boolean;
  visibleForUsers: boolean;
}

// Constants
const UNIT_TYPES: UnitType[] = [
  {
    id: "parcel-unit",
    name: "Parcel Unit",
    icon: Building2,
    description:
      "Residential units within a building complex for residents and tenants",
  },
  {
    id: "facility",
    name: "Facility",
    icon: Settings,
    description:
      "Common facilities and amenities within the building for booking and reservations",
  },
  {
    id: "parking-bay",
    name: "Parking Bay",
    icon: Car,
    description:
      "Individual parking spaces for vehicles with rental and assignment capabilities",
  },
  {
    id: "ad-space",
    name: "Ad Space",
    icon: Megaphone,
    description:
      "Advertisement spaces for promotional content and marketing displays",
  },
  {
    id: "common-area",
    name: "Common Area",
    icon: MapPin,
    description:
      "Shared spaces accessible to all residents and users",
  },
  {
    id: "open-area",
    name: "Open Area",
    icon: Trees,
    description:
      "Open spaces and green areas within the property",
  },
  {
    id: "standalone-unit",
    name: "Standalone Unit",
    icon: Home,
    description:
      "Independent units not part of a larger building complex",
  },
];

// Mock properties and levels data
const properties = [
  { id: "property-1", name: "KLCC Tower A", code: "KLCC-A" },
  { id: "property-2", name: "KLCC Tower B", code: "KLCC-B" },
  { id: "property-3", name: "Pavilion Mall", code: "PAV" },
];

const levelsByProperty: Record<string, string[]> = {
  "property-1": [
    "B1",
    "B2",
    "GF",
    "L01",
    "L02",
    "L03",
    "L04",
    "L05",
    "L06",
    "L07",
    "L08",
    "L09",
    "L10",
  ],
  "property-2": ["B1", "GF", "L01", "L02", "L03", "L04", "L05"],
  "property-3": ["B1", "B2", "GF", "L01", "L02", "L03"],
};

// Template Configuration Service (matching the original implementation)
// Mock template configurations
const templateConfigurations: Record<string, TemplateConfig> = {
  "parcel-unit": {
    name: "Parcel Unit",
    description:
      "Residential units within a building complex for residents and tenants",
    codePrefix: "PU",
    startingNumber: 1,
    digits: 2,
    resetNumberPerLevel: true,
    autoNamingPattern: "[PropertyPrefix]-[Level]-[Seq]",
    allowOverride: false,
    icon: "Building2",
    autoGenerateIds: true,
    allowLinkingToParcelUnits: false,
    defaultOccupancyStatus: "Vacant",
    defaultStatus: "Active",
    bookingRequired: false,
    rentalRequired: false,
    classAsParcelUnit: true,
  },
  facility: {
    name: "Facility",
    description:
      "Common facilities and amenities within the building for booking and reservations",
    codePrefix: "FAC",
    startingNumber: 1,
    digits: 3,
    resetNumberPerLevel: false,
    autoNamingPattern: "[TypePrefix]-[PropertyPrefix]-[Seq]",
    allowOverride: true,
    icon: "Settings",
    autoGenerateIds: true,
    allowLinkingToParcelUnits: true,
    defaultOccupancyStatus: "Available",
    defaultStatus: "Active",
    bookingRequired: true,
    rentalRequired: false,
    classAsParcelUnit: false,
  },
  "parking-bay": {
    name: "Parking Bay",
    description:
      "Individual parking spaces for vehicles with rental and assignment capabilities",
    codePrefix: "P",
    startingNumber: 1,
    digits: 2,
    resetNumberPerLevel: true,
    autoNamingPattern: "[TypePrefix]-[Level]-[Seq]",
    allowOverride: true,
    icon: "Car",
    autoGenerateIds: true,
    allowLinkingToParcelUnits: true,
    defaultOccupancyStatus: "Available",
    defaultStatus: "Active",
    bookingRequired: false,
    rentalRequired: true,
    classAsParcelUnit: false,
  },
};

// Mock default fields
const defaultFieldsByType: Record<string, FieldConfig[]> = {
  "parcel-unit": [
    {
      id: "unit-photo",
      name: "Unit Photos",
      type: "Photo Upload",
      enabled: true,
      mandatory: false,
      defaultValue: null,
      placeholder: "Upload unit photos",
    },
    {
      id: "unit-floor-plan",
      name: "Unit Floor Plans",
      type: "Floor Plan Upload",
      enabled: true,
      mandatory: false,
      defaultValue: null,
      placeholder: "Upload unit floor plans",
    },
    {
      id: "parcel-no",
      name: "Parcel No.",
      type: "Text",
      enabled: true,
      mandatory: false,
      defaultValue: "",
    },
    {
      id: "accessory-parcel",
      name: "Accessory Parcel",
      type: "Text",
      enabled: true,
      mandatory: false,
      defaultValue: "",
    },
    {
      id: "parcel-type",
      name: "Parcel Type",
      type: "Dropdown",
      enabled: true,
      mandatory: false,
      defaultValue: "Residential",
      options: ["Residential", "Commercial", "Industrial"],
    },
    {
      id: "built-up-area",
      name: "Built-up Area",
      type: "Number",
      enabled: true,
      mandatory: false,
      defaultValue: "",
    },
    {
      id: "cost-center",
      name: "Cost Center",
      type: "Dropdown",
      enabled: true,
      mandatory: true,
      defaultValue: "CC-001",
      options: [
        "CC-001 - Administration",
        "CC-002 - Maintenance",
        "CC-003 - Security",
        "CC-004 - Utilities",
        "CC-005 - Facilities",
        "CC-006 - Parking",
        "CC-007 - Common Areas",
      ],
    },
  ],
  facility: [
    {
      id: "facility-photo",
      name: "Facility Photos",
      type: "Photo Upload",
      enabled: true,
      mandatory: false,
      defaultValue: null,
      placeholder: "Upload facility photos",
    },
    {
      id: "facility-floor-plan",
      name: "Facility Floor Plans",
      type: "Floor Plan Upload",
      enabled: true,
      mandatory: false,
      defaultValue: null,
      placeholder: "Upload facility floor plans",
    },
    {
      id: "facility-capacity",
      name: "Capacity",
      type: "Number",
      enabled: true,
      mandatory: true,
      defaultValue: "",
    },
    {
      id: "operating-hours",
      name: "Operating Hours",
      type: "Text",
      enabled: true,
      mandatory: false,
      defaultValue: "9:00 AM - 10:00 PM",
    },
    {
      id: "booking-fee",
      name: "Booking Fee (RM)",
      type: "Number",
      enabled: true,
      mandatory: false,
      defaultValue: "0",
    },
    {
      id: "advance-booking-days",
      name: "Advance Booking (Days)",
      type: "Number",
      enabled: true,
      mandatory: false,
      defaultValue: "30",
    },
  ],
  "parking-bay": [
    {
      id: "parking-photo",
      name: "Parking Bay Photos",
      type: "Photo Upload",
      enabled: true,
      mandatory: false,
      defaultValue: null,
      placeholder: "Upload parking bay photos",
    },
    {
      id: "parking-floor-plan",
      name: "Parking Floor Plans",
      type: "Floor Plan Upload",
      enabled: true,
      mandatory: false,
      defaultValue: null,
      placeholder: "Upload parking floor plans",
    },
    {
      id: "bay-type",
      name: "Bay Type",
      type: "Dropdown",
      enabled: true,
      mandatory: true,
      defaultValue: "Standard",
      options: [
        "Standard",
        "Compact",
        "Handicapped",
        "Electric",
      ],
    },
    {
      id: "monthly-rate",
      name: "Monthly Rate (RM)",
      type: "Number",
      enabled: true,
      mandatory: false,
      defaultValue: "150",
    },
    {
      id: "hourly-rate",
      name: "Hourly Rate (RM)",
      type: "Number",
      enabled: true,
      mandatory: false,
      defaultValue: "3",
    },
  ],
};

// Mock custom fields
const customFieldsByType: Record<string, FieldConfig[]> = {
  "parcel-unit": [
    {
      id: "custom-1",
      name: "Fire Extinguisher Installed",
      type: "Toggle",
      enabled: true,
      mandatory: true,
      defaultValue: false,
    },
    {
      id: "custom-2",
      name: "Balcony Size (sq.ft.)",
      type: "Number",
      enabled: true,
      mandatory: false,
      defaultValue: "",
    },
  ],
  facility: [
    {
      id: "custom-1",
      name: "Equipment Available",
      type: "Textarea",
      enabled: true,
      mandatory: false,
      defaultValue: "",
    },
    {
      id: "custom-2",
      name: "WiFi Available",
      type: "Toggle",
      enabled: true,
      mandatory: false,
      defaultValue: true,
    },
  ],
  "parking-bay": [
    {
      id: "custom-1",
      name: "CCTV Coverage",
      type: "Toggle",
      enabled: true,
      mandatory: false,
      defaultValue: true,
    },
    {
      id: "custom-2",
      name: "Sheltered",
      type: "Toggle",
      enabled: true,
      mandatory: false,
      defaultValue: false,
    },
  ],
};

// Mock advanced configuration
const advancedConfigByType: Record<string, AdvancedConfig> = {
  "parcel-unit": {
    assignEmployees: false,
    assignResidents: true,
    assignTenants: true,
    ebillingModule: true,
    accessModule: true,
    maintenanceModule: true,
    facilityModule: true,
    tenantModule: true,
    visitorModule: true,
    qrCodeRequired: true,
    visibleForUsers: true,
  },
  facility: {
    assignEmployees: true,
    assignResidents: true,
    assignTenants: false,
    ebillingModule: false,
    accessModule: true,
    maintenanceModule: true,
    facilityModule: true,
    tenantModule: false,
    visitorModule: false,
    qrCodeRequired: false,
    visibleForUsers: true,
  },
  "parking-bay": {
    assignEmployees: true,
    assignResidents: true,
    assignTenants: true,
    ebillingModule: true,
    accessModule: true,
    maintenanceModule: false,
    facilityModule: false,
    tenantModule: true,
    visitorModule: false,
    qrCodeRequired: false,
    visibleForUsers: true,
  },
};

// Default configuration for unknown types
const defaultTemplateConfig: TemplateConfig = {
  name: "Custom Unit",
  description: "Custom unit type for specific property needs",
  codePrefix: "CT",
  startingNumber: 1,
  digits: 2,
  resetNumberPerLevel: false,
  autoNamingPattern: "[TypePrefix]-[PropertyPrefix]-[Seq]",
  allowOverride: true,
  icon: "Home",
  autoGenerateIds: true,
  allowLinkingToParcelUnits: false,
  defaultOccupancyStatus: "Available",
  defaultStatus: "Active",
  bookingRequired: false,
  rentalRequired: false,
  classAsParcelUnit: false,
};

const defaultAdvancedConfig: AdvancedConfig = {
  assignEmployees: false,
  assignResidents: true,
  assignTenants: true,
  ebillingModule: true,
  accessModule: false,
  maintenanceModule: false,
  facilityModule: true,
  tenantModule: true,
  visitorModule: true,
  qrCodeRequired: false,
  visibleForUsers: true,
};

const templateConfigService = {
  getTemplateConfig: (unitType: string): TemplateConfig => {
    return (
      templateConfigurations[unitType] || defaultTemplateConfig
    );
  },

  getDefaultFields: (unitType: string): FieldConfig[] => {
    return defaultFieldsByType[unitType] || [];
  },

  getCustomFields: (unitType: string): FieldConfig[] => {
    return customFieldsByType[unitType] || [];
  },

  getAdvancedConfig: (unitType: string): AdvancedConfig => {
    return (
      advancedConfigByType[unitType] || defaultAdvancedConfig
    );
  },

  getAllFields: (unitType: string): FieldConfig[] => {
    const defaultFields =
      templateConfigService.getDefaultFields(unitType);
    const customFields =
      templateConfigService.getCustomFields(unitType);
    return [...defaultFields, ...customFields];
  },
};

// Sidebar sections for the add unit popup (matching original structure)
const sidebarSections = [
  {
    id: "quantity",
    label: "General",
    icon: Hash,
  },
  {
    id: "details",
    label: "Unit Information",
    icon: FileText,
  },
  {
    id: "settings",
    label: "Unit Settings",
    icon: Settings,
  },
];

interface AddUnitProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: FormData) => void;
  size?: "sm" | "md" | "lg" | "xl";
}

const getDefaultFormData = (): FormData => ({
  // Section 1: General
  unitType: "parcel-unit", // Default to parcel-unit to show floor plan upload fields
  blockTower: "",
  levels: [],
  unitsPerLevel: 1,
  unitIdMode: "auto" as const,
  prefix: "",
  startNumber: 1,
  resetPerLevel: false,
  customUnitId: "",
  tags: [],

  // Section 2: Unit Information (Dynamic based on Unit Type)
  unitTypeFields: {},

  // Section 3: Unit Settings
  advancedConfig: {},

  // Legacy fields (for compatibility)
  moduleLinks: [],
  showPreviewTable: false,
});

export const AddUnit: React.FC<AddUnitProps> = ({
  isOpen,
  onClose,
  onSave,
  size: _size = "lg",
}) => {
  // Form state (matching original structure)
  const [formData, setFormData] = React.useState<FormData>(
    getDefaultFormData(),
  );

  // UI state (matching original structure)
  const [activeSection, setActiveSection] =
    React.useState("quantity");
  const [sidebarCollapsed, setSidebarCollapsed] =
    React.useState(false);
  const [buttonState, setButtonState] = React.useState<
    "idle" | "creating" | "created"
  >("idle");
  const [countdown, setCountdown] = React.useState(3);

  // General section specific state
  const [selectedProperty, setSelectedProperty] =
    React.useState("");
  const [availableLevels, setAvailableLevels] = React.useState<
    string[]
  >([]);
  const [unitName, setUnitName] = React.useState("");
  const [unitDescription, setUnitDescription] =
    React.useState("");

  // Refs to store timeout IDs for cleanup
  const creatingTimeoutRef =
    React.useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef =
    React.useRef<NodeJS.Timeout | null>(null);

  // Cleanup effect when component unmounts or modal closes (matching original)
  React.useEffect(() => {
    if (!isOpen) {
      // Clear any running timeouts when modal closes
      if (creatingTimeoutRef.current) {
        clearTimeout(creatingTimeoutRef.current);
        creatingTimeoutRef.current = null;
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }

      // Reset states when modal closes
      setActiveSection("quantity");
      setButtonState("idle");
      setCountdown(3);
      setFormData(getDefaultFormData());
      setSelectedProperty("");
      setAvailableLevels([]);
      setUnitName("");
      setUnitDescription("");
    }
  }, [isOpen]);

  // Cleanup on unmount (matching original)
  React.useEffect(() => {
    return () => {
      if (creatingTimeoutRef.current) {
        clearTimeout(creatingTimeoutRef.current);
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  // Property and levels logic (matching original GeneralSection)
  React.useEffect(() => {
    if (selectedProperty) {
      setAvailableLevels(
        levelsByProperty[
        selectedProperty as keyof typeof levelsByProperty
        ] || [],
      );
    }
  }, [selectedProperty]);

  // Get unit type data (matching original GeneralSection)
  const selectedUnitType = UNIT_TYPES.find(
    (type) => type.id === formData.unitType,
  );
  const IconComponent = selectedUnitType?.icon || Building2;

  // Get template config for selected unit type (matching original GeneralSection)
  const templateConfig =
    templateConfigService.getTemplateConfig(formData.unitType);

  // Initialize unit name and description from template when unit type changes (matching original)
  React.useEffect(() => {
    if (selectedUnitType) {
      setUnitName(selectedUnitType.name);
      setUnitDescription(selectedUnitType.description);
    }
  }, [selectedUnitType]);

  // Update form data helper (matching original)
  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Toggle sidebar (matching original)
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Handle cancel (matching original)
  const handleCancel = () => {
    // Clear any running timeouts
    if (creatingTimeoutRef.current) {
      clearTimeout(creatingTimeoutRef.current);
      creatingTimeoutRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    // Reset all states
    setButtonState("idle");
    setCountdown(3);
    setFormData(getDefaultFormData());
    setSelectedProperty("");
    setAvailableLevels([]);
    setUnitName("");
    setUnitDescription("");
    onClose();
  };

  // Handle create unit (matching original)
  const handleCreateUnit = () => {
    if (buttonState !== "idle") return; // Prevent multiple clicks

    // Here you would typically submit the form data to your API
    const totalUnits =
      formData.levels.length * formData.unitsPerLevel;
    console.log(
      `Creating ${totalUnits} units with configuration:`,
      formData,
    );

    // Call onSave if provided
    if (onSave) {
      onSave(formData);
    }

    // Start the progression: Create > Creating... > Created (3)
    setButtonState("creating");

    // Simulate API call delay (2 seconds)
    creatingTimeoutRef.current = setTimeout(() => {
      setButtonState("created");
      setCountdown(3);

      crudToast.unit.added();

      // Start countdown
      countdownIntervalRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            if (countdownIntervalRef.current) {
              clearInterval(countdownIntervalRef.current);
              countdownIntervalRef.current = null;
            }
            handleCancel(); // Auto close and reset
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 2000);
  };

  // Generate unit name preview (matching original GeneralSection)
  const generateUnitNamePreview = () => {
    if (
      !formData.unitType ||
      !selectedProperty ||
      formData.levels.length === 0
    ) {
      return "Select configuration to preview";
    }

    const property = properties.find(
      (p) => p.id === selectedProperty,
    );
    const firstLevel = formData.levels[0];

    // Use template config for Smart ID generation
    if (formData.unitIdMode === "auto") {
      // @ts-ignore
      const prefix = templateConfig?.codePrefix || "PU";
      const startNum = templateConfig?.startingNumber || 1;
      const sequence = startNum.toString().padStart(2, "0");
      return `${property?.code}-${firstLevel}-${sequence}`;
    } else {
      const sequence = `${formData.customUnitId}01`;
      return `${property?.code}-${firstLevel}-${sequence}`;
    }
  };

  // Calculate total units (matching original GeneralSection)
  const totalUnits =
    formData.levels.length * formData.unitsPerLevel;

  // File upload handlers (matching original UnitInformationSection)
  const handlePhotoUpload = React.useCallback(
    (fieldId: string, files: FileList) => {
      const validFiles = Array.from(files).filter((file) => {
        if (!file.type.startsWith("image/")) {
          alert(
            `Invalid file type: ${file.name}. Please select image files only.`,
          );
          return false;
        }

        if (file.size > 10 * 1024 * 1024) {
          // 10MB limit for photos
          alert(
            `File too large: ${file.name}. Maximum size is 10MB.`,
          );
          return false;
        }

        return true;
      });

      if (validFiles.length === 0) return;

      // Process files and create preview data
      const processedFiles = validFiles.map((file) => {
        const reader = new FileReader();
        return new Promise((resolve) => {
          reader.onload = (e) => {
            if (e.target?.result) {
              resolve({
                id: Date.now() + Math.random(),
                name: file.name,
                size: file.size,
                type: file.type,
                url: e.target.result as string,
                lastModified: file.lastModified,
              });
            }
          };

          reader.onerror = () => {
            alert(`Error reading file: ${file.name}`);
            resolve(null);
          };

          reader.readAsDataURL(file);
        });
      });

      Promise.all(processedFiles).then((results) => {
        const validResults = results.filter(Boolean);
        if (validResults.length > 0) {
          const currentFiles =
            formData.unitTypeFields?.[fieldId] || [];
          const updatedFiles = Array.isArray(currentFiles)
            ? [...currentFiles, ...validResults]
            : validResults;

          updateFormData("unitTypeFields", {
            ...formData.unitTypeFields,
            [fieldId]: updatedFiles,
          });

          console.log(
            "Photos uploaded for field:",
            fieldId,
            validResults.map((f: any) => f.name),
          );
        }
      });
    },
    [formData.unitTypeFields, updateFormData],
  );

  // Remove photo handler (matching original)
  const handleRemovePhoto = React.useCallback(
    (fieldId: string, fileId: number) => {
      const currentFiles =
        formData.unitTypeFields?.[fieldId] || [];
      const updatedFiles = currentFiles.filter(
        (file: any) => file.id !== fileId,
      );

      updateFormData("unitTypeFields", {
        ...formData.unitTypeFields,
        [fieldId]:
          updatedFiles.length > 0 ? updatedFiles : null,
      });
    },
    [formData.unitTypeFields, updateFormData],
  );

  // Floor plan upload handler (matching original)
  const handleFloorPlanUpload = React.useCallback(
    (fieldId: string, files: FileList) => {
      const validFiles = Array.from(files).filter((file) => {
        const validTypes = [
          "application/pdf",
          "image/jpeg",
          "image/jpg",
          "image/png",
          "image/webp",
          "application/dwg",
          "image/vnd.dwg",
        ];
        const validExtensions = [
          ".pdf",
          ".jpg",
          ".jpeg",
          ".png",
          ".webp",
          ".dwg",
        ];
        const hasValidType = validTypes.includes(file.type);
        const hasValidExtension = validExtensions.some((ext) =>
          file.name.toLowerCase().endsWith(ext),
        );

        if (!hasValidType && !hasValidExtension) {
          alert(
            `Invalid file type: ${file.name}. Please select PDF, JPG, PNG, WebP, or DWG files.`,
          );
          return false;
        }

        if (file.size > 50 * 1024 * 1024) {
          // 50MB limit for floor plans
          alert(
            `File too large: ${file.name}. Maximum size is 50MB.`,
          );
          return false;
        }

        return true;
      });

      if (validFiles.length === 0) return;

      // Process files and create preview data
      const processedFiles = validFiles.map((file) => {
        const reader = new FileReader();
        return new Promise((resolve) => {
          reader.onload = (e) => {
            if (e.target?.result) {
              resolve({
                id: Date.now() + Math.random(),
                name: file.name,
                size: file.size,
                type: file.type,
                url: e.target.result as string,
                lastModified: file.lastModified,
              });
            }
          };

          reader.onerror = () => {
            alert(`Error reading file: ${file.name}`);
            resolve(null);
          };

          // For non-image files, we'll create a placeholder
          if (
            file.type === "application/pdf" ||
            file.name.toLowerCase().endsWith(".pdf")
          ) {
            resolve({
              id: Date.now() + Math.random(),
              name: file.name,
              size: file.size,
              type: file.type,
              url: null, // No preview for PDF
              lastModified: file.lastModified,
              isPDF: true,
            });
          } else {
            reader.readAsDataURL(file);
          }
        });
      });

      Promise.all(processedFiles).then((results) => {
        const validResults = results.filter(Boolean);
        if (validResults.length > 0) {
          const currentFiles =
            formData.unitTypeFields?.[fieldId] || [];
          const updatedFiles = Array.isArray(currentFiles)
            ? [...currentFiles, ...validResults]
            : validResults;

          updateFormData("unitTypeFields", {
            ...formData.unitTypeFields,
            [fieldId]: updatedFiles,
          });

          console.log(
            "Floor plans uploaded for field:",
            fieldId,
            validResults.map((f: any) => f.name),
          );
        }
      });
    },
    [formData.unitTypeFields, updateFormData],
  );

  // Remove floor plan handler (matching original)
  const handleRemoveFloorPlan = React.useCallback(
    (fieldId: string, fileId: number) => {
      const currentFiles =
        formData.unitTypeFields?.[fieldId] || [];
      const updatedFiles = currentFiles.filter(
        (file: any) => file.id !== fileId,
      );

      updateFormData("unitTypeFields", {
        ...formData.unitTypeFields,
        [fieldId]:
          updatedFiles.length > 0 ? updatedFiles : null,
      });
    },
    [formData.unitTypeFields, updateFormData],
  );

  // Format file size (matching original)
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      parseFloat((bytes / Math.pow(k, i)).toFixed(2)) +
      " " +
      sizes[i]
    );
  };

  // Render field function (matching original UnitInformationSection)
  const renderField = (field: FieldConfig) => {
    const currentValue =
      formData.unitTypeFields?.[field.id] ??
      field.defaultValue ??
      "";

    switch (field.type) {
      case "Text":
      case "text":
        return (
          <FloatingInput
            key={field.id}
            label={field.name + (field.mandatory ? " *" : "")}
            value={currentValue}
            onChange={(e) =>
              updateFormData("unitTypeFields", {
                ...formData.unitTypeFields,
                [field.id]: e.target.value,
              })
            }
            placeholder={
              field.placeholder ||
              `Enter ${field.name.toLowerCase()}`
            }
            required={field.mandatory}
          />
        );

      case "Number":
      case "number":
        return (
          <FloatingInput
            key={field.id}
            label={field.name + (field.mandatory ? " *" : "")}
            type="number"
            value={currentValue}
            onChange={(e) =>
              updateFormData("unitTypeFields", {
                ...formData.unitTypeFields,
                [field.id]: e.target.value,
              })
            }
            placeholder={
              field.placeholder ||
              `Enter ${field.name.toLowerCase()}`
            }
            required={field.mandatory}
          />
        );

      case "Email":
      case "email":
        return (
          <FloatingInput
            key={field.id}
            label={field.name + (field.mandatory ? " *" : "")}
            type="email"
            value={currentValue}
            onChange={(e) =>
              updateFormData("unitTypeFields", {
                ...formData.unitTypeFields,
                [field.id]: e.target.value,
              })
            }
            placeholder={
              field.placeholder ||
              `Enter ${field.name.toLowerCase()}`
            }
            required={field.mandatory}
          />
        );

      case "Date":
      case "date":
        return (
          <FloatingInput
            key={field.id}
            label={field.name + (field.mandatory ? " *" : "")}
            type="date"
            value={currentValue}
            onChange={(e) =>
              updateFormData("unitTypeFields", {
                ...formData.unitTypeFields,
                [field.id]: e.target.value,
              })
            }
            required={field.mandatory}
          />
        );

      case "Textarea":
      case "textarea":
        return (
          <FloatingTextarea
            key={field.id}
            label={field.name + (field.mandatory ? " *" : "")}
            value={currentValue}
            onChange={(e) =>
              updateFormData("unitTypeFields", {
                ...formData.unitTypeFields,
                [field.id]: e.target.value,
              })
            }
            placeholder={
              field.placeholder ||
              `Enter ${field.name.toLowerCase()}`
            }
            required={field.mandatory}
            rows={3}
          />
        );

      case "Dropdown":
      case "dropdown":
      case "select":
        const options = field.options || [];
        return (
          <FloatingSelect
            key={field.id}
            label={field.name + (field.mandatory ? " *" : "")}
            value={currentValue}
            onValueChange={(value) =>
              updateFormData("unitTypeFields", {
                ...formData.unitTypeFields,
                [field.id]: value,
              })
            }
            options={options.map((opt: string) => ({
              value: opt,
              label: opt,
            }))}
            placeholder={
              field.placeholder ||
              `Select ${field.name.toLowerCase()}`
            }
          />
        );

      case "Multi Selection Dropdown":
      case "multiselect":
        const multiselectOptions = field.options || [];
        const selectedValues = Array.isArray(currentValue)
          ? currentValue
          : currentValue
            ? [currentValue]
            : [];

        return (
          <div key={field.id} className="space-y-2">
            <Label>
              {field.name + (field.mandatory ? " *" : "")}
            </Label>
            <div className="p-3 overflow-y-auto border rounded-md max-h-40">
              <div className="space-y-2">
                {multiselectOptions.map((option: string) => (
                  <label
                    key={option}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedValues.includes(option)}
                      onChange={(e) => {
                        const newValues = e.target.checked
                          ? [...selectedValues, option]
                          : selectedValues.filter(
                            (v: string) => v !== option,
                          );
                        updateFormData("unitTypeFields", {
                          ...formData.unitTypeFields,
                          [field.id]: newValues,
                        });
                      }}
                      className="border-gray-300 rounded"
                    />
                    <span className="text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            {selectedValues.length > 0 && (
              <p className="text-sm text-blue-600">
                {selectedValues.length} option(s) selected:{" "}
                {selectedValues.join(", ")}
              </p>
            )}
          </div>
        );

      case "Toggle":
      case "boolean":
        return (
          <div
            key={field.id}
            className="flex items-center space-x-2"
          >
            <Switch
              id={field.id}
              checked={
                currentValue === true || currentValue === "true"
              }
              onCheckedChange={(checked) =>
                updateFormData("unitTypeFields", {
                  ...formData.unitTypeFields,
                  [field.id]: checked,
                })
              }
            />
            <Label
              htmlFor={field.id}
              className="cursor-pointer"
            >
              {field.name + (field.mandatory ? " *" : "")}
            </Label>
          </div>
        );

      case "Photo Upload":
      case "photo-upload":
        const photoFiles = Array.isArray(currentValue)
          ? currentValue
          : [];
        return (
          <div key={field.id} className="space-y-4">
            <Label>
              {field.name + (field.mandatory ? " *" : "")}
            </Label>

            {/* Photo Previews */}
            {photoFiles.length > 0 && (
              <div className="grid grid-cols-1 gap-4 mb-4 sm:grid-cols-2 lg:grid-cols-3">
                {photoFiles.map((file: any) => (
                  <div
                    key={file.id}
                    className="relative overflow-hidden transition-shadow duration-200 bg-white border border-gray-200 rounded-lg hover:shadow-md"
                  >
                    {/* Preview Area */}
                    <div className="relative flex items-center justify-center h-32 bg-gray-50">
                      <ImageWithFallback
                        src={file.url}
                        alt={file.name}
                        className="object-cover w-full h-full"
                      />

                      {/* Remove Button */}
                      <div className="absolute top-1 right-1">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() =>
                            handleRemovePhoto(field.id, file.id)
                          }
                          className="w-6 h-6 p-0 rounded-full bg-red-500/80 hover:bg-red-500 backdrop-blur-sm"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    {/* File Info */}
                    <div className="p-3">
                      <div className="flex items-start gap-2">
                        <Camera className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-medium text-gray-900 truncate"
                            title={file.name}
                          >
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Upload Area */}
            <div
              className="relative p-8 text-center transition-colors duration-300 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer hover:border-blue-400 bg-gray-50/50 hover:bg-blue-50/50"
              onClick={() =>
                document
                  .getElementById(`photo-upload-${field.id}`)
                  ?.click()
              }
            >
              <div className="text-gray-500">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full">
                  <Camera className="w-8 h-8 text-blue-600" />
                </div>
                <p className="mb-2 text-base font-medium">
                  {photoFiles.length > 0
                    ? "Add More Photos"
                    : field.placeholder || "Upload Photos"}
                </p>
                <p className="mb-1 text-sm">
                  Click or drag & drop multiple files
                </p>
                <p className="text-xs text-gray-400">
                  Supported: JPG, PNG, WebP (Max 10MB each)
                </p>
              </div>

              <input
                id={`photo-upload-${field.id}`}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = e.target.files;
                  if (files && files.length > 0) {
                    handlePhotoUpload(field.id, files);
                  }
                }}
              />
            </div>

            {/* File Count Summary */}
            {photoFiles.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-2 text-sm text-blue-600 rounded-lg bg-blue-50">
                <Camera className="w-4 h-4" />
                <span>
                  {photoFiles.length} photo
                  {photoFiles.length !== 1 ? "s" : ""} uploaded
                </span>
              </div>
            )}
          </div>
        );

      case "Floor Plan Upload":
      case "floor-plan-upload":
        const floorPlanFiles = Array.isArray(currentValue)
          ? currentValue
          : [];
        return (
          <div key={field.id} className="space-y-4">
            <Label>
              {field.name + (field.mandatory ? " *" : "")}
            </Label>

            {/* Floor Plan Previews */}
            {floorPlanFiles.length > 0 && (
              <div className="grid grid-cols-1 gap-4 mb-4 sm:grid-cols-2 lg:grid-cols-3">
                {floorPlanFiles.map((file: any) => (
                  <div
                    key={file.id}
                    className="relative overflow-hidden transition-shadow duration-200 bg-white border border-gray-200 rounded-lg hover:shadow-md"
                  >
                    {/* Preview Area */}
                    <div className="relative flex items-center justify-center h-32 bg-gray-50">
                      {file.isPDF ? (
                        <div className="text-center">
                          <FileText className="w-8 h-8 mx-auto mb-2 text-red-500" />
                          <span className="text-xs text-gray-600">
                            PDF Document
                          </span>
                        </div>
                      ) : file.url ? (
                        <ImageWithFallback
                          src={file.url}
                          alt={file.name}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="text-center">
                          <MapPin className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                          <span className="text-xs text-gray-600">
                            Floor Plan
                          </span>
                        </div>
                      )}

                      {/* Remove Button */}
                      <div className="absolute top-1 right-1">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() =>
                            handleRemoveFloorPlan(
                              field.id,
                              file.id,
                            )
                          }
                          className="w-6 h-6 p-0 rounded-full bg-red-500/80 hover:bg-red-500 backdrop-blur-sm"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    {/* File Info */}
                    <div className="p-3">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-medium text-gray-900 truncate"
                            title={file.name}
                          >
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Upload Area */}
            <div
              className="relative p-8 text-center transition-colors duration-300 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer hover:border-blue-400 bg-gray-50/50 hover:bg-blue-50/50"
              onClick={() =>
                document
                  .getElementById(
                    `floor-plan-upload-${field.id}`,
                  )
                  ?.click()
              }
            >
              <div className="text-gray-500">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full">
                  <MapPin className="w-8 h-8 text-blue-600" />
                </div>
                <p className="mb-2 text-base font-medium">
                  {floorPlanFiles.length > 0
                    ? "Add More Floor Plans"
                    : field.placeholder || "Upload Floor Plans"}
                </p>
                <p className="mb-1 text-sm">
                  Click or drag & drop multiple files
                </p>
                <p className="text-xs text-gray-400">
                  Supported: PDF, JPG, PNG, WebP, DWG (Max 50MB
                  each)
                </p>
              </div>

              <input
                id={`floor-plan-upload-${field.id}`}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg,application/pdf,image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = e.target.files;
                  if (files && files.length > 0) {
                    handleFloorPlanUpload(field.id, files);
                  }
                }}
              />
            </div>

            {/* File Count Summary */}
            {floorPlanFiles.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-2 text-sm text-blue-600 rounded-lg bg-blue-50">
                <MapPin className="w-4 h-4" />
                <span>
                  {floorPlanFiles.length} floor plan
                  {floorPlanFiles.length !== 1 ? "s" : ""}{" "}
                  uploaded
                </span>
              </div>
            )}
          </div>
        );

      default:
        return (
          <FloatingInput
            key={field.id}
            label={field.name + (field.mandatory ? " *" : "")}
            value={currentValue}
            onChange={(e) =>
              updateFormData("unitTypeFields", {
                ...formData.unitTypeFields,
                [field.id]: e.target.value,
              })
            }
            placeholder={
              field.placeholder ||
              `Enter ${field.name.toLowerCase()}`
            }
            required={field.mandatory}
          />
        );
    }
  };

  // Section renderers (matching original structure exactly)
  const renderGeneralSection = () => {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="mb-1 text-lg font-medium text-gray-900">
            General
          </h3>
          <p className="text-sm text-gray-600">
            Configure basic unit settings and location
            assignment
          </p>
        </div>

        <div className="space-y-6">
          {/* Unit Type Selection */}
          <div className="space-y-2">
            <Label>Unit Type *</Label>
            <Select
              value={formData.unitType}
              onValueChange={(value) =>
                updateFormData("unitType", value)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select unit type">
                  {selectedUnitType ? (
                    <div className="flex items-center gap-2">
                      <IconComponent className="w-4 h-4 text-primary" />
                      <span>{selectedUnitType.name}</span>
                    </div>
                  ) : (
                    "Select unit type"
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {UNIT_TYPES.map((type) => {
                  const TypeIcon = type.icon;
                  return (
                    <SelectItem key={type.id} value={type.id}>
                      <div className="flex items-center gap-2">
                        <TypeIcon className="w-4 h-4 text-primary" />
                        <span>{type.name}</span>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Unit Name & Description - Editable */}
          {selectedUnitType && (
            <div className="space-y-4">
              <FloatingInput
                label="Unit Name *"
                value={unitName}
                onChange={(e) => setUnitName(e.target.value)}
                placeholder="Enter unit name"
              />

              <FloatingTextarea
                label="Description"
                value={unitDescription}
                onChange={(e) =>
                  setUnitDescription(e.target.value)
                }
                placeholder="Enter unit description"
                rows={3}
              />
            </div>
          )}

          {/* Level Assignment */}
          <div className="space-y-4">
            <h4 className="text-base font-medium text-gray-800">
              Level Assignment
            </h4>

            {/* Property Selection */}
            <div className="space-y-2">
              <Label>Select Property *</Label>
              <Select
                value={selectedProperty}
                onValueChange={setSelectedProperty}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose property" />
                </SelectTrigger>
                <SelectContent>
                  {properties.map((property) => (
                    <SelectItem
                      key={property.id}
                      value={property.id}
                    >
                      {property.name} ({property.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Multi-select Levels */}
            {selectedProperty && (
              <div className="space-y-2">
                <Label>Select Levels *</Label>
                <div className="p-3 overflow-y-auto border rounded-md max-h-40">
                  <div className="grid grid-cols-4 gap-2">
                    {availableLevels.map((level) => (
                      <label
                        key={level}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={formData.levels.includes(
                            level,
                          )}
                          onChange={(e) => {
                            const newLevels = e.target.checked
                              ? [...formData.levels, level]
                              : formData.levels.filter(
                                (l) => l !== level,
                              );
                            updateFormData("levels", newLevels);
                          }}
                          className="border-gray-300 rounded"
                        />
                        <span className="text-sm">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {formData.levels.length > 0 && (
                  <p className="text-sm text-blue-600">
                    {formData.levels.length} level(s) selected:{" "}
                    {formData.levels.join(", ")}
                  </p>
                )}
              </div>
            )}

            {/* Units per Level */}
            <FloatingInput
              label="Number of Units per Level"
              type="number"
              value={formData.unitsPerLevel.toString()}
              onChange={(e) =>
                updateFormData(
                  "unitsPerLevel",
                  parseInt(e.target.value) || 1,
                )
              }
              placeholder="1"
              min="1"
            />

            {/* Preview */}
            {formData.levels.length > 0 && (
              <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                <h5 className="mb-2 font-medium text-blue-800">
                  Preview
                </h5>
                <div className="text-sm text-blue-700">
                  <p>
                    <strong>Total Units:</strong> {totalUnits}
                  </p>
                  <p>
                    <strong>Levels:</strong>{" "}
                    {formData.levels.join(", ")}
                  </p>
                  <p>
                    <strong>Units per Level:</strong>{" "}
                    {formData.unitsPerLevel}
                  </p>
                  <p>
                    <strong>Example Unit ID:</strong>{" "}
                    {generateUnitNamePreview()}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ID Assignment */}
          <div className="space-y-4">
            <h4 className="text-base font-medium text-gray-800">
              ID Assignment
            </h4>

            <div className="space-y-3">
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="unitIdMode"
                    value="auto"
                    checked={formData.unitIdMode === "auto"}
                    onChange={(e) =>
                      updateFormData(
                        "unitIdMode",
                        e.target.value,
                      )
                    }
                    className="text-primary"
                  />
                  <span>Smart ID Generation</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="unitIdMode"
                    value="custom"
                    checked={formData.unitIdMode === "custom"}
                    onChange={(e) =>
                      updateFormData(
                        "unitIdMode",
                        e.target.value,
                      )
                    }
                    className="text-primary"
                  />
                  <span>Custom</span>
                </label>
              </div>

              {/* Smart ID Generation Info */}
              {formData.unitIdMode === "auto" &&
                templateConfig && (
                  <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                    <div className="text-sm text-blue-700">
                      <p className="mb-2 font-medium">
                        Smart ID Configuration
                      </p>
                      <p>
                        <strong>Prefix:</strong>{" "}
                        {templateConfig.codePrefix}
                      </p>
                      <p>
                        <strong>Starting Number:</strong>{" "}
                        {templateConfig.startingNumber}
                      </p>
                      <p>
                        <strong>Digits:</strong>{" "}
                        {templateConfig.digits}
                      </p>
                      <p>
                        <strong>Pattern:</strong>{" "}
                        {templateConfig.autoNamingPattern}
                      </p>
                      <p>
                        <strong>Reset per Level:</strong>{" "}
                        {templateConfig.resetNumberPerLevel
                          ? "Yes"
                          : "No"}
                      </p>
                    </div>
                  </div>
                )}

              {/* Custom ID Fields */}
              {formData.unitIdMode === "custom" && (
                <div>
                  <FloatingInput
                    label="Custom Unit ID Prefix"
                    value={formData.customUnitId}
                    onChange={(e) =>
                      updateFormData(
                        "customUnitId",
                        e.target.value,
                      )
                    }
                    placeholder="UNIT"
                  />
                  <p className="flex items-center gap-1 mt-1 text-xs text-amber-600">
                    <span>ℹ️</span>
                    <span>
                      Sequential numbers will be added
                      automatically for batch creation (e.g.,
                      UNIT01, UNIT02, UNIT03...)
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderUnitInformationSection = () => {
    // Get template config for field definitions (matching original)
    const defaultFields =
      templateConfigService.getDefaultFields(formData.unitType);
    const customFields = templateConfigService.getCustomFields(
      formData.unitType,
    );

    // Combine default and custom fields (matching original)
    const allFields = [...defaultFields, ...customFields];

    return (
      <div className="space-y-6">
        <div>
          <h3 className="mb-1 text-lg font-medium text-gray-900">
            Unit Information
          </h3>
          <p className="text-sm text-gray-600">
            Configure detailed field settings that will apply to
            all generated units
          </p>
        </div>

        <div className="space-y-6">
          {allFields.length > 0 ? (
            allFields.map(renderField)
          ) : (
            <div className="py-8 text-center text-gray-500">
              <p>No fields configured for this unit type.</p>
              <p className="text-sm">
                Configure fields in Unit Template Configuration
                to see them here.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderUnitSettingsSection = () => {
    // Get advanced configuration from template service (matching original)
    const advancedConfig =
      templateConfigService.getAdvancedConfig(
        formData.unitType,
      );

    const handleAdvancedConfigChange = (
      key: string,
      value: boolean,
    ) => {
      updateFormData("advancedConfig", {
        ...formData.advancedConfig,
        [key]: value,
      });
    };

    return (
      <div className="space-y-6">
        <div>
          <h3 className="mb-1 text-lg font-medium text-gray-900">
            Unit Settings
          </h3>
          <p className="text-sm text-gray-600">
            Configure advanced permissions, module access, and
            additional settings
          </p>
        </div>

        <div className="space-y-8">
          {/* Assignment Permissions */}
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-medium text-gray-800">
                Assignment Permissions
              </h4>
              <p className="text-sm text-gray-600">
                Configure who can be assigned to units of this
                type
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">Employees</Label>
                <Switch
                  checked={
                    formData.advancedConfig?.assignEmployees ||
                    advancedConfig.assignEmployees
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "assignEmployees",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">Residents</Label>
                <Switch
                  checked={
                    formData.advancedConfig?.assignResidents !==
                      undefined
                      ? formData.advancedConfig.assignResidents
                      : advancedConfig.assignResidents
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "assignResidents",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">Tenants</Label>
                <Switch
                  checked={
                    formData.advancedConfig?.assignTenants !==
                      undefined
                      ? formData.advancedConfig.assignTenants
                      : advancedConfig.assignTenants
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "assignTenants",
                      checked,
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* Module Access */}
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-medium text-gray-800">
                Module Access
              </h4>
              <p className="text-sm text-gray-600">
                Configure which modules can access and interact
                with this unit type
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">E-Billing</Label>
                <Switch
                  checked={
                    formData.advancedConfig?.ebillingModule !==
                      undefined
                      ? formData.advancedConfig.ebillingModule
                      : advancedConfig.ebillingModule
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "ebillingModule",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">
                  IoT/Access
                </Label>
                <Switch
                  checked={
                    formData.advancedConfig?.accessModule ||
                    advancedConfig.accessModule
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "accessModule",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">
                  Maintenance
                </Label>
                <Switch
                  checked={
                    formData.advancedConfig
                      ?.maintenanceModule ||
                    advancedConfig.maintenanceModule
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "maintenanceModule",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">Facility</Label>
                <Switch
                  checked={
                    formData.advancedConfig?.facilityModule !==
                      undefined
                      ? formData.advancedConfig.facilityModule
                      : advancedConfig.facilityModule
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "facilityModule",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">Tenants</Label>
                <Switch
                  checked={
                    formData.advancedConfig?.tenantModule !==
                      undefined
                      ? formData.advancedConfig.tenantModule
                      : advancedConfig.tenantModule
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "tenantModule",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">Visitors</Label>
                <Switch
                  checked={
                    formData.advancedConfig?.visitorModule !==
                      undefined
                      ? formData.advancedConfig.visitorModule
                      : advancedConfig.visitorModule
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "visitorModule",
                      checked,
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* Additional Settings */}
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-medium text-gray-800">
                Additional Settings
              </h4>
              <p className="text-sm text-gray-600">
                Configure QR code requirements and user
                visibility settings
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">
                  Unit QR Code Required
                </Label>
                <Switch
                  checked={
                    formData.advancedConfig?.qrCodeRequired ||
                    advancedConfig.qrCodeRequired
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "qrCodeRequired",
                      checked,
                    )
                  }
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50">
                <Label className="font-medium">
                  Display in Mobile App
                </Label>
                <Switch
                  checked={
                    formData.advancedConfig?.visibleForUsers !==
                      undefined
                      ? formData.advancedConfig.visibleForUsers
                      : advancedConfig.visibleForUsers
                  }
                  onCheckedChange={(checked) =>
                    handleAdvancedConfigChange(
                      "visibleForUsers",
                      checked,
                    )
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render content function (matching original structure)
  const renderContent = () => {
    switch (activeSection) {
      case "quantity":
        return renderGeneralSection();
      case "details":
        return renderUnitInformationSection();
      case "settings":
        return renderUnitSettingsSection();
      default:
        return renderGeneralSection();
    }
  };

  if (!isOpen) return null;

  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      placement="right"
      width="55%"
      closable={false}
      mask={true}
      maskClosable={true}
      destroyOnClose={false}
      className="unit-add-drawer"
      styles={{
        body: {
          padding: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }
      }}
    >
      {/* Drawer */}
      <div
        className="flex flex-col h-full border shadow-2xl rounded-xl border-gray-200/50 bg-gradient-card"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                <Plus className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  Add Unit
                </h3>
                <p className="text-sm text-muted-foreground">
                  Create multiple units with bulk configuration
                  and settings
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 text-gray-500 transition-all duration-200 rounded-md hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Content Area - Sidebar and Content Side by Side (matching original) */}
        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <div
            className={`${sidebarCollapsed ? "w-16" : "w-64"} transition-all duration-300 border-r border-gray-200/50 bg-gray-50/80 backdrop-blur-md flex flex-col`}
          >
            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto sidebar-scroll">
              <div className="p-4 transition-all duration-300">
                {/* Navigation */}
                <nav className="px-0 space-y-1">
                  {sidebarSections.map((section) => {
                    const IconComponent = section.icon;
                    const isActive =
                      activeSection === section.id;

                    if (sidebarCollapsed) {
                      return (
                        <Button
                          key={section.id}
                          variant="ghost"
                          onClick={() =>
                            setActiveSection(section.id)
                          }
                          className={`w-full h-11 p-2 mx-0 rounded-lg transition-all duration-200 group ${isActive
                            ? "bg-blue-50 hover:bg-blue-100"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800"
                            }`}
                          title={section.label}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive
                              ? "text-primary"
                              : "text-[#374151] hover:text-primary"
                              }`}
                          >
                            <IconComponent className="w-4 h-4" />
                          </div>

                          {/* Tooltip for collapsed mode */}
                          <div className="absolute left-full ml-3 px-2 py-1 bg-black text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-[10000] shadow-sm">
                            {section.label}
                          </div>
                        </Button>
                      );
                    }

                    return (
                      <Button
                        key={section.id}
                        variant="ghost"
                        onClick={() =>
                          setActiveSection(section.id)
                        }
                        className={`w-full justify-start h-11 rounded-lg transition-all duration-200 ${isActive
                          ? "bg-primary/10 text-primary"
                          : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                          }`}
                      >
                        <IconComponent className="w-4 h-4 mr-3" />
                        <span className="font-medium truncate">
                          {section.label}
                        </span>
                      </Button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Sidebar Bottom - Toggle Button */}
            <div className="p-4 transition-all duration-300 border-t border-gray-200/50 shrink-0">
              {sidebarCollapsed ? (
                <button
                  onClick={toggleSidebar}
                  className="flex items-center justify-center w-full h-8 text-gray-700 transition-all duration-200 rounded-lg hover:text-gray-900 hover:bg-gray-100"
                  title="Expand sidebar"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <Button
                  variant="ghost"
                  onClick={toggleSidebar}
                  className="justify-start w-full h-8 text-gray-500 transition-all duration-200 rounded-lg hover:text-gray-700 hover:bg-gray-100"
                >
                  <ChevronLeft className="w-4 h-4 mr-3" />
                  <span>Collapse</span>
                </Button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col flex-1">
            {/* Content */}
            <div className="flex-1 p-6 overflow-y-auto bg-white sidebar-scroll">
              {renderContent()}
            </div>
          </div>
        </div>

        {/* Footer with Action Buttons - Full Width Under Both Sidebar and Content (matching original) */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl shrink-0">
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={handleCancel}
              className="px-6 py-2 bg-white border-gray-300 shadow-sm text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </Button>

            <Button
              onClick={handleCreateUnit}
              disabled={buttonState !== "idle"}
              className="px-6 py-2 bg-[#2B7FFF] hover:bg-[#1D4ED8] text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {buttonState === "idle" && "Create"}
              {buttonState === "creating" && "Creating..."}
              {buttonState === "created" && `Created! (${countdown})`}
            </Button>
          </div>
        </div>
      </div>
    </Drawer>
  );
};