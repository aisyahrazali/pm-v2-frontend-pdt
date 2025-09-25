import { Drawer } from "antd";
import { Building2, Check, ChevronLeft, ChevronRight, Edit3, Home, ImageIcon, Loader2, Trash2, Upload, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { FloatingCombinedInput } from "../../../../components/ui/floating-combined-input";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { FloatingSelect } from "../../../../components/ui/floating-select";
import { Switch } from "../../../../components/ui/switch";
import { useToast } from "../../../../components/ui/ToastUtils";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../../components/ui/tooltip";

type ButtonState = 'create' | 'creating' | 'created';

export type DrawerSize = "30%" | "40%" | "50%" | "55%" | "60%" | "70%" | "80%" | "90%";

interface PropertyAddDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onPropertyCreated?: (property: any) => void; // Add callback for property creation
  size?: DrawerSize;
}

// Unit Type Interface
interface UnitType {
  id: string;
  type: string;
  quantity: number;
}

// Level Interface
interface Level {
  id: string;
  name: string;
  unitTypes: UnitType[];
  isExpanded?: boolean;
  unitCount: number;
}

// Level Setup Interface
interface LevelSetup {
  id: string;
  name: string;
  levelType: string;
}

// Level Type Interface  
interface LevelTypeData {
  id: string;
  name: string;
  description: string;
  defaultUnitTypes: string[];
}

// Form Data Interface
interface PropertyFormData {
  propertyName: string;
  propertyType: string;
  blockStreetPrefix: string;
  levels: Level[];
  levelSetups: LevelSetup[];
  // Level naming configuration
  levelNamingRules: {
    totalLevels: number;
    basementLevels: number;
    groundLevels: string;
    groundFloorLabel: "G" | "0" | "1";
    skipLevels: number[];
    labelTopAsPH: boolean;
  };
  // Unit configuration
  sameUnitTypesForAllLevels: boolean;
  globalUnitTypes: UnitType[];
  // Property image configuration
  propertyImage: File | null;
  propertyImagePreview: string | null;
}

const getDefaultFormData = (): PropertyFormData => ({
  propertyName: "",
  propertyType: "",
  blockStreetPrefix: "",
  levels: [],
  levelSetups: [],
  levelNamingRules: {
    totalLevels: 0,
    basementLevels: 0,
    groundLevels: "0",
    groundFloorLabel: "G",
    skipLevels: [],
    labelTopAsPH: false,
  },
  sameUnitTypesForAllLevels: true,
  globalUnitTypes: [],
  propertyImage: null,
  propertyImagePreview: null,
});

// Helper functions
const getPropertyTypeOptions = () => {
  return [
    { value: "residential-highrise", label: "Residential – High-Rise" },
    { value: "residential-landed", label: "Residential – Landed" },
    { value: "commercial-retail", label: "Commercial – Retail" },
    { value: "commercial-office", label: "Commercial – Office" },
    { value: "commercial-mall", label: "Commercial – Mall" },
    { value: "hospitality", label: "Hospitality" },
    { value: "healthcare", label: "Healthcare" },
    { value: "industrial", label: "Industrial" },
    { value: "parking", label: "Parking" },
    { value: "facility", label: "Facility" },
    { value: "standalone-unit", label: "Standalone Unit" },
    { value: "open-area", label: "Open Area" },
  ];
};

// Helper function for penthouse toggle
const showPenthouseToggle = (propertyType: string, totalLevels: number): boolean => {
  return totalLevels > 1 && [
    "residential-highrise",
    "hospitality"
  ].includes(propertyType);
};

// Helper function to check if property type is landed
const isLandedType = (propertyType: string): boolean => {
  return [
    "residential-landed",
    "industrial",
    "standalone-unit",
    "open-area"
  ].includes(propertyType);
};

// Helper function to get level types
const getLevelTypes = (): LevelTypeData[] => {
  return [
    {
      id: "empty",
      name: "Empty Level",
      description: "Vacant or unused level with no assigned units",
      defaultUnitTypes: []
    },
    {
      id: "residential",
      name: "Residential",
      description: "Standard residential floors with living units",
      defaultUnitTypes: ["studio", "1-bedroom", "2-bedroom", "3-bedroom"]
    },
    {
      id: "commercial",
      name: "Commercial",
      description: "Commercial spaces for businesses and offices",
      defaultUnitTypes: ["office", "retail", "showroom"]
    },
    {
      id: "retail",
      name: "Retail",
      description: "Retail and shopping spaces",
      defaultUnitTypes: ["shop", "restaurant", "café"]
    },
    {
      id: "parking",
      name: "Parking",
      description: "Vehicle parking levels",
      defaultUnitTypes: ["car-park", "motorcycle-park", "visitor-park"]
    },
    {
      id: "amenity",
      name: "Amenity",
      description: "Building amenities and facilities",
      defaultUnitTypes: ["gym", "pool", "function-hall", "playground"]
    },
    {
      id: "service",
      name: "Service",
      description: "Service and utility areas",
      defaultUnitTypes: ["maintenance", "storage", "utility"]
    },
    {
      id: "lobby",
      name: "Lobby",
      description: "Entrance and reception areas",
      defaultUnitTypes: ["lobby", "reception", "mailroom"]
    }
  ];
};

