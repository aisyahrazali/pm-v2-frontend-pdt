import { Drawer } from "antd";
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  Layers,
  Plus,
  Target,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { FloatingSelect } from "../../../../components/ui/floating-select";
import { FloatingTextarea } from "../../../../components/ui/floating-textarea";
import { crudToast } from "../../../../components/ui/ToastUtils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../../../components/ui/tooltip";

interface LevelAddDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface UnitComposition {
  type: string;
  quantity: number;
}

type LevelAssignmentType = "level-type" | "custom" | "empty";
type ButtonState = "create" | "creating" | "created";

interface LevelTypeOption {
  id: string;
  name: string;
  description: string;
  defaultUnits: UnitComposition[];
}

interface ExistingLevel {
  id: string;
  number: string;
  name: string;
  order: number;
}

interface SidebarSection {
  id: string;
  label: string;
  icon: any;
  completed?: boolean;
}

export function LevelAddDrawer({
  isOpen,
  onClose,
}: LevelAddDrawerProps) {
  const [sidebarCollapsed, setSidebarCollapsed] =
    useState(false);
  const [activeSection, setActiveSection] =
    useState("basic-info");
  const [buttonState, setButtonState] =
    useState<ButtonState>("create");
  const [countdown, setCountdown] = useState(3);

  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    levelNumber: "",
    levelName: "",
    description: "",
    // Step 2: Property Selection & Level Position
    propertyId: "",
    insertPosition: "end", // 'end', 'beginning', 'between'
    insertAfterLevel: "",
    // Step 3: Assignment Type
    assignmentType: "" as LevelAssignmentType,
    selectedLevelType: "",
    customUnits: [] as UnitComposition[],
  });

  const [currentUnitType, setCurrentUnitType] = useState("");
  const [currentUnitQuantity, setCurrentUnitQuantity] =
    useState("");

  // Memoize sidebar sections to prevent recreation on every render
  const sidebarSections: SidebarSection[] = useMemo(() => [
    {
      id: "basic-info",
      label: "Level Information",
      icon: Building2,
      completed: !!(formData.levelNumber && formData.levelName),
    },
    {
      id: "property-position",
      label: "Property & Position",
      icon: Home,
      completed: !!(
        formData.propertyId &&
        (formData.insertPosition === "end" ||
          formData.insertPosition === "beginning" ||
          (formData.insertPosition === "between" &&
            formData.insertAfterLevel))
      ),
    },
    {
      id: "assignment-type",
      label: "Unit Setup",
      icon: Target,
      completed: !!formData.assignmentType,
    },
  ], [formData.levelNumber, formData.levelName, formData.propertyId, formData.insertPosition, formData.insertAfterLevel, formData.assignmentType]);

  // Step 2: Property Options (Malaysian)
  const propertyOptions = [
    // KL Sentral
    { value: "sentral-suites", label: "Sentral Suites" },
    { value: "plaza-sentral", label: "Plaza Sentral" },
    { value: "nu-sentral", label: "NU Sentral" },
    // Mont Kiara
    { value: "kiara-view", label: "Kiara View Residences" },
    { value: "mont-residence", label: "Mont Residence" },
    { value: "plaza-mont-kiara", label: "Plaza Mont Kiara" },
    // Bangsar South
    { value: "the-sphere", label: "The Sphere" },
    { value: "nexus-bangsar", label: "Nexus Bangsar South" },
    {
      value: "south-view",
      label: "South View Serviced Apartments",
    },
    // KLCC
    { value: "petronas-tower", label: "Petronas Twin Towers" },
    { value: "menara-exxon", label: "Menara ExxonMobil" },
    { value: "ampang-park", label: "Ampang Park Complex" },
    // Cyberjaya
    { value: "cyber-towers", label: "Cyber Towers" },
    { value: "shaftsbury-square", label: "Shaftsbury Square" },
    { value: "d-pulze", label: "D'Pulze Shopping Centre" },
    // Petaling Jaya
    { value: "paradigm-mall", label: "Paradigm Mall" },
    { value: "the-curve", label: "The Curve" },
    { value: "sunway-pyramid", label: "Sunway Pyramid" },
  ];

  // Step 3: Existing Levels (mock data)
  const existingLevels: ExistingLevel[] = [
    {
      id: "b2",
      number: "B2",
      name: "Basement 2 - Parking",
      order: 1,
    },
    {
      id: "b1",
      number: "B1",
      name: "Basement 1 - Parking",
      order: 2,
    },
    {
      id: "g",
      number: "G",
      name: "Ground Floor - Retail",
      order: 3,
    },
    {
      id: "l1",
      number: "1",
      name: "Level 1 - Offices",
      order: 4,
    },
    {
      id: "l2",
      number: "2",
      name: "Level 2 - Offices",
      order: 5,
    },
    {
      id: "l3",
      number: "3",
      name: "Level 3 - Residential",
      order: 6,
    },
  ];

  // Step 4: Level Type Options
  const levelTypeOptions: LevelTypeOption[] = [
    {
      id: "residential-standard",
      name: "Standard Residential",
      description: "Mixed unit types",
      defaultUnits: [
        { type: "Studio", quantity: 4 },
        { type: "1-Bedroom", quantity: 6 },
        { type: "2-Bedroom", quantity: 4 },
        { type: "3-Bedroom", quantity: 2 },
      ],
    },
    {
      id: "residential-luxury",
      name: "Luxury Residential",
      description: "Premium larger units",
      defaultUnits: [
        { type: "2-Bedroom Premium", quantity: 4 },
        { type: "3-Bedroom Premium", quantity: 4 },
        { type: "Penthouse", quantity: 2 },
      ],
    },
    {
      id: "commercial-office",
      name: "Commercial Office",
      description: "Office spaces",
      defaultUnits: [
        { type: "Small Office", quantity: 8 },
        { type: "Medium Office", quantity: 4 },
        { type: "Large Office", quantity: 2 },
        { type: "Meeting Room", quantity: 2 },
      ],
    },
    {
      id: "retail-ground",
      name: "Ground Floor Retail",
      description: "Retail and commercial",
      defaultUnits: [
        { type: "Shop Unit", quantity: 6 },
        { type: "Restaurant Space", quantity: 2 },
        { type: "Anchor Store", quantity: 1 },
        { type: "Service Counter", quantity: 3 },
      ],
    },
    {
      id: "parking-standard",
      name: "Standard Parking",
      description: "Parking spaces",
      defaultUnits: [
        { type: "Car Parking", quantity: 40 },
        { type: "Motorcycle Parking", quantity: 20 },
        { type: "Disabled Parking", quantity: 4 },
        { type: "Visitor Parking", quantity: 6 },
      ],
    },
    {
      id: "amenity-floor",
      name: "Amenity Floor",
      description: "Recreational facilities",
      defaultUnits: [
        { type: "Gymnasium", quantity: 1 },
        { type: "Swimming Pool", quantity: 1 },
        { type: "Function Room", quantity: 2 },
        { type: "Playground", quantity: 1 },
      ],
    },
  ];

  const unitTypeOptions = [
    { value: "Studio", label: "Studio" },
    { value: "1-Bedroom", label: "1-Bedroom" },
    { value: "2-Bedroom", label: "2-Bedroom" },
    { value: "3-Bedroom", label: "3-Bedroom" },
    { value: "Penthouse", label: "Penthouse" },
    { value: "Small Office", label: "Small Office" },
    { value: "Medium Office", label: "Medium Office" },
    { value: "Large Office", label: "Large Office" },
    { value: "Meeting Room", label: "Meeting Room" },
    { value: "Shop Unit", label: "Shop Unit" },
    { value: "Restaurant Space", label: "Restaurant Space" },
    { value: "Car Parking", label: "Car Parking" },
    {
      value: "Motorcycle Parking",
      label: "Motorcycle Parking",
    },
    { value: "Storage Unit", label: "Storage Unit" },
    { value: "Service Room", label: "Service Room" },
  ];

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAssignmentTypeChange = (
    type: LevelAssignmentType,
  ) => {
    setFormData((prev) => ({
      ...prev,
      assignmentType: type,
      selectedLevelType: "",
      customUnits: [],
    }));
  };

  const handleLevelTypeSelection = (levelTypeId: string) => {
    const selectedType = levelTypeOptions.find(
      (type) => type.id === levelTypeId,
    );
    if (selectedType) {
      setFormData((prev) => ({
        ...prev,
        selectedLevelType: levelTypeId,
        customUnits: [...selectedType.defaultUnits],
      }));
    }
  };

  const handleAddCustomUnit = () => {
    if (currentUnitType.trim() && currentUnitQuantity.trim()) {
      const quantity = parseInt(currentUnitQuantity);
      if (!isNaN(quantity) && quantity > 0) {
        setFormData((prev) => ({
          ...prev,
          customUnits: [
            ...prev.customUnits,
            {
              type: currentUnitType.trim(),
              quantity: quantity,
            },
          ],
        }));
        setCurrentUnitType("");
        setCurrentUnitQuantity("");
      }
    }
  };

  const handleRemoveCustomUnit = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      customUnits: prev.customUnits.filter(
        (_, i) => i !== index,
      ),
    }));
  };

  const isFormValid = () => {
    return sidebarSections.every(
      (section) => section.completed,
    );
  };

  const handleSaveChanges = async () => {
    if (!isFormValid()) return;

    setButtonState("creating");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setButtonState("created");
    setCountdown(3);

    crudToast.level.added();

    // Countdown timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onClose();
          resetForm();
          return 3;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCancel = () => {
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setActiveSection("basic-info");
    setButtonState("create");
    setCountdown(3);
    setFormData({
      levelNumber: "",
      levelName: "",
      description: "",
      propertyId: "",
      insertPosition: "end",
      insertAfterLevel: "",
      assignmentType: "" as LevelAssignmentType,
      selectedLevelType: "",
      customUnits: [],
    });
    setCurrentUnitType("");
    setCurrentUnitQuantity("");
  };

  // Check if step 1 (level information) is completed
  const isStep1Completed = () => {
    return !!(
      formData.levelNumber.trim() &&
      formData.levelName.trim()
    );
  };

  // Check if step 2 (property & position) is completed
  const isStep2Completed = () => {
    return !!(
      formData.propertyId &&
      (formData.insertPosition === "end" ||
        formData.insertPosition === "beginning" ||
        (formData.insertPosition === "between" &&
          formData.insertAfterLevel))
    );
  };

  // Check if step 3 (unit setup) is completed
  const isStep3Completed = () => {
    return !!formData.assignmentType;
  };

  // Check if all mandatory fields are filled
  const isMandatoryFieldsFilled = () => {
    return isStep1Completed();
  };

  // Check if property and position step is completed
  const isPropertyPositionCompleted = () => {
    return isStep2Completed();
  };
  // Check if all steps are completed (for final Create button)
  const isAllStepsCompleted = () => {
    return isStep1Completed() && isStep2Completed() && isStep3Completed();
  };

  // This helper is preserved for future implementation when unit setup completion needs separate validation
  const _isUnitSetupCompleted = () => {
    return isStep3Completed();
  };
  void (_isUnitSetupCompleted); // Prevent unused function warning

  // Determine what button to show and its state
  // This helper is preserved for future implementation when we need dynamic button configuration
  const _getButtonConfig = () => {
    if (activeSection === "basic-info") {
      // In level information step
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
    } else if (activeSection === "property-position") {
      // In property & position step
      if (isPropertyPositionCompleted()) {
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
      // In unit setup step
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
  // Prevent unused function warning while preserving for future use
  void (_getButtonConfig);

  const renderContent = () => {
    switch (activeSection) {
      case "basic-info":
        return (
          <div className="space-y-4">
            <div>
              <h2 className="mb-1 text-lg font-semibold">
                Level Information
              </h2>
              <p className="mb-3 text-sm text-gray-600">
                Enter the level number, name, and optional
                description to identify this level within your
                property.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FloatingInput
                  id="levelNumber"
                  label="Level Number"
                  value={formData.levelNumber}
                  onChange={(e) =>
                    handleInputChange(
                      "levelNumber",
                      e.target.value,
                    )
                  }
                  required
                />
                <FloatingInput
                  id="levelName"
                  label="Level Name"
                  value={formData.levelName}
                  onChange={(e) =>
                    handleInputChange(
                      "levelName",
                      e.target.value,
                    )
                  }
                  required
                />
              </div>
              <FloatingTextarea
                id="description"
                label="Description (Optional)"
                value={formData.description}
                onChange={(e) =>
                  handleInputChange(
                    "description",
                    e.target.value,
                  )
                }
                rows={2}
              />
            </div>
          </div>
        );

      case "property-position":
        return (
          <div className="space-y-4">
            <div>
              <h2 className="mb-1 text-lg">
                Property & Position
              </h2>
              <p className="mb-3 text-sm text-gray-600">
                Select the property where this level will be
                added and choose where to position it relative
                to existing levels.
              </p>
            </div>

            <div className="space-y-4">
              {/* Property Selection */}
              <div className="space-y-3">
                <h3 className="text-base">Property</h3>
                <div className="space-y-3">
                  <FloatingSelect
                    label="Property"
                    value={formData.propertyId}
                    onChange={(value) =>
                      handleInputChange("propertyId", value)
                    }
                    options={propertyOptions}
                    required
                  />
                </div>
              </div>

              {/* Level Position */}
              {formData.propertyId && (
                <div className="space-y-3">
                  <h3 className="text-base">Position</h3>
                  <div className="space-y-2">
                    <label className="flex items-center p-2 space-x-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="insertPosition"
                        value="end"
                        checked={
                          formData.insertPosition === "end"
                        }
                        onChange={(e) =>
                          handleInputChange(
                            "insertPosition",
                            e.target.value,
                          )
                        }
                        className="w-4 h-4 text-primary"
                      />
                      <div>Top (highest level)</div>
                    </label>

                    <label className="flex items-center p-2 space-x-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="insertPosition"
                        value="beginning"
                        checked={
                          formData.insertPosition ===
                          "beginning"
                        }
                        onChange={(e) =>
                          handleInputChange(
                            "insertPosition",
                            e.target.value,
                          )
                        }
                        className="w-4 h-4 text-primary"
                      />
                      <div>Bottom (lowest level)</div>
                    </label>

                    <label className="flex items-center p-2 space-x-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="insertPosition"
                        value="between"
                        checked={
                          formData.insertPosition === "between"
                        }
                        onChange={(e) =>
                          handleInputChange(
                            "insertPosition",
                            e.target.value,
                          )
                        }
                        className="w-4 h-4 text-primary"
                      />
                      <div>Between existing levels</div>
                    </label>
                  </div>

                  {formData.insertPosition === "between" && (
                    <div className="mt-3">
                      <FloatingSelect
                        label="Insert after level"
                        value={formData.insertAfterLevel}
                        onChange={(value) =>
                          handleInputChange(
                            "insertAfterLevel",
                            value,
                          )
                        }
                        options={existingLevels
                          .slice()
                          .sort((a, b) => b.order - a.order)
                          .map((level) => ({
                            value: level.id,
                            label: `${level.number} - ${level.name}`,
                          }))}
                        required
                      />
                    </div>
                  )}

                  {existingLevels.length > 0 && (
                    <div className="p-3 mt-3 rounded-lg bg-gray-50">
                      <h4 className="mb-2 text-sm">
                        Existing levels:
                      </h4>
                      <div className="space-y-1">
                        {existingLevels
                          .slice()
                          .sort((a, b) => b.order - a.order)
                          .map((level) => (
                            <div
                              key={level.id}
                              className="text-sm text-gray-600"
                            >
                              {level.number} - {level.name}
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case "assignment-type":
        return (
          <div className="space-y-4">
            <div>
              <h2 className="mb-1 text-lg font-medium">
                Unit Setup
              </h2>
              <p className="mb-3 text-sm text-gray-600">
                Configure the units for this level by choosing a
                template, creating a custom arrangement, or
                leaving it empty for later setup.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="flex items-start p-3 space-x-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="assignmentType"
                    value="level-type"
                    checked={
                      formData.assignmentType === "level-type"
                    }
                    onChange={(e) =>
                      handleAssignmentTypeChange(
                        e.target.value as LevelAssignmentType,
                      )
                    }
                    className="w-4 h-4 mt-1 text-primary"
                  />
                  <div>Use Level Type Template</div>
                </label>

                <label className="flex items-start p-3 space-x-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="assignmentType"
                    value="custom"
                    checked={
                      formData.assignmentType === "custom"
                    }
                    onChange={(e) =>
                      handleAssignmentTypeChange(
                        e.target.value as LevelAssignmentType,
                      )
                    }
                    className="w-4 h-4 mt-1 text-primary"
                  />
                  <div>Custom Unit Configuration</div>
                </label>

                <label className="flex items-start p-3 space-x-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="assignmentType"
                    value="empty"
                    checked={
                      formData.assignmentType === "empty"
                    }
                    onChange={(e) =>
                      handleAssignmentTypeChange(
                        e.target.value as LevelAssignmentType,
                      )
                    }
                    className="w-4 h-4 mt-1 text-primary"
                  />
                  <div>Empty Level</div>
                </label>
              </div>

              {/* Level Type Selection */}
              {formData.assignmentType === "level-type" && (
                <div className="mt-4 space-y-2">
                  <label className="text-sm">
                    Select Template
                  </label>
                  <div className="grid gap-2">
                    {levelTypeOptions.map((levelType) => (
                      <label
                        key={levelType.id}
                        className="flex items-start p-2 space-x-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                      >
                        <input
                          type="radio"
                          name="selectedLevelType"
                          value={levelType.id}
                          checked={
                            formData.selectedLevelType ===
                            levelType.id
                          }
                          onChange={(e) =>
                            handleLevelTypeSelection(
                              e.target.value,
                            )
                          }
                          className="w-4 h-4 mt-1 text-primary"
                        />
                        <div className="flex-1">
                          <div>{levelType.name}</div>
                          <div className="mt-1 text-xs text-gray-500">
                            {levelType.defaultUnits
                              .map(
                                (unit) =>
                                  `${unit.quantity}× ${unit.type}`,
                              )
                              .join(", ")}
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Unit Configuration */}
              {formData.assignmentType === "custom" && (
                <div className="mt-4 space-y-3">
                  <label className="text-sm">Add Units</label>

                  <div className="flex gap-2">
                    <FloatingSelect
                      label="Unit Type"
                      value={currentUnitType}
                      onChange={setCurrentUnitType}
                      options={unitTypeOptions}
                      className="flex-1"
                    />
                    <FloatingInput
                      id="currentUnitQuantity"
                      label="Qty"
                      type="number"
                      value={currentUnitQuantity}
                      onChange={(e) =>
                        setCurrentUnitQuantity(e.target.value)
                      }
                      className="w-20"
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleAddCustomUnit}
                      className="px-3 mt-6"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {formData.customUnits.length > 0 && (
                    <div className="space-y-2">
                      {formData.customUnits.map(
                        (unit, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-2 border border-gray-200 rounded bg-gray-50"
                          >
                            <span className="text-sm">
                              {unit.type} · {unit.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveCustomUnit(index)
                              }
                              className="text-red-600 hover:text-red-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ),
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Reset form state when component opens/closes
  useEffect(() => {
    if (isOpen) {
      // Reset to initial state when drawer opens
      setActiveSection("basic-info");
      setButtonState("create");
      setCountdown(3);
      setSidebarCollapsed(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <TooltipProvider>
      <Drawer
        open={isOpen}
        onClose={onClose}
        placement="right"
        width="55%"
        closable={false}
        mask={true}
        maskClosable={true}
        destroyOnClose={false}
        className="level-add-drawer"
        styles={{
          body: {
            padding: 0,
            height: '100vh',
            display: 'flex',
            flexDirection: 'column'
          }
        }}
      >
        <div
          className="flex flex-col h-full border shadow-2xl rounded-xl border-gray-200/50 bg-gradient-card"
          style={{
            boxShadow:
              "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          }}
        >
          {/* Drawer Header - Full Width */}
          <div className="px-6 py-4 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
            <div className="flex items-start justify-between">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-lg text-[#2B7FFF] mb-1">
                    Add Level
                  </h3>
                  <p className="text-sm text-gray-600">
                    Create a new level within your selected
                    property and configure unit arrangements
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

                      const buttonContent = (
                        <Button
                          key={section.id}
                          variant="ghost"
                          onClick={() =>
                            setActiveSection(section.id)
                          }
                          className={
                            sidebarCollapsed
                              ? `w-full h-11 p-2 mx-0 rounded-lg transition-all duration-200 ${isActive
                                ? "bg-blue-50 hover:bg-blue-100"
                                : "hover:bg-gray-100 dark:hover:bg-gray-800"
                              }`
                              : `w-full justify-between h-11 rounded-lg transition-all duration-200 ${isActive
                                ? "bg-primary/10 text-primary"
                                : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                              }`
                          }
                        >
                          {sidebarCollapsed ? (
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive
                                ? "text-primary"
                                : "text-[#374151] hover:text-primary"
                                }`}
                            >
                              <IconComponent className="w-4 h-4" />
                            </div>
                          ) : (
                            <>
                              <div className="flex items-center">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 text-xs font-medium transition-all duration-200 ${isActive
                                  ? "bg-primary text-primary-foreground"
                                  : section.completed
                                    ? "bg-green-500 text-white"
                                    : "bg-gray-200 text-gray-600"
                                  }`}>
                                  {section.completed && !isActive ? (
                                    <Check className="w-3 h-3" />
                                  ) : (
                                    sidebarSections.findIndex(s => s.id === section.id) + 1
                                  )}
                                </div>
                                <span className="truncate">
                                  {section.label}
                                </span>
                              </div>

                            </>
                          )}
                        </Button>
                      );

                      if (sidebarCollapsed) {
                        return (
                          <Tooltip
                            key={section.id}
                            delayDuration={300}
                          >
                            <TooltipTrigger asChild>
                              {buttonContent}
                            </TooltipTrigger>
                            <TooltipContent
                              side="right"
                              align="center"
                              className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm shadow-lg border border-gray-700 z-[60]"
                              sideOffset={8}
                            >
                              {section.label}
                              {section.completed && (
                                <span className="ml-2 text-green-400">
                                  ✓
                                </span>
                              )}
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
            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="px-6 py-2 transition-all duration-200 bg-white border-gray-300 rounded-lg text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveChanges}
                disabled={
                  !isFormValid() || buttonState !== "create"
                }
                className={`px-6 py-2 text-white transition-all duration-200 rounded-lg ${!isFormValid() || buttonState !== "create"
                  ? "bg-[#2B7FFF]/50 cursor-not-allowed"
                  : "bg-[#2B7FFF] hover:bg-[#2B7FFF]/90"
                  }`}
              >
                {buttonState === "create" && "Create"}
                {buttonState === "creating" && "Creating..."}
                {buttonState === "created" &&
                  `Created (${countdown})`}
              </Button>
            </div>
          </div>
        </div>
      </Drawer>
    </TooltipProvider>
  );
}