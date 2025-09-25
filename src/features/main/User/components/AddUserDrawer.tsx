import { useState, useEffect } from "react";
import { Button } from "../../../../components/ui/button";
import { Switch } from "../../../../components/ui/switch";
import { FloatingSelect } from "../../../../components/ui/floating-select";
import { FloatingMultipleSelect } from "../../../../components/ui/floating-multiple-select";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { FloatingPhoneInput } from "../../../../components/ui/floating-phone-input";
import {
  X,
  Maximize2,
  Minimize2,
  Users,
  Crown,
  User,
  Camera,
  Building,
} from "lucide-react";

interface AddUserDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (userData: UserFormData) => void;
  size?: "40%" | "55%";
  onSizeChange?: (size: "40%" | "55%") => void;
  title?: string;
  description?: string;
  showOverlay?: boolean;
}

interface UserFormData {
  id: string;
  userType: "unit-owner" | "unit-member" | "master-tenant" | "tenant-member" | "";
  name: string;
  idCardType: string;
  idCardNumber: string;
  email: string;
  phone: string;
  photo?: string;
  companyName: string;
  tags: string[];
  propertyUnits: string[];
  forRecordsOnly: boolean;
  sendActivation: boolean;
}

export function AddUserDrawer({
  isOpen,
  onClose,
  onSave,
  size = "40%", // Default to standard size
  onSizeChange,
  title = "Add User",
  description = "Create a new user record for your property management.",
  showOverlay = true,
}: AddUserDrawerProps) {
  const [formData, setFormData] = useState<UserFormData>({
    id: "",
    userType: "",
    name: "",
    idCardType: "",
    idCardNumber: "",
    email: "",
    phone: "",
    photo: "",
    companyName: "",
    tags: [],
    propertyUnits: [],
    forRecordsOnly: false,
    sendActivation: true,
  });

  // Email validation state
  const [emailError, setEmailError] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  // Tag input state
  const [currentTagInput, setCurrentTagInput] = useState("");

  // Reset form when drawer opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        id: "",
        userType: "",
        name: "",
        idCardType: "",
        idCardNumber: "",
        email: "",
        phone: "",
        photo: "",
        companyName: "",
        tags: [],
        propertyUnits: [],
        forRecordsOnly: false,
        sendActivation: true,
      });
      setEmailError(false);
      setEmailTouched(false);
    }
  }, [isOpen]);

  // Tag management functions
  const handleAddTag = (tagText: string) => {
    const trimmedTag = tagText.trim();
    if (trimmedTag && !formData.tags.includes(trimmedTag)) {
      const updatedTags = [...formData.tags, trimmedTag];
      handleInputChange("tags", updatedTags);
    }
    setCurrentTagInput("");
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const updatedTags = formData.tags.filter(tag => tag !== tagToRemove);
    handleInputChange("tags", updatedTags);
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag(currentTagInput);
    }
  };

  const handleInputChange = (
    field: keyof UserFormData,
    value: string | string[] | boolean,
  ) => {
    setFormData((prev) => {
      const newData = {
        ...prev,
        [field]: value,
      };

      // Clear form data when user type changes
      if (field === "userType") {
        newData.name = "";
        newData.idCardType = "";
        newData.idCardNumber = "";
        newData.email = "";
        newData.phone = "";
        newData.photo = "";
        newData.companyName = "";
        newData.tags = [];
        newData.propertyUnits = [];
        newData.forRecordsOnly = false;
        newData.sendActivation = true;
      }

      // If For Records Only is enabled, disable Send Activation
      if (field === "forRecordsOnly" && value === true) {
        newData.sendActivation = false;
      }

      return newData;
    });

    // Handle email validation
    if (field === 'email' && typeof value === 'string') {
      const trimmedValue = value.trim();
      if (trimmedValue === '') {
        setEmailError(false);
      } else {
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue);
        setEmailError(!isValidEmail);
      }
    }
  };

  const handleEmailBlur = () => {
    setEmailTouched(true);
  };

  // User type options - Updated according to requirements
  const userTypeOptions = [
    {
      key: "unit-owner",
      label: "Unit Owner",
      description: "Property owner and primary account holder",
      icon: Crown,
    },
    {
      key: "unit-member",
      label: "Unit Member",
      description: "Family member or authorized occupant",
      icon: User,
    },
    {
      key: "master-tenant",
      label: "Master Tenant",
      description: "Primary tenant and lease holder",
      icon: Building,
    },
    {
      key: "tenant-member",
      label: "Tenant Member",
      description: "Sub-tenant or authorized tenant occupant",
      icon: Users,
    },
  ];

  // ID Type options for users - Malaysian-specific (renamed from residenceIdType)
  const idCardTypeOptions = [
    { value: "ic", label: "IC Number (MyKad)" },
    { value: "passport", label: "Passport" },
    { value: "employee-id", label: "Employee ID" },
    { value: "student-id", label: "Student ID" },
    { value: "driving-license", label: "Driving License" },
    { value: "other", label: "Other ID" },
  ];

  // Tags options for all user types
  const tagOptions = [
    { value: "vip", label: "VIP" },
    { value: "premium", label: "Premium Member" },
    { value: "long-term", label: "Long-term Resident" },
    { value: "new-resident", label: "New Resident" },
    { value: "business-owner", label: "Business Owner" },
    { value: "investor", label: "Property Investor" },
    { value: "student", label: "Student" },
    { value: "senior-citizen", label: "Senior Citizen" },
    { value: "family", label: "Family" },
    { value: "single", label: "Single" },
    { value: "corporate", label: "Corporate" },
    { value: "temporary", label: "Temporary Stay" },
  ];

  // Property Unit options - Hierarchical structure: Properties → Levels → Units
  const propertyUnitOptions = [
    {
      value: "pavilion-residences",
      label: "Pavilion Residences KL",
      type: "division" as const,
      children: [
        {
          value: "pavilion-tower-a",
          label: "Tower A",
          type: "division" as const,
          children: [
            { value: "pavilion-a-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "pavilion-a-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "pavilion-a-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "pavilion-a-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "pavilion-a-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "pavilion-a-03-02", label: "Unit 03-02", type: "division" as const },
            { value: "pavilion-a-04-01", label: "Unit 04-01", type: "division" as const },
            { value: "pavilion-a-04-02", label: "Unit 04-02", type: "division" as const },
            { value: "pavilion-a-05-01", label: "Unit 05-01", type: "division" as const },
            { value: "pavilion-a-05-02", label: "Unit 05-02", type: "division" as const },
          ]
        },
        {
          value: "pavilion-tower-b",
          label: "Tower B",
          type: "division" as const,
          children: [
            { value: "pavilion-b-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "pavilion-b-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "pavilion-b-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "pavilion-b-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "pavilion-b-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "pavilion-b-03-02", label: "Unit 03-02", type: "division" as const },
            { value: "pavilion-b-04-01", label: "Unit 04-01", type: "division" as const },
            { value: "pavilion-b-04-02", label: "Unit 04-02", type: "division" as const },
            { value: "pavilion-b-05-01", label: "Unit 05-01", type: "division" as const },
            { value: "pavilion-b-05-02", label: "Unit 05-02", type: "division" as const },
          ]
        },
      ]
    },
    {
      value: "mont-kiara-palma",
      label: "Mont Kiara Palma",
      type: "division" as const,
      children: [
        {
          value: "mont-kiara-block-1",
          label: "Block 1",
          type: "division" as const,
          children: [
            { value: "mont-kiara-1-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "mont-kiara-1-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "mont-kiara-1-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "mont-kiara-1-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "mont-kiara-1-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "mont-kiara-1-03-02", label: "Unit 03-02", type: "division" as const },
            { value: "mont-kiara-1-04-01", label: "Unit 04-01", type: "division" as const },
            { value: "mont-kiara-1-04-02", label: "Unit 04-02", type: "division" as const },
          ]
        },
        {
          value: "mont-kiara-block-2",
          label: "Block 2",
          type: "division" as const,
          children: [
            { value: "mont-kiara-2-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "mont-kiara-2-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "mont-kiara-2-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "mont-kiara-2-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "mont-kiara-2-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "mont-kiara-2-03-02", label: "Unit 03-02", type: "division" as const },
            { value: "mont-kiara-2-04-01", label: "Unit 04-01", type: "division" as const },
            { value: "mont-kiara-2-04-02", label: "Unit 04-02", type: "division" as const },
          ]
        },
      ]
    },
    {
      value: "tropicana-grande",
      label: "Tropicana Grande",
      type: "division" as const,
      children: [
        {
          value: "tropicana-east-wing",
          label: "East Wing",
          type: "division" as const,
          children: [
            { value: "tropicana-e-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "tropicana-e-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "tropicana-e-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "tropicana-e-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "tropicana-e-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "tropicana-e-03-02", label: "Unit 03-02", type: "division" as const },
          ]
        },
        {
          value: "tropicana-west-wing",
          label: "West Wing",
          type: "division" as const,
          children: [
            { value: "tropicana-w-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "tropicana-w-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "tropicana-w-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "tropicana-w-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "tropicana-w-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "tropicana-w-03-02", label: "Unit 03-02", type: "division" as const },
          ]
        },
      ]
    },
    {
      value: "banyan-tree-residences",
      label: "Banyan Tree Residences",
      type: "division" as const,
      children: [
        {
          value: "banyan-tree-tower-1",
          label: "Tower 1",
          type: "division" as const,
          children: [
            { value: "banyan-1-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "banyan-1-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "banyan-1-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "banyan-1-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "banyan-1-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "banyan-1-03-02", label: "Unit 03-02", type: "division" as const },
          ]
        },
        {
          value: "banyan-tree-tower-2",
          label: "Tower 2",
          type: "division" as const,
          children: [
            { value: "banyan-2-01-01", label: "Unit 01-01", type: "division" as const },
            { value: "banyan-2-01-02", label: "Unit 01-02", type: "division" as const },
            { value: "banyan-2-02-01", label: "Unit 02-01", type: "division" as const },
            { value: "banyan-2-02-02", label: "Unit 02-02", type: "division" as const },
            { value: "banyan-2-03-01", label: "Unit 03-01", type: "division" as const },
            { value: "banyan-2-03-02", label: "Unit 03-02", type: "division" as const },
          ]
        },
      ]
    },
    {
      value: "suria-klcc-mall",
      label: "Suria KLCC Mall",
      type: "division" as const,
      children: [
        {
          value: "suria-retail-floors",
          label: "Retail Floors",
          type: "division" as const,
          children: [
            { value: "suria-retail-r01", label: "Shop R01", type: "division" as const },
            { value: "suria-retail-r02", label: "Shop R02", type: "division" as const },
            { value: "suria-retail-r03", label: "Shop R03", type: "division" as const },
            { value: "suria-retail-r04", label: "Shop R04", type: "division" as const },
            { value: "suria-retail-r05", label: "Shop R05", type: "division" as const },
          ]
        },
        {
          value: "suria-office-towers",
          label: "Office Towers",
          type: "division" as const,
          children: [
            { value: "suria-office-10-01", label: "Office 10-01", type: "division" as const },
            { value: "suria-office-10-02", label: "Office 10-02", type: "division" as const },
            { value: "suria-office-11-01", label: "Office 11-01", type: "division" as const },
            { value: "suria-office-11-02", label: "Office 11-02", type: "division" as const },
            { value: "suria-office-12-01", label: "Office 12-01", type: "division" as const },
          ]
        },
      ]
    },
  ];

  // Form validation
  const isFormValid = (): boolean => {
    // Check if user type is selected
    const hasUserType = Boolean(formData.userType);

    if (!hasUserType) return false;

    const hasName = Boolean(
      formData.name &&
        formData.name.trim().length > 0,
    );
    const hasIdCardType = Boolean(
      formData.idCardType &&
        formData.idCardType.trim().length > 0,
    );
    const hasIdCardNumber = Boolean(
      formData.idCardNumber &&
        formData.idCardNumber.trim().length > 0,
    );
    const hasEmail = Boolean(
      formData.email &&
        formData.email.trim().length > 0,
    );
    const hasPhone = Boolean(
      formData.phone &&
        formData.phone.trim().length > 0,
    );
    const hasPropertyUnits = Boolean(
      formData.propertyUnits &&
        formData.propertyUnits.length > 0,
    );

    // Email validation
    const isEmailValid = !formData.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());

    return hasName && hasIdCardType && hasIdCardNumber && hasEmail && hasPhone && hasPropertyUnits && isEmailValid;
  };

  const handleSaveChanges = async () => {
    // Email validation
    if (formData.email && formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Create user with unique ID
      const userToSave = {
        ...formData,
        id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      };

      // Call the onSave function
      onSave(userToSave);

      // Close the drawer immediately after successful save
      handleCancel();

    } catch (error) {
      // Handle error case - keep button enabled
      console.error('Error saving user:', error);
    }
  };

  const handleCancel = () => {
    // Reset form data
    setFormData({
      id: "",
      userType: "",
      name: "",
      idCardType: "",
      idCardNumber: "",
      email: "",
      phone: "",
      photo: "",
      companyName: "",
      tags: [],
      propertyUnits: [],
      forRecordsOnly: false,
      sendActivation: true,
    });
    setEmailError(false);
    setEmailTouched(false);
    onClose();
  };

  const handleSizeToggle = () => {
    const newSize = size === "40%" ? "55%" : "40%";
    if (onSizeChange) {
      onSizeChange(newSize);
    }
  };

  // Calculate if form is valid for rendering
  const formIsValid = isFormValid();

  return (
    <>
      {/* Overlay */}
      {isOpen && showOverlay && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full z-[9998] transition-all duration-300 ease-out bg-black/55"
          style={{
            animation: isOpen
              ? "fadeIn 0.3s ease-out"
              : "fadeOut 0.3s ease-out",
            minHeight: "100vh",
            minWidth: "100vw",
          }}
          onClick={onClose}
        />
      )}

      {/* Add User Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${
          isOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
        style={{
          width: size,
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 ml-4">
              {onSizeChange && (
                <button
                  onClick={handleSizeToggle}
                  className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200"
                  title={
                    size === "40%"
                      ? "Expand drawer"
                      : "Minimize drawer"
                  }
                >
                  {size === "40%" ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Minimize2 className="w-4 h-4" />
                  )}
                </button>
              )}
              <button
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sidebar-scroll bg-white space-y-8">
          {/* User Type Selection */}
          <div className="space-y-6">
            <div className="space-y-1">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-start text-base">
                  <span className="bg-white pr-4 text-gray-900 font-medium">Choose User Type</span>
                </div>
              </div>
              <p className="text-sm text-slate-500">Select the type of user to determine the appropriate form fields and requirements</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {userTypeOptions.map((userTypeOption) => {
                const IconComponent = userTypeOption.icon;
                const isSelected =
                  formData.userType === userTypeOption.key;

                return (
                  <button
                    key={userTypeOption.key}
                    onClick={() => {
                      handleInputChange(
                        "userType",
                        userTypeOption.key,
                      );
                    }}
                    className={`p-3 rounded-lg border-2 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/20"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-25"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div
                        className={`p-1.5 rounded-md ${
                          isSelected
                            ? "bg-blue-100"
                            : "bg-gray-100"
                        }`}
                      >
                        <IconComponent
                          className={`w-4 h-4 ${
                            isSelected ? "text-blue-600" : "text-gray-600"
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3
                          className={`font-medium text-sm ${
                            isSelected ? "text-blue-900" : "text-gray-900"
                          }`}
                        >
                          {userTypeOption.label}
                        </h3>
                        <p
                          className={`text-xs ${
                            isSelected ? "text-blue-700" : "text-gray-500"
                          } mt-0.5`}
                        >
                          {userTypeOption.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* User Information Section - Only show when user type is selected */}
          {formData.userType && (
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-start text-base">
                    <span className="bg-white pr-4 text-gray-900 font-medium">User Information</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Complete the user profile information below</p>
              </div>

              <div className="space-y-6">
                {/* Photo Field - Image Uploader */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-900">Photo</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-gray-400 transition-colors">
                    <div className="space-y-1 text-center">
                      <Camera className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <label htmlFor="photo-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-[#2B7FFF] hover:text-[#2B7FFF]/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#2B7FFF]">
                          <span>Upload a file</span>
                          <input
                            id="photo-upload"
                            name="photo-upload"
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                // In a real app, you'd upload this to a server and get back a URL
                                const fileUrl = URL.createObjectURL(file);
                                handleInputChange("photo", fileUrl);
                              }
                            }}
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  </div>
                  {formData.photo && (
                    <div className="mt-2">
                      <img src={formData.photo} alt="Preview" className="h-16 w-16 object-cover rounded-lg border border-gray-200" />
                    </div>
                  )}
                  <p className="text-xs text-gray-500">Optional: Upload a photo for the user profile</p>
                </div>

                {/* Full Name */}
                <FloatingInput
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter full name"
                  required
                />

                {/* Company Name */}
                <FloatingInput
                  label="Company Name"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange("companyName", e.target.value)}
                  placeholder="Enter company name (if applicable)"
                />

                {/* ID Card Type and ID Card Number - Side by Side */}
                <div className="grid grid-cols-2 gap-4">
                  <FloatingSelect
                    label="ID Card Type"
                    value={formData.idCardType}
                    onChange={(value) => handleInputChange("idCardType", value)}
                    options={idCardTypeOptions}
                    required
                  />

                  <FloatingInput
                    label="ID Card Number"
                    value={formData.idCardNumber}
                    onChange={(e) => handleInputChange("idCardNumber", e.target.value)}
                    placeholder="Enter ID card number"
                    required
                  />
                </div>

                {/* Email Address and Contact Number - Side by Side */}
                <div className="grid grid-cols-2 gap-4">
                  <FloatingInput
                    type="email"
                    label="Email Address"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    onBlur={handleEmailBlur}
                    placeholder="Enter email address"
                    error={emailTouched && emailError}
                    required
                  />
                  {emailTouched && emailError && (
                    <p className="text-red-500 text-xs mt-1">Please enter a valid email address</p>
                  )}

                  <FloatingPhoneInput
                    label="Contact Number"
                    value={formData.phone}
                    onChange={(value) => handleInputChange("phone", value)}
                    placeholder="Enter contact number"
                    countryCode="MY"
                    required
                  />
                </div>

                {/* Tags - Custom tag input */}
                <div className="space-y-2">
                  <div className="space-y-2">
                    {/* Tag input using FloatingInput */}
                    <FloatingInput
                      label="Tags"
                      value={currentTagInput}
                      onChange={(e) => setCurrentTagInput(e.target.value)}
                      onKeyDown={handleTagInputKeyDown}
                      placeholder="Type a tag and press Enter"
                    />
                    {/* Display existing tags */}
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200"
                          >
                            {tag}
                            <button
                              onClick={() => handleRemoveTag(tag)}
                              className="ml-1 p-0.5 hover:bg-blue-200 rounded transition-colors"
                              title="Remove tag"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">Optional: Add tags to categorize this user. Type and press Enter to add.</p>
                </div>

                {/* Property Units */}
                <FloatingMultipleSelect
                  label="Property Units"
                  value={formData.propertyUnits}
                  onChange={(value: string[]) => handleInputChange("propertyUnits", value)}
                  options={propertyUnitOptions}
                  required
                />

                {/* For Records Only Toggle */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex-1">
                    <label htmlFor="forRecordsOnly" className="font-medium text-gray-900 cursor-pointer">
                      For Records Only
                    </label>
                    <p className="text-sm text-gray-600 mt-1">
                      Create user record for administrative purposes only
                    </p>
                  </div>
                  <Switch
                    id="forRecordsOnly"
                    checked={formData.forRecordsOnly}
                    onCheckedChange={(checked) => handleInputChange("forRecordsOnly", checked)}
                  />
                </div>

                {/* Send Activation Toggle */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex-1">
                    <label
                      htmlFor="sendActivation"
                      className={`font-medium cursor-pointer ${
                        formData.forRecordsOnly ? 'text-gray-400' : 'text-gray-900'
                      }`}
                    >
                      Send Activation Now
                    </label>
                    <p className={`text-sm mt-1 ${
                      formData.forRecordsOnly ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {formData.forRecordsOnly
                        ? 'Activation disabled for records-only users'
                        : 'Send account activation to the user immediately'
                      }
                    </p>
                  </div>
                  <Switch
                    id="sendActivation"
                    checked={formData.sendActivation && !formData.forRecordsOnly}
                    onCheckedChange={(checked) => {
                      if (!formData.forRecordsOnly) {
                        handleInputChange("sendActivation", checked);
                      }
                    }}
                    disabled={formData.forRecordsOnly}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-white rounded-b-xl">
          <div className="flex justify-between space-x-3">
            <Button variant="outline" onClick={handleCancel} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleSaveChanges}
              disabled={!formIsValid}
              className="flex-1 bg-[#2B7FFF] hover:bg-[#2B7FFF]/90"
            >
              Create User
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}