// Helper function to auto-assign level type based on property type and level name
const getAutoAssignedLevelType = (propertyType: string, levelName: string, levelIndex: number, _totalLevels: number): string => {
  const lowerLevelName = levelName.toLowerCase();

  // Debug logging to see what's happening - with more detail
  console.log(`🔍 DEBUGGING AUTO-ASSIGNMENT:`);
  console.log(`   Level: "${levelName}"`);
  console.log(`   Lowercase: "${lowerLevelName}"`);
  console.log(`   Property: ${propertyType}`);
  console.log(`   Index: ${levelIndex}`);

  // Basement levels - default to parking for all property types
  if (lowerLevelName.includes("basement")) {
    console.log(`🕳️ BASEMENT DETECTED: ${levelName} -> parking`);
    return "parking";
  }

  // Ground level - context-aware assignment based on property type
  if (lowerLevelName.includes("ground")) {
    // For landed properties, ground level should be residential
    if (isLandedType(propertyType)) {
      console.log(`🏠 GROUND LEVEL (LANDED PROPERTY) DETECTED: ${levelName} -> residential`);
      return "residential";
    } else {
      // For multi-level properties, ground level should be lobby
      console.log(`🌍 GROUND LEVEL (MULTI-LEVEL PROPERTY) DETECTED: ${levelName} -> lobby`);
      return "lobby";
    }
  }

  // Penthouse - usually residential
  if (lowerLevelName.includes("penthouse")) {
    console.log(`🏰 PENTHOUSE DETECTED: ${levelName} -> residential`);
    return "residential";
  }

  // Upper levels - based on property type
  console.log(`🏢 UPPER LEVEL DETECTED: ${levelName} -> processing by property type...`);

  let assignedType = "";
  switch (propertyType) {
    case "residential-highrise":
      assignedType = "residential";
      break;
    case "commercial-office":
      assignedType = "commercial";
      break;
    case "commercial-retail":
    case "commercial-mall":
      assignedType = "retail";
      break;
    case "hospitality":
      assignedType = "residential"; // Hotel rooms
      break;
    case "industrial":
      assignedType = "commercial";
      break;
    case "healthcare":
      assignedType = "commercial";
      break;
    case "facility":
      assignedType = "amenity";
      break;
    case "parking":
      assignedType = "parking";
      break;
    case "residential-landed":
      assignedType = "residential";
      break;
    case "standalone-unit":
      assignedType = "commercial";
      break;
    default:
      assignedType = ""; // No auto-assignment for unknown types
  }

  console.log(`📋 FINAL ASSIGNMENT: ${levelName} -> ${assignedType} (property-type-based)`);
  return assignedType;
};

// Helper function to get unit type options
const getUnitTypeOptions = () => {
  return [
    {
      category: "Residential",
      options: [
        { value: "studio", label: "Studio Apartment" },
        { value: "1-bedroom", label: "1 Bedroom" },
        { value: "2-bedroom", label: "2 Bedroom" },
        { value: "3-bedroom", label: "3 Bedroom" },
        { value: "4-bedroom", label: "4 Bedroom" },
        { value: "5-bedroom", label: "5 Bedroom" },
        { value: "penthouse", label: "Penthouse" },
        { value: "duplex", label: "Duplex" },
        { value: "loft", label: "Loft" }
      ]
    },
    {
      category: "Commercial",
      options: [
        { value: "office", label: "Office Space" },
        { value: "retail", label: "Retail Unit" },
        { value: "showroom", label: "Showroom" },
        { value: "warehouse", label: "Warehouse" },
        { value: "workshop", label: "Workshop" }
      ]
    },
    {
      category: "Food & Beverage",
      options: [
        { value: "restaurant", label: "Restaurant" },
        { value: "café", label: "Café" },
        { value: "bar", label: "Bar" },
        { value: "food-court", label: "Food Court" }
      ]
    },
    {
      category: "Amenities",
      options: [
        { value: "gym", label: "Gymnasium" },
        { value: "pool", label: "Swimming Pool" },
        { value: "function-hall", label: "Function Hall" },
        { value: "playground", label: "Playground" },
        { value: "garden", label: "Garden" },
        { value: "library", label: "Library" }
      ]
    },
    {
      category: "Parking",
      options: [
        { value: "car-park", label: "Car Parking" },
        { value: "motorcycle-park", label: "Motorcycle Parking" },
        { value: "visitor-park", label: "Visitor Parking" },
        { value: "handicap-park", label: "Handicap Parking" }
      ]
    },
    {
      category: "Service",
      options: [
        { value: "maintenance", label: "Maintenance Room" },
        { value: "storage", label: "Storage" },
        { value: "utility", label: "Utility Room" },
        { value: "lobby", label: "Lobby" },
        { value: "reception", label: "Reception" },
        { value: "mailroom", label: "Mail Room" }
      ]
    }
  ];
};

