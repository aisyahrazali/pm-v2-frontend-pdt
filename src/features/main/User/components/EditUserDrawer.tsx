import React, { useState, useEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";
import { Switch } from "../../../../components/ui/switch";
import { FloatingSelect } from "../../../../components/ui/floating-select";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { FloatingPhoneInput } from "../../../../components/ui/floating-phone-input";
import { crudToast } from "../../../../components/ui/ToastUtils";
import {
  X,
  Maximize2,
  Minimize2,
  Users,
  Mail,
  User,
  Loader2,
  Check,
} from "lucide-react";

interface EditUserDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (userData: UserFormData) => void;
  size?: "40%" | "55%";
  onSizeChange?: (size: "40%" | "55%") => void;
  existingUsers?: any[];
  title?: string;
  description?: string;
  showOverlay?: boolean;
  userData?: UserFormData; // Pre-filled data for editing
}

interface UserFormData {
  id: string;
  name: string;
  residenceIdType: string;
  residenceId: string;
  email: string;
  phone: string;
  sendActivation: boolean;
  forRecordsOnly: boolean;
  companyName: string;
  tags: string[];
  photo?: File | null;
  photoPreview?: string;
}

const getDefaultFormData = (existingData?: UserFormData): UserFormData => ({
  id: existingData?.id || "",
  name: existingData?.name || "",
  residenceIdType: existingData?.residenceIdType || "ic",
  residenceId: existingData?.residenceId || "",
  email: existingData?.email || "",
  phone: existingData?.phone || "",
  sendActivation: existingData?.sendActivation ?? false,
  forRecordsOnly: existingData?.forRecordsOnly ?? false,
  companyName: existingData?.companyName || "",
  tags: existingData?.tags || [],
  photo: existingData?.photo || null,
  photoPreview: existingData?.photoPreview || "",
});

export function EditUserDrawer({
  isOpen,
  onClose,
  onSave,
  size = "40%", // Default to standard size
  onSizeChange,
  title = "Edit User",
  description = "Update user information and property access settings.",
  showOverlay = true,
  userData,
}: EditUserDrawerProps) {
  const [formData, setFormData] = useState<UserFormData>(() => getDefaultFormData(userData));

  // Button states and countdown
  const [buttonState, setButtonState] = useState<
    "save" | "saving" | "saved"
  >("save");
  const [countdown, setCountdown] = useState(3);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Form change tracking
  const [hasFormChanged, setHasFormChanged] = useState(false);
  const [initialFormData, setInitialFormData] = useState<UserFormData>(() => getDefaultFormData(userData));

  // Email validation state
  const [emailError, setEmailError] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  // Photo upload ref and state
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Tag input state
  const [currentTagInput, setCurrentTagInput] = useState("");

  // Reset form when drawer opens or user data changes
  useEffect(() => {
    if (isOpen) {
      // Clear any existing countdown interval
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }

      const newFormData = getDefaultFormData(userData);
      setFormData(newFormData);
      setInitialFormData(getDefaultFormData(userData)); // Create separate reference
      setButtonState("save");
      setCountdown(3);
      setEmailError(false);
      setEmailTouched(false);
      setHasFormChanged(false);
      setCurrentTagInput("");
    }
  }, [isOpen]);

  // Cleanup interval on unmount and photo preview URLs
  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
      // Clean up photo preview URL
      if (formData.photoPreview) {
        URL.revokeObjectURL(formData.photoPreview);
      }
    };
  }, [formData.photoPreview]);

  const handleInputChange = (
    field: keyof UserFormData,
    value: string | string[] | boolean | File | null,
  ) => {
    const newData = {
      ...formData,
      [field]: value,
    };

    setFormData(newData);

    // Check if form has changed from initial state
    const hasChanged =
      (newData.name || "") !== (initialFormData.name || "") ||
      (newData.residenceIdType || "") !== (initialFormData.residenceIdType || "") ||
      (newData.residenceId || "") !== (initialFormData.residenceId || "") ||
      (newData.email || "") !== (initialFormData.email || "") ||
      (newData.phone || "") !== (initialFormData.phone || "") ||
      newData.sendActivation !== initialFormData.sendActivation ||
      newData.forRecordsOnly !== initialFormData.forRecordsOnly ||
      (newData.companyName || "") !== (initialFormData.companyName || "") ||
      JSON.stringify(newData.tags || []) !== JSON.stringify(initialFormData.tags || []) ||
      newData.photo !== initialFormData.photo;
    setHasFormChanged(hasChanged);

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

  // Photo handling functions
  const handleChoosePhoto = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!validTypes.includes(file.type)) {
        alert('Please select a valid image file (JPG, PNG, or GIF)');
        return;
      }

      // Validate file size (5MB limit)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        alert('File size must be less than 5MB');
        return;
      }

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);

      // Update form data
      handleInputChange('photo', file);
      handleInputChange('photoPreview', previewUrl);
    }
  };

  const handleRemovePhoto = () => {
    // Clean up the preview URL to prevent memory leaks
    if (formData.photoPreview) {
      URL.revokeObjectURL(formData.photoPreview);
    }

    handleInputChange('photo', null);
    handleInputChange('photoPreview', '');

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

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

  // ID Type options - Malaysian-specific
  const idTypeOptions = [
    { value: "ic", label: "IC Number (MyKad)" },
    { value: "passport", label: "Passport" },
    { value: "employee-id", label: "Employee ID" },
    { value: "student-id", label: "Student ID" },
    { value: "driving-license", label: "Driving License" },
    { value: "other", label: "Other ID" },
  ];




  // Form validation
  const isFormValid = (): boolean => {
    const hasName = Boolean(
      formData.name &&
        formData.name.trim().length > 0,
    );
    const hasResidenceIdType = Boolean(
      formData.residenceIdType &&
        formData.residenceIdType.trim().length > 0,
    );
    const hasResidenceId = Boolean(
      formData.residenceId &&
        formData.residenceId.trim().length > 0,
    );
    const hasEmail = Boolean(
      formData.email &&
        formData.email.trim().length > 0,
    );
    const hasPhone = Boolean(
      formData.phone &&
        formData.phone.trim().length > 0,
    );

    // Email validation
    const isEmailValid = !formData.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());

    return hasName && hasResidenceIdType && hasResidenceId && hasEmail && hasPhone && isEmailValid;
  };

  const handleSaveChanges = async () => {
    // Email validation
    if (formData.email && formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      alert("Please enter a valid email address");
      return;
    }

    // Clear any existing countdown interval
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    // Start saving state
    setButtonState("saving");

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Call the onSave function with updated data
      onSave(formData);

      // Show success toast
      crudToast.user.updated();

      // Show saved state with countdown
      setButtonState("saved");
      setCountdown(3);

      // Start countdown
      const newCountdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(newCountdownInterval);
            countdownIntervalRef.current = null;
            handleCancel();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      countdownIntervalRef.current = newCountdownInterval;
    } catch (error) {
      // Handle error case - reset to save state
      setButtonState("save");
      console.error('Error updating user:', error);
    }
  };

  const handleCancel = () => {
    // Clear any existing countdown interval
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    // Clean up photo preview URL if it exists
    if (formData.photoPreview) {
      URL.revokeObjectURL(formData.photoPreview);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    // Reset form data to original
    const resetFormData = getDefaultFormData(userData);
    setFormData(resetFormData);
    setInitialFormData(resetFormData);
    setButtonState("save");
    setCountdown(3);
    setEmailError(false);
    setEmailTouched(false);
    setHasFormChanged(false);
    setCurrentTagInput("");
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

      {/* Edit User Drawer */}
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
          {/* User Information Section */}
          <div className="space-y-6">
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">User Information</h4>
              <p className="text-sm text-gray-600">Update user details and settings</p>
            </div>

            <div className="space-y-4">
              {/* Photo Upload Section */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900">
                  Photo Upload <span className="text-gray-400">(Optional)</span>
                </label>
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                    {formData.photoPreview ? (
                      <>
                        <img
                          src={formData.photoPreview}
                          alt="Profile preview"
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <button
                          onClick={handleRemovePhoto}
                          className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors duration-200"
                          title="Remove photo"
                        >
                          ×
                        </button>
                      </>
                    ) : (
                      <User className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-fit"
                      onClick={handleChoosePhoto}
                      type="button"
                    >
                      {formData.photoPreview ? 'Change Photo' : 'Choose Photo'}
                    </Button>
                    <p className="text-xs text-gray-500">Max 5MB • JPG, PNG, GIF</p>
                  </div>
                </div>
                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/jpg,image/png,image/gif"
                  className="hidden"
                />
              </div>

              {/* Name */}
              <FloatingInput
                label="Name *"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Enter full name"
              />

              {/* Company Name */}
              <FloatingInput
                label="Company Name"
                value={formData.companyName || ""}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                placeholder="Enter company name"
              />

              {/* ID Type and ID Card Number - Combined Row */}
              <div className="grid grid-cols-2 gap-4">
                <FloatingSelect
                  label="ID Type *"
                  options={idTypeOptions}
                  value={formData.residenceIdType}
                  onChange={(value) => handleInputChange("residenceIdType", value)}
                />

                <FloatingInput
                  label="ID Card Number *"
                  value={formData.residenceId}
                  onChange={(e) => handleInputChange("residenceId", e.target.value)}
                  placeholder="Enter ID card number"
                />
              </div>

              {/* Email and Phone - Combined Row */}
              <div className="grid grid-cols-2 gap-4">
                <FloatingInput
                  label="Email *"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  onBlur={handleEmailBlur}
                  placeholder="Enter email address"
                  error={emailError && emailTouched}
                />

                <FloatingPhoneInput
                  label="Phone No. *"
                  value={formData.phone}
                  onChange={(value) => handleInputChange("phone", value)}
                  placeholder="Enter phone number"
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

              {/* For Records Only Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">For Records Only</p>
                    <p className="text-sm text-gray-600">
                      User will be created for record-keeping purposes only
                    </p>
                  </div>
                </div>
                <Switch
                  checked={formData.forRecordsOnly || false}
                  onCheckedChange={(checked) => handleInputChange("forRecordsOnly", checked)}
                />
              </div>

              {/* Send Activation Toggle - Disabled when For Records Only is enabled */}
              <div className={`flex items-center justify-between p-4 rounded-lg ${
                formData.forRecordsOnly ? 'bg-gray-100' : 'bg-gray-50'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    formData.forRecordsOnly ? 'bg-gray-400' : 'bg-blue-600'
                  }`}>
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className={`font-medium ${
                      formData.forRecordsOnly ? 'text-gray-500' : 'text-gray-900'
                    }`}>Send Activation Now?</p>
                    <p className={`text-sm ${
                      formData.forRecordsOnly ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      User will be invited to activate and access their account
                    </p>
                  </div>
                </div>
                <Switch
                  checked={formData.sendActivation && !formData.forRecordsOnly}
                  onCheckedChange={(checked) => handleInputChange("sendActivation", checked)}
                  disabled={formData.forRecordsOnly}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl shrink-0">
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={handleCancel}
              className="px-6"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveChanges}
              disabled={!hasFormChanged || buttonState === "saving" || buttonState === "saved"}
              className={`px-6 py-2 text-white transition-all duration-200 ${
                buttonState === "save"
                  ? (hasFormChanged ? "bg-[#2B7FFF] hover:bg-[#2B7FFF]/90" : "bg-[#2B7FFF]/30 cursor-not-allowed")
                  : buttonState === "saving"
                  ? "bg-[#2B7FFF]/80 cursor-not-allowed"
                  : "bg-green-600"
              }`}
            >
              {buttonState === "saving" && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {buttonState === "saved" && (
                <Check className="mr-2 h-4 w-4" />
              )}
              {buttonState === "save" && "Save"}
              {buttonState === "saving" && "Saving..."}
              {buttonState === "saved" && `Saved (${countdown}s)`}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}