// Helper function to get level display label with dynamic G/B/PH indicators
const _getLevelDisplayLabel = (level: LevelSetup, index: number, _totalLevels: number, levelNamingRules: any) => {
  const lowerName = level.name.toLowerCase();

  // Check if this is the ground floor based on user selection
  if (levelNamingRules.groundLevels === "G" && lowerName.includes("ground")) {
    return `${level.name} (G)`;
  }

  // Check if this is a basement
  if (lowerName.includes("basement")) {
    return `${level.name} (B)`;
  }

  // Check if this is penthouse
  if (lowerName.includes("penthouse") || levelNamingRules.labelTopAsPH && index === 0) {
    return `${level.name} (PH)`;
  }

  return level.name;
};

// Add void call to acknowledge intentionally unused function
void (_getLevelDisplayLabel);

// Main component
export function PropertyAddDrawer({
  isOpen,
  onClose,
  onPropertyCreated,
  size = "55%",
}: PropertyAddDrawerProps) {
  const [activeSection, setActiveSection] = useState("property-information");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [buttonState, setButtonState] = useState<ButtonState>('create');
  const [countdown, setCountdown] = useState(0);

  const [formData, setFormData] = useState<PropertyFormData>(getDefaultFormData);
  const toast = useToast();

  // Use refs to track previous values and prevent infinite loops
  const prevLevelConfigRef = useRef({
    totalLevels: 0,
    basementLevels: 0,
    groundLevels: "0",
    labelTopAsPH: false,
    propertyType: ""
  });

  // Auto-generate levelSetups when level naming rules change
  useEffect(() => {
    const currentLevelConfig = {
      totalLevels: formData.levelNamingRules.totalLevels,
      basementLevels: formData.levelNamingRules.basementLevels,
      groundLevels: formData.levelNamingRules.groundLevels,
      labelTopAsPH: formData.levelNamingRules.labelTopAsPH,
      propertyType: formData.propertyType
    };

    // Only proceed if the configuration has actually changed
    const hasChanged = JSON.stringify(currentLevelConfig) !== JSON.stringify(prevLevelConfigRef.current);

    if (!hasChanged) {
      return;
    }

    console.log("🔄 Level generation useEffect triggered");
    console.log("📊 Current state:", currentLevelConfig);

    // Update the previous config ref
    prevLevelConfigRef.current = currentLevelConfig;

    const { totalLevels, basementLevels, groundLevels, labelTopAsPH } = formData.levelNamingRules;
    const { propertyType } = formData;

    const generateLevelSetups = () => {
      if (totalLevels <= 0) {
        return [];
      }

      const levelSetups: LevelSetup[] = [];
      const aboveGroundLevels = totalLevels - basementLevels;

      console.log("🏗️ Generating levels:", { totalLevels, basementLevels, aboveGroundLevels });

      // Generate levels from top to bottom
      let levelCounter = totalLevels;

      // Add penthouse if enabled and applicable
      if (labelTopAsPH && aboveGroundLevels > 1) {
        levelSetups.push({
          id: `level-${levelCounter}`,
          name: "Penthouse",
          levelType: ""
        });
        console.log("🏰 Added Penthouse level");
        levelCounter--;
      }

      // Add regular above-ground levels (excluding ground)
      const startLevel = labelTopAsPH ? aboveGroundLevels - 1 : aboveGroundLevels;
      for (let i = startLevel; i > 1; i--) {
        levelSetups.push({
          id: `level-${levelCounter}`,
          name: `Level ${i}`,
          levelType: ""
        });
        console.log(`🏢 Added Level ${i}`);
        levelCounter--;
      }

      // Add ground level if there are above-ground levels
      if (aboveGroundLevels >= 1) {
        let groundName = "Ground";
        if (groundLevels === "G") {
          groundName = "Ground";
        } else if (groundLevels === "0") {
          groundName = "Ground (Level 0)";
        } else if (groundLevels === "1") {
          groundName = "Ground (Level 1)";
        } else if (groundLevels === "2") {
          groundName = "Ground (Level 2)";
        }

        levelSetups.push({
          id: `level-${levelCounter}`,
          name: groundName,
          levelType: ""
        });
        console.log(`🌍 Added Ground level: ${groundName}`);
        levelCounter--;
      }

      // Add basement levels
      for (let i = 1; i <= basementLevels; i++) {
        levelSetups.push({
          id: `level-${levelCounter}`,
          name: `Basement ${i}`,
          levelType: ""
        });
        console.log(`🕳️ Added Basement ${i}`);
        levelCounter--;
      }

      console.log("📋 Generated level structure:", levelSetups.map(l => l.name));
      return levelSetups;
    };

    const newLevelSetups = generateLevelSetups();

    // Only update if the structure has changed
    const currentStructure = JSON.stringify(formData.levelSetups.map(l => ({ id: l.id, name: l.name })));
    const newStructure = JSON.stringify(newLevelSetups.map(l => ({ id: l.id, name: l.name })));

    if (currentStructure !== newStructure) {
      console.log("🚀 Level structure changed, updating with auto-assignments...");

      // Update state immediately to avoid setTimeout issues
      setFormData(prev => ({
        ...prev,
        levelSetups: newLevelSetups.map((newLevel, index) => {
          // Preserve existing level type assignments if the level exists
          const existingLevel = prev.levelSetups.find(existing => existing.id === newLevel.id);

          // Auto-assign level type for all levels when property type is available
          let autoAssignedLevelType = "";
          if (propertyType) {
            autoAssignedLevelType = getAutoAssignedLevelType(
              propertyType,
              newLevel.name,
              index,
              newLevelSetups.length
            );
            console.log(`✅ Assigned ${newLevel.name} -> ${autoAssignedLevelType}`);
          } else {
            console.log(`⚠️ No property type set, skipping auto-assignment for ${newLevel.name}`);
          }

          return {
            ...newLevel,
            levelType: autoAssignedLevelType || existingLevel?.levelType || ""
          };
        })
      }));
    } else {
      console.log("⏭️ No changes in level structure, skipping update");
    }
  }, [
    formData.levelNamingRules.totalLevels,
    formData.levelNamingRules.basementLevels,
    formData.levelNamingRules.groundLevels,
    formData.levelNamingRules.labelTopAsPH,
    formData.propertyType
  ]);

  const sidebarSections = [
    {
      id: "property-information",
      label: "Property Information",
      step: 1,
    },
    {
      id: "level-type-assignment",
      label: "Level Type Assignment",
      step: 2,
    },
  ];

  const handleInputChange = (field: string, value: string | boolean | number | typeof formData.levelNamingRules) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Reset level configuration when property type changes
    if (field === "propertyType") {
      setFormData(prev => ({
        ...prev,
        propertyType: value as string,
        levelNamingRules: {
          totalLevels: 0,
          basementLevels: 0,
          groundLevels: "0",
          groundFloorLabel: "G",
          skipLevels: [],
          labelTopAsPH: false,
        }
      }));
    }

    // Auto-generate abbreviation for property name
    if (field === "propertyName" && typeof value === "string") {
      const words = value.trim().split(/\s+/);
      let abbreviation = "";

      if (words.length === 1) {
        abbreviation = words[0].substring(0, 3).toUpperCase();
      } else if (words.length === 2) {
        abbreviation = (words[0].substring(0, 2) + words[1].substring(0, 2)).toUpperCase();
      } else if (words.length >= 3) {
        abbreviation = words.slice(0, 4).map(word => word[0]).join("").toUpperCase();
      }

      setFormData(prev => ({
        ...prev,
        blockStreetPrefix: abbreviation
      }));
    }

    // Handle level naming rules changes with validation for landed properties
    if (field === "levelNamingRules") {
      const newRules = value as typeof formData.levelNamingRules;

      // For landed properties, enforce maximum 1 level
      if (isLandedType(formData.propertyType) && newRules.totalLevels > 1) {
        console.log(`🚫 Landed property type "${formData.propertyType}" cannot have more than 1 level. Resetting to 1.`);
        setFormData(prev => ({
          ...prev,
          levelNamingRules: {
            ...newRules,
            totalLevels: 1,
            basementLevels: 0, // No basements allowed for single level
            labelTopAsPH: false // No penthouse for single level
          }
        }));
        return;
      }

      setFormData(prev => ({
        ...prev,
        levelNamingRules: newRules
      }));
    }
  };

  const handleLevelSetupChange = (levelId: string, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      levelSetups: prev.levelSetups.map((level) =>
        level.id === levelId ? { ...level, [field]: value } : level
      ),
    }));
  };

  // Handler for Auto-Assign All button
  // This function will be used in a future update to add auto-assign functionality
  const _handleAutoAssignAll = () => {
    if (!formData.propertyType) return;

    setFormData(prev => ({
      ...prev,
      levelSetups: prev.levelSetups.map((level, index) => ({
        ...level,
        levelType: getAutoAssignedLevelType(
          formData.propertyType,
          level.name,
          index,
          prev.levelSetups.length
        )
      }))
    }));
  };

  // Add void call to acknowledge intentionally unused function
  void (_handleAutoAssignAll);

  // Check if step 1 (property information) is completed
  const isStep1Completed = () => {
    return !!(
      formData.propertyName.trim() &&
      formData.propertyType &&
      formData.blockStreetPrefix.trim()
    );
  };

  // Check if step 2 (level type assignment) is completed
  const isStep2Completed = () => {
    // If no levels are configured (like for open-area), consider it completed
    if (formData.levelSetups.length === 0) {
      return true;
    }

    // All levels must have a level type assigned
    return formData.levelSetups.every(level => level.levelType.trim() !== "");
  };

  // Check if all mandatory fields are filled
  const isMandatoryFieldsFilled = () => {
    return isStep1Completed();
  };

  // Check if level type assignment step is completed
  const isLevelTypeAssignmentCompleted = () => {
    return isStep2Completed();
  };

  // Check if all steps are completed (for final Create button)
  const isAllStepsCompleted = () => {
    return isMandatoryFieldsFilled() && isLevelTypeAssignmentCompleted();
  };

  // Determine what button to show and its state
  const getButtonConfig = () => {
    if (activeSection === "property-information") {
      // In property information step
      if (isMandatoryFieldsFilled()) {
        return {
          text: "Next",
          action: "next",
          disabled: false
        };
      } else {
        return {
          text: "Next",
          action: "next",
          disabled: true
        };
      }
    } else {
      // In level type assignment step
      if (isAllStepsCompleted()) {
        return {
          text: buttonState === 'create' ? 'Create' :
            buttonState === 'creating' ? 'Creating...' :
              `Created (${countdown})`,
          action: "create",
          disabled: buttonState !== 'create'
        };
      } else {
        return {
          text: "Create",
          action: "create",
          disabled: true
        };
      }
    }
  };

  // Handler for Next button
  const handleNext = () => {
    if (activeSection === "property-information" && isMandatoryFieldsFilled()) {
      setActiveSection("level-type-assignment");
    }
  };

  const handleSaveChanges = () => {
    const buttonConfig = getButtonConfig();

    if (buttonConfig.action === "next") {
      handleNext();
      return;
    }

    if (!isAllStepsCompleted() || buttonState !== 'create') return;

    setButtonState('creating');

    // Simulate API call
    setTimeout(() => {
      console.log("Saving property data:", formData);

      // Create property object to add to table
      const newProperty = {
        id: `property-${Date.now()}`,
        propertyName: formData.propertyName,
        propertyType: formData.propertyType,
        blockStreetPrefix: formData.blockStreetPrefix,
        totalLevels: formData.levelNamingRules.totalLevels,
        totalUnits: formData.levelSetups.reduce((total, level) => {
          const levelType = getLevelTypes().find(lt => lt.id === level.levelType);
          return total + (levelType?.defaultUnitTypes.length || 0) * Math.floor(Math.random() * 20) + 1;
        }, 0),
        occupancyRate: Math.floor(Math.random() * 40) + 60, // Random occupancy between 60-100%
        monthlyRevenue: Math.floor(Math.random() * 50000) + 20000, // Random revenue
        status: "Active",
        location: "Kuala Lumpur", // Default location
        createdDate: new Date().toLocaleDateString('en-GB'), // DD/MM/YYYY format
        levels: formData.levelSetups,
        levelNamingRules: formData.levelNamingRules
      };

      // Call the callback to add the property to the table
      if (onPropertyCreated) {
        onPropertyCreated(newProperty);
      }

      // Show success toast notification
      toast.createSuccess(formData.propertyName);

      setButtonState('created');
      setCountdown(3);

      // Start countdown
      const countdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            // Reset form data to default values
            setFormData(getDefaultFormData());
            setActiveSection("property-information");
            onClose();
            // Reset button states after closing
            setTimeout(() => {
              setButtonState('create');
              setCountdown(0);
            }, 100);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1500);
  };

  const handleCancel = () => {
    // Clean up any image preview URLs to prevent memory leaks
    if (formData.propertyImagePreview) {
      URL.revokeObjectURL(formData.propertyImagePreview);
    }

    setFormData(getDefaultFormData());
    setButtonState('create');
    setCountdown(0);
    setActiveSection("property-information");
    onClose();
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Property Image Upload Handlers
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, or WebP)');
        return;
      }

      // Validate file size (5MB limit)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        alert('Image file size must be less than 5MB');
        return;
      }

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);

      setFormData(prev => ({
        ...prev,
        propertyImage: file,
        propertyImagePreview: previewUrl
      }));
    }
  };

  const handleImageRemove = () => {
    // Clean up the preview URL to prevent memory leaks
    if (formData.propertyImagePreview) {
      URL.revokeObjectURL(formData.propertyImagePreview);
    }

    setFormData(prev => ({
      ...prev,
      propertyImage: null,
      propertyImagePreview: null
    }));
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const files = event.dataTransfer.files;

    if (files.length > 0) {
      const file = files[0];

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, or WebP)');
        return;
      }

      // Validate file size (5MB limit)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        alert('Image file size must be less than 5MB');
        return;
      }

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);

      setFormData(prev => ({
        ...prev,
        propertyImage: file,
        propertyImagePreview: previewUrl
      }));
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case "property-information":
        return (
          <div className="space-y-6">
            <div className="space-y-1">
              <h4 className="font-semibold text-gray-900">Property Information</h4>
              <p className="text-sm text-gray-600">Configure basic property details and classification</p>
            </div>

            <div className="space-y-4">
              <FloatingCombinedInput
                label="Property Name"
                rightLabel="Prefix"
                value={formData.propertyName}
                rightValue={formData.blockStreetPrefix}
                onChange={(value) => handleInputChange("propertyName", value)}
                onRightChange={(value) => handleInputChange("blockStreetPrefix", value)}
                rightMaxLength={10}
                className="w-full"
                required
                placeholder="Enter property name"
                rightPlaceholder="BLK/STR"
              />

              <FloatingSelect
                label="Property Type"
                options={getPropertyTypeOptions()}
                value={formData.propertyType}
                onChange={(value) => handleInputChange("propertyType", value)}
                className="w-full"
                required
              />

              {/* Property Image Upload Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-6 h-6 bg-blue-100 rounded-md">
                    <ImageIcon className="w-3 h-3 text-blue-600" />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-gray-900">Property Image</h5>
                    <p className="text-xs text-gray-500">Upload an image to represent this property (optional)</p>
                  </div>
                </div>

                {formData.propertyImagePreview ? (
                  // Image Preview with Remove Option
                  <div className="relative p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <img
                          src={formData.propertyImagePreview || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80"}
                          alt="Property preview"
                          className="object-cover w-24 h-24 border border-gray-200 rounded-lg"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleImageRemove}
                          className="absolute w-6 h-6 p-0 bg-white border border-gray-300 rounded-full -top-2 -right-2 hover:bg-gray-50"
                          title="Remove image"
                        >
                          <Trash2 className="w-3 h-3 text-gray-600" />
                        </Button>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {formData.propertyImage?.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formData.propertyImage && (formData.propertyImage.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <div className="mt-2">
                          <label className="inline-flex">
                            <span className="text-xs text-blue-600 cursor-pointer hover:text-blue-800">
                              Change image
                            </span>
                            <input
                              type="file"
                              accept="image/jpeg,image/jpg,image/png,image/webp"
                              onChange={handleImageUpload}
                              className="sr-only"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Upload Area
                  <div
                    className="relative p-6 text-center transition-colors duration-200 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                    onDragOver={handleDragOver}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('propertyImageInput')?.click()}
                  >
                    <input
                      id="propertyImageInput"
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                    <div className="space-y-2">
                      <div className="flex justify-center">
                        <Upload className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Upload property image</p>
                        <p className="text-xs text-gray-500">Drag and drop or click to browse</p>
                      </div>
                      <div className="text-xs text-gray-400">
                        Supports: JPEG, PNG, WebP • Max size: 5MB
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Conditional fields based on property type */}

              {/* Universal Total Levels field for all property types except Open Area */}
              {formData.propertyType && formData.propertyType !== "open-area" && (
                <>
                  <FloatingInput
                    label="Total Levels"
                    type="number"
                    value={formData.levelNamingRules.totalLevels.toString()}
                    onChange={(e) => handleInputChange("levelNamingRules", {
                      ...formData.levelNamingRules,
                      totalLevels: parseInt(e.target.value) || 0
                    })}
                    className="w-full"
                    min="1"
                    max={isLandedType(formData.propertyType) ? "1" : "200"}
                    placeholder={isLandedType(formData.propertyType)
                      ? "Landed properties are single level (1)"
                      : "Enter 1 for single level, 2+ for multi-level"
                    }
                  />

                  {/* Warning message for landed properties */}
                  {isLandedType(formData.propertyType) && (
                    <div className="p-3 border rounded-lg bg-amber-50 border-amber-200">
                      <div className="flex items-start space-x-2">
                        <div className="w-4 h-4 rounded-full bg-amber-400 mt-0.5 flex-shrink-0 flex items-center justify-center">
                          <span className="text-xs font-bold text-white">!</span>
                        </div>
                        <div className="text-sm text-amber-800">
                          <span className="font-medium">Landed Property Restriction:</span> This property type is limited to a maximum of 1 level (ground level only). No basements or upper floors are allowed for landed properties.
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Show Ground Levels when Total Levels > 1 */}
              {formData.levelNamingRules.totalLevels > 1 && (
                <FloatingSelect
                  label="Ground Level"
                  options={[
                    { value: "G", label: "Ground (G)" },
                    { value: "0", label: "Ground (Level 0)" },
                    { value: "1", label: "Ground (Level 1)" },
                    { value: "2", label: "Ground (Level 2)" },
                  ]}
                  value={formData.levelNamingRules.groundLevels}
                  onChange={(value) => handleInputChange("levelNamingRules", {
                    ...formData.levelNamingRules,
                    groundLevels: value
                  })}
                  className="w-full"
                />
              )}

              {/* Show Basement Levels when Total Levels > 1 */}
              {formData.levelNamingRules.totalLevels > 1 && (
                <FloatingInput
                  label="Basement Levels"
                  type="number"
                  value={formData.levelNamingRules.basementLevels.toString()}
                  onChange={(e) => handleInputChange("levelNamingRules", {
                    ...formData.levelNamingRules,
                    basementLevels: parseInt(e.target.value) || 0
                  })}
                  className="w-full"
                  min="0"
                  placeholder="Number of basement levels (optional)"
                />
              )}

              {/* Show Penthouse toggle when Total Levels > 1 and property type supports it */}
              {showPenthouseToggle(formData.propertyType, formData.levelNamingRules.totalLevels) && (
                <div className="flex items-center justify-between py-2">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Label Top Floor as Penthouse</label>
                    <p className="text-xs text-gray-500">Use "PH" for the highest level</p>
                  </div>
                  <Switch
                    checked={formData.levelNamingRules.labelTopAsPH}
                    onCheckedChange={(checked) => handleInputChange("levelNamingRules", {
                      ...formData.levelNamingRules,
                      labelTopAsPH: checked
                    })}
                  />
                </div>
              )}

              {/* Special message for Open Area */}
              {formData.propertyType === "open-area" && (
                <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                  <p className="text-sm text-blue-700">
                    Open areas typically don't require level or unit configuration. Additional settings can be configured in the Level and Unit Configuration sections if needed.
                  </p>
                </div>
              )}

              {/* Level Summary Card - Simple visual representation */}
              {formData.levelNamingRules.totalLevels > 0 && (
                <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h5 className="mb-3 text-sm font-medium text-gray-900">Level Structure Preview</h5>
                  <div className="grid grid-cols-8 gap-1">
                    {formData.levelSetups.map((level, index) => (
                      <div
                        key={level.id}
                        className="flex items-center justify-center h-8 bg-blue-100 border border-blue-200 rounded"
                      >
                        <span className="text-xs font-medium text-blue-700">
                          {formData.levelNamingRules.totalLevels - index}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-gray-600">
                    {formData.levelSetups.length} level{formData.levelSetups.length !== 1 ? 's' : ''} configured
                  </p>
                </div>
              )}
            </div>
          </div>
        );

      case "level-type-assignment":
        return (
          <div className="space-y-6">
            <div className="space-y-1">
              <h4 className="font-semibold text-gray-900">Level Type Assignment</h4>
              <p className="text-sm text-gray-600">Assign level types to each level. Level types determine the general purpose and category of each level.</p>
            </div>

            {formData.levelSetups.length > 0 ? (
              <div className="space-y-4">
                {/* Level Type Assignment Table */}
                <div className="overflow-hidden bg-white border border-gray-200 rounded-lg">
                  {/* Table Header */}
                  <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                    <div className="grid items-center grid-cols-12 gap-4">
                      <div className="col-span-2">
                        <span className="text-xs font-medium tracking-wide text-gray-700 uppercase">Level ID</span>
                      </div>
                      <div className="col-span-4">
                        <span className="text-xs font-medium tracking-wide text-gray-700 uppercase">Level Name</span>
                      </div>
                      <div className="col-span-4">
                        <span className="text-xs font-medium tracking-wide text-gray-700 uppercase">Level Type</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-xs font-medium tracking-wide text-gray-700 uppercase">Assigned Units</span>
                      </div>
                    </div>
                  </div>

                  {/* Table Body */}
                  <div className="divide-y divide-gray-100">
                    {formData.levelSetups.map((level, index) => {
                      const levelTypeData = getLevelTypes().find(lt => lt.id === level.levelType);
                      const levelTypeOptions = getLevelTypes().map(lt => ({
                        value: lt.id,
                        label: lt.name
                      }));

                      return (
                        <div key={level.id} className="px-4 py-3 transition-colors hover:bg-gray-50">
                          <div className="grid items-center grid-cols-12 gap-4">
                            {/* Level ID */}
                            <div className="col-span-2">
                              <span className="text-sm font-medium text-gray-900">
                                {formData.levelNamingRules.totalLevels - index}
                              </span>
                            </div>

                            {/* Level Name */}
                            <div className="col-span-4">
                              <span className="text-sm font-medium text-gray-900">{level.name}</span>
                            </div>

                            {/* Level Type */}
                            <div className="col-span-4">
                              <FloatingSelect
                                label=""
                                options={levelTypeOptions}
                                value={level.levelType}
                                onChange={(value) => {
                                  handleLevelSetupChange(level.id, "levelType", value);
                                }}
                                className="w-full text-sm"
                                placeholder="Select level type"
                              />
                            </div>

                            {/* Assigned Units */}
                            <div className="col-span-2">
                              {levelTypeData && levelTypeData.defaultUnitTypes.length > 0 ? (
                                <div className="flex flex-wrap gap-1">
                                  {levelTypeData.defaultUnitTypes.slice(0, 2).map((unitType) => {
                                    const unitOptions = getUnitTypeOptions().flatMap(category =>
                                      category.options.map(option => ({
                                        value: option.value,
                                        label: option.label
                                      }))
                                    );
                                    const unitOption = unitOptions.find(option => option.value === unitType);
                                    const randomQuantity = Math.floor(Math.random() * 12) + 1;
                                    return (
                                      <span
                                        key={unitType}
                                        className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-700 border border-blue-200 rounded-md bg-blue-50"
                                      >
                                        <Home className="w-3 h-3 mr-1" />
                                        {unitOption?.label?.split(' ')[0] || unitType} x{randomQuantity}
                                      </span>
                                    );
                                  })}
                                  {levelTypeData.defaultUnitTypes.length > 2 && (
                                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-gray-600 border border-gray-200 rounded-md bg-gray-50">
                                      +{levelTypeData.defaultUnitTypes.length - 2} more
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-gray-500 border border-gray-200 rounded-full bg-gray-50">
                                  {level.levelType ? "Configure in Unit Setup" : "Select level type first"}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center border border-gray-200 rounded-lg bg-gray-50">
                <Edit3 className="w-8 h-8 mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-600">
                  No levels configured yet. Go to "Property Information" to set up your building levels first.
                </p>
              </div>
            )}
          </div>
        );

      case "unit-configuration":
        return (
          <div className="space-y-6">
            <div className="space-y-1">
              <h4 className="font-semibold text-gray-900">Unit Configuration</h4>
              <p className="text-sm text-gray-600">Configure unit types and distribution</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gray-50">
                <p className="py-8 text-sm text-center text-gray-600">
                  Unit configuration interface will be implemented here based on the selected property type and level configuration.
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      placement="right"
      width={size}
      closable={false}
      mask={true}
      maskClosable={true}
      destroyOnClose={false}
      className="property-add-drawer"
      styles={{
        body: {
          padding: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }
      }}
    >
      {/* Add Property Drawer */}
      <div
        className="flex flex-col h-full rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl"
        style={{
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        }}
      >
        {/* Drawer Header - Full Width */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  Add Property
                </h3>
                <p className="text-sm text-muted-foreground">
                  Create a new property with comprehensive configuration options
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 ml-4 text-gray-500 transition-all duration-200 rounded-md hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Content Area - Sidebar and Content Side by Side */}
        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} transition-all duration-300 border-r border-gray-200/50 bg-gray-50/80 backdrop-blur-md flex flex-col`}>
            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto sidebar-scroll">
              <div className="p-4 transition-all duration-300">
                {/* Navigation */}
                <nav className="px-0 space-y-1">
                  {sidebarSections.map((section) => {
                    const isActive = activeSection === section.id;

                    const buttonContent = (
                      <Button
                        key={section.id}
                        variant="ghost"
                        onClick={() => setActiveSection(section.id)}
                        className={sidebarCollapsed
                          ? `w-full h-11 p-2 mx-0 rounded-lg transition-all duration-200 ${isActive ? "bg-blue-50 hover:bg-blue-100" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                          }`
                          : `w-full justify-start h-11 rounded-lg transition-all duration-200 ${isActive
                            ? "bg-primary/10 text-primary"
                            : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                          }`
                        }
                      >
                        {sidebarCollapsed ? (
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-200 ${section.id === "property-information" && isStep1Completed()
                              ? "bg-green-500 text-white"
                              : section.id === "level-type-assignment" && isStep1Completed() && isStep2Completed()
                                ? "bg-green-500 text-white"
                                : isActive
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-gray-200 text-gray-700 hover:bg-primary hover:text-primary-foreground"
                              }`}
                          >
                            {(section.id === "property-information" && isStep1Completed()) ||
                              (section.id === "level-type-assignment" && isStep1Completed() && isStep2Completed()) ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              section.step
                            )}
                          </div>
                        ) : (
                          <>
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold mr-3 transition-all duration-200 ${section.id === "property-information" && isStep1Completed()
                                ? "bg-green-500 text-white"
                                : section.id === "level-type-assignment" && isStep1Completed() && isStep2Completed()
                                  ? "bg-green-500 text-white"
                                  : isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-gray-200 text-gray-700"
                                }`}
                            >
                              {(section.id === "property-information" && isStep1Completed()) ||
                                (section.id === "level-type-assignment" && isStep1Completed() && isStep2Completed()) ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                section.step
                              )}
                            </div>
                            <span className="font-medium truncate">{section.label}</span>
                          </>
                        )}
                      </Button>
                    );

                    if (sidebarCollapsed) {
                      return (
                        <Tooltip key={section.id} delayDuration={300}>
                          <TooltipTrigger asChild>
                            {buttonContent}
                          </TooltipTrigger>
                          <TooltipContent
                            side="right"
                            align="center"
                            className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium shadow-lg border border-gray-700 z-[60]"
                            sideOffset={8}
                          >
                            {section.label}
                          </TooltipContent>
                        </Tooltip>
                      );
                    }

                    return buttonContent;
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

        {/* Footer with Action Buttons - Full Width Under Both Sidebar and Content */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl shrink-0">
          <div className="flex items-center justify-between">
            {/* Left side - Navigation */}
            <div className="flex space-x-3">
              {activeSection === "level-type-assignment" && (
                <Button
                  variant="outline"
                  onClick={() => setActiveSection("property-information")}
                  className="flex items-center px-6 py-2 transition-all duration-200 bg-white border-gray-300 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              )}
            </div>

            {/* Right side - Actions */}
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="px-6 py-2 transition-all duration-200 bg-white border-gray-300 rounded-lg text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveChanges}
                disabled={getButtonConfig().disabled}
                className={`px-6 py-2 text-white transition-all duration-200 rounded-lg ${getButtonConfig().disabled
                  ? 'bg-[#2B7FFF]/50 cursor-not-allowed'
                  : 'bg-[#2B7FFF] hover:bg-[#2B7FFF]/90'
                  }`}
              >
                {getButtonConfig().action === 'next' && getButtonConfig().text}
                {getButtonConfig().action === 'create' && buttonState === 'create' && getButtonConfig().text}
                {getButtonConfig().action === 'create' && buttonState === 'creating' && (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating...
                  </>
                )}
                {getButtonConfig().action === 'create' && buttonState === 'created' && (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Created ({countdown})
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  );
}