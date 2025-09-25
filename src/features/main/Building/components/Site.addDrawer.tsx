import { Building2, Check, ChevronLeft, ChevronRight, Clock, ImageIcon, Loader2, MapPin, Share2, Trash2, Upload, Users, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { crudToast } from "../../../../components/ui/ToastUtils";
import { Button } from "../../../../components/ui/button";
import { FloatingCombinedInput } from "../../../../components/ui/floating-combined-input";
import { FloatingDateInput } from "../../../../components/ui/floating-date-input";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { FloatingPhoneInput } from "../../../../components/ui/floating-phone-input";
import { FloatingSelect } from "../../../../components/ui/floating-select";
import { FloatingTextarea } from "../../../../components/ui/floating-textarea";
import { Switch } from "../../../../components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../../components/ui/tooltip";
import { WeeklyHoursInput, type DayHours, type WeeklyHours } from "../../../../components/ui/weekly-hours-input";

type ButtonState = 'create' | 'creating' | 'created';

export type DrawerSize = "30%" | "40%" | "50%" | "55%" | "60%" | "70%" | "80%" | "90%";

const getDrawerWidthClass = (size: DrawerSize): string => {
  const sizeMap: Record<DrawerSize, string> = {
    "30%": "w-[30%]",
    "40%": "w-[40%]",
    "50%": "w-[50%]",
    "55%": "w-[55%]",
    "60%": "w-[60%]",
    "70%": "w-[70%]",
    "80%": "w-[80%]",
    "90%": "w-[90%]"
  };
  return sizeMap[size] || "w-[55%]";
};

const getDrawerWidthStyle = (size: DrawerSize): React.CSSProperties => {
  return {
    width: size,
    maxWidth: size
  };
};

interface SiteAddDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  size?: DrawerSize;
}

const defaultDayHours: DayHours = {
  isOpen: false,
  timeslots: []
};

const defaultWeeklyHours: WeeklyHours = {
  monday: { ...defaultDayHours },
  tuesday: { ...defaultDayHours },
  wednesday: { ...defaultDayHours },
  thursday: { ...defaultDayHours },
  friday: { ...defaultDayHours },
  saturday: { ...defaultDayHours },
  sunday: { ...defaultDayHours },
  breakHours: {
    isEnabled: false,
    startTime: "12:00",
    endTime: "13:00"
  }
};

const getDefaultFormData = () => ({
  siteName: "",
  abbreviation: "",
  siteType: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "Malaysia",
  description: "",
  totalProperties: "",
  completionDate: "",
  isActive: true,
  website: "",
  operationHours: { ...defaultWeeklyHours },
  accessNotes: "",
  propertyManagementCompany: "",
  registrationNo: "",
  propertyManagementAddress: "",
  propertyManagementCity: "",
  propertyManagementState: "",
  propertyManagementPostalCode: "",
  propertyManagementPhone: "",
  propertyManagementPhoneCountry: "MY",
  propertyManagementEmail: "",
  sameAsSiteAddress: false,
  developerCompany: "",
  developerPhone: "",
  developerPhoneCountry: "MY",
  developerEmail: "",
  facebookUrl: "",
  instagramUrl: "",
  twitterUrl: "",
  tiktokUrl: "",
  linkedinUrl: "",
  youtubeUrl: "",
  enableSocialSharing: true,
  siteImage: null as File | null,
  siteImagePreview: null as string | null,
});

const getDefaultUrlErrors = () => ({
  website: "",
  facebookUrl: "",
  instagramUrl: "",
  twitterUrl: "",
  tiktokUrl: "",
  linkedinUrl: "",
  youtubeUrl: "",
});

export function SiteAddDrawer({
  isOpen,
  onClose,
  size = "55%",
}: SiteAddDrawerProps) {
  const [activeSection, setActiveSection] = useState("site-information");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [abbreviationManuallyEdited, setAbbreviationManuallyEdited] = useState(false);
  const [buttonState, setButtonState] = useState<ButtonState>('create');
  const [countdown, setCountdown] = useState(0);

  const [formData, setFormData] = useState(getDefaultFormData);
  const [urlErrors, setUrlErrors] = useState(getDefaultUrlErrors);

  const validateUrl = (url: string): boolean => {
    if (!url.trim()) return true;
    try {
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return false;
      }
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleUrlValidation = (field: string, value: string) => {
    const isValid = validateUrl(value);
    setUrlErrors(prev => ({
      ...prev,
      [field]: isValid || !value.trim() ? "" : "Please enter a valid URL (e.g., https://www.example.com)"
    }));
  };

  useEffect(() => {
    if (!abbreviationManuallyEdited && formData.siteName) {
      const words = formData.siteName.trim().split(/\s+/);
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
        abbreviation: abbreviation
      }));
    }
  }, [formData.siteName, abbreviationManuallyEdited]);

  const sidebarSections = [
    {
      id: "site-information",
      label: "Site Information",
      icon: Building2,
    },
    {
      id: "management-contact",
      label: "Management & Contact",
      icon: Users,
    },
    {
      id: "access-information",
      label: "Access Information",
      icon: Clock,
    },
    {
      id: "social-media-links",
      label: "Social Media Links",
      icon: Share2,
    },
  ];

  const handleInputChange = (field: string, value: string | boolean | WeeklyHours) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (field === "abbreviation" && typeof value === "string") {
      setAbbreviationManuallyEdited(true);
    }

    const urlFields = ["website", "facebookUrl", "instagramUrl", "twitterUrl", "tiktokUrl", "linkedinUrl", "youtubeUrl"];
    if (urlFields.includes(field) && typeof value === "string") {
      handleUrlValidation(field, value);
    }

    if (field === "sameAsSiteAddress" && typeof value === "boolean") {
      if (value) {
        setFormData((prev) => ({
          ...prev,
          sameAsSiteAddress: true,
          propertyManagementAddress: prev.address,
          propertyManagementCity: prev.city,
          propertyManagementState: prev.state,
          propertyManagementPostalCode: prev.postalCode,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          sameAsSiteAddress: false,
          propertyManagementAddress: "",
          propertyManagementCity: "",
          propertyManagementState: "",
          propertyManagementPostalCode: "",
        }));
      }
    }

  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Invalid file type', {
          description: 'Please upload a JPEG, PNG, or WebP image file.',
        });
        return;
      }

      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        toast.error('File too large', {
          description: 'Please upload an image smaller than 5MB.',
        });
        return;
      }

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);

      setFormData(prev => ({
        ...prev,
        siteImage: file,
        siteImagePreview: previewUrl
      }));

      toast.success('Image uploaded successfully', {
        description: `${file.name} has been added to the site.`,
      });
    }
  };

  const handleImageRemove = () => {
    // Clean up the preview URL to prevent memory leaks
    if (formData.siteImagePreview) {
      URL.revokeObjectURL(formData.siteImagePreview);
    }

    setFormData(prev => ({
      ...prev,
      siteImage: null,
      siteImagePreview: null
    }));

    toast.success('Image removed', {
      description: 'Site image has been removed.',
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Invalid file type', {
          description: 'Please upload a JPEG, PNG, or WebP image file.',
        });
        return;
      }

      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        toast.error('File too large', {
          description: 'Please upload an image smaller than 5MB.',
        });
        return;
      }

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);

      setFormData(prev => ({
        ...prev,
        siteImage: file,
        siteImagePreview: previewUrl
      }));

      toast.success('Image uploaded successfully', {
        description: `${file.name} has been added to the site.`,
      });
    }
  };

  const handleAbbreviationChange = (value: string) => {
    const truncatedValue = value.slice(0, 10);
    setFormData((prev) => ({
      ...prev,
      abbreviation: truncatedValue,
    }));
    setAbbreviationManuallyEdited(true);
  };

  const handleSaveChanges = () => {
    if (!isFormValid) return;

    setButtonState('creating');

    // Simulate API call
    setTimeout(() => {
      console.log("Saving site data:", formData);
      setButtonState('created');
      setCountdown(3);

      // Show standardized success toast
      crudToast.site.added();

      // Start countdown
      const countdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            // Clean up any preview URLs to prevent memory leaks
            if (formData.siteImagePreview) {
              URL.revokeObjectURL(formData.siteImagePreview);
            }
            // Reset form data to default values
            setFormData(getDefaultFormData());
            setUrlErrors(getDefaultUrlErrors());
            setAbbreviationManuallyEdited(false);
            setActiveSection("site-information");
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
    // Clean up any preview URLs to prevent memory leaks
    if (formData.siteImagePreview) {
      URL.revokeObjectURL(formData.siteImagePreview);
    }

    setFormData(getDefaultFormData());
    setUrlErrors(getDefaultUrlErrors());
    setAbbreviationManuallyEdited(false);
    setButtonState('create');
    setCountdown(0);
    setActiveSection("site-information");
    onClose();
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const stateOptions = [
    { value: "Kuala Lumpur", label: "Kuala Lumpur" },
    { value: "Selangor", label: "Selangor" },
    { value: "Penang", label: "Penang" },
    { value: "Johor", label: "Johor" },
    { value: "Perak", label: "Perak" },
    { value: "Kedah", label: "Kedah" },
    { value: "Kelantan", label: "Kelantan" },
    { value: "Terengganu", label: "Terengganu" },
    { value: "Pahang", label: "Pahang" },
    { value: "Negeri Sembilan", label: "Negeri Sembilan" },
    { value: "Melaka", label: "Melaka" },
    { value: "Perlis", label: "Perlis" },
    { value: "Sabah", label: "Sabah" },
    { value: "Sarawak", label: "Sarawak" },
    { value: "Labuan", label: "Labuan" },
    { value: "Putrajaya", label: "Putrajaya" }
  ];

  // Check if all mandatory fields are filled
  const isMandatoryFieldsFilled = () => {
    return !!(
      formData.siteName.trim() &&
      formData.siteType &&
      formData.address.trim() &&
      formData.city.trim() &&
      formData.state &&
      formData.postalCode.trim()
    );
  };

  const isFormValid = isMandatoryFieldsFilled();

  // Generate map URL based on address fields
  const generateMapUrl = () => {
    const { address, city, state, postalCode } = formData;

    // Build query string based on available fields
    let query = '';

    if (city && state) {
      // Primary case: city + state are available
      query = `${city}, ${state}`;

      if (address) {
        query = `${address}, ${query}`;
      }

      if (postalCode) {
        query = `${query} ${postalCode}`;
      }
    } else if (address && city) {
      // Fallback case: address + city without state
      query = `${address}, ${city}`;

      if (postalCode) {
        query = `${query} ${postalCode}`;
      }
    } else if (city) {
      // Minimal case: just city
      query = city;

      if (postalCode) {
        query = `${query} ${postalCode}`;
      }
    }

    // Add Malaysia as country context
    if (query) {
      query = `${query}, Malaysia`;
    }

    return query;
  };

  // Check if we should show the map (city + state minimum requirement)
  const shouldShowMap = () => {
    return (formData.city.trim() && formData.state) ||
      (formData.address.trim() && formData.city.trim());
  };

  // Create Google Maps Embed URL
  const getMapEmbedUrl = () => {
    const query = generateMapUrl();
    if (!query) return '';

    const encodedQuery = encodeURIComponent(query);
    return `https://maps.google.com/maps?q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  const renderContent = () => {
    switch (activeSection) {
      case "site-information":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg mb-1">Site Information</h2>
              <p className="text-sm text-gray-600 mb-3">
                Configure basic site details and location information for property management.
              </p>
            </div>

            <div className="space-y-4">
              <FloatingCombinedInput
                label="Site Name"
                rightLabel="Abbreviation"
                value={formData.siteName}
                rightValue={formData.abbreviation}
                onChange={(value) => handleInputChange("siteName", value)}
                onRightChange={handleAbbreviationChange}
                rightMaxLength={10}
                className="w-full"
                required
                placeholder="Enter site name"
                rightPlaceholder="Abbreviation"
              />

              <FloatingSelect
                label="Site Type"
                options={[
                  { value: "Residential", label: "Residential" },
                  { value: "Commercial", label: "Commercial" },
                  { value: "Mixed Development", label: "Mixed Development" },
                  { value: "Industrial", label: "Industrial" },
                  { value: "Institutional", label: "Institutional" },
                  { value: "Township", label: "Township" }
                ]}
                value={formData.siteType}
                onChange={(value) => handleInputChange("siteType", value)}
                className="w-full"
                required
              />

              <FloatingTextarea
                label="Address"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                className="w-full"
                rows={2}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FloatingInput
                  label="City"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className="w-full"
                  required
                />
                <FloatingSelect
                  label="State"
                  options={stateOptions}
                  value={formData.state}
                  onChange={(value) => handleInputChange("state", value)}
                  className="w-full"
                  required
                />
                <FloatingInput
                  label="Postal Code"
                  value={formData.postalCode}
                  onChange={(e) => handleInputChange("postalCode", e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              {/* Live Map Preview */}
              {shouldShowMap() && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-6 h-6 rounded-md bg-blue-100">
                      <MapPin className="h-3 w-3 text-blue-600" />
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-gray-900">Location Preview</h5>
                      <p className="text-xs text-gray-500">Live map preview based on address details</p>
                    </div>
                  </div>

                  <div className="relative rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                    <div className="aspect-video w-full">
                      {getMapEmbedUrl() ? (
                        <iframe
                          src={getMapEmbedUrl()}
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          scrolling="no"
                          marginHeight={0}
                          marginWidth={0}
                          title="Location Preview"
                          className="rounded-lg"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                          <div className="text-center">
                            <Loader2 className="h-8 w-8 animate-spin text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">Loading map...</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Map Info Overlay */}
                    <div className="absolute top-2 left-2 right-2">
                      <div className="bg-white/90 backdrop-blur-sm rounded-md px-3 py-2 shadow-sm border border-white/20">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-600 flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium text-gray-900 truncate">
                              {generateMapUrl()}
                            </p>
                            {formData.postalCode ? (
                              <p className="text-xs text-gray-500">Precise location with postal code</p>
                            ) : (
                              <p className="text-xs text-gray-500">Broader area - add postal code for precision</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FloatingInput
                  label="No of Properties"
                  type="number"
                  value={formData.totalProperties}
                  onChange={(e) => handleInputChange("totalProperties", e.target.value)}
                  className="w-full"
                />
                <FloatingDateInput
                  label="CDC Date"
                  value={formData.completionDate}
                  onChange={(value) => handleInputChange("completionDate", value)}
                  className="w-full"
                />
              </div>

              <FloatingTextarea
                label="Description"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className="w-full"
                rows={3}
              />

              <div className="space-y-1">
                <FloatingInput
                  label="Website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange("website", e.target.value)}
                  className="w-full"
                  placeholder="https://www.example.com"
                  error={!!urlErrors.website}
                />
                {urlErrors.website && (
                  <p className="text-sm text-red-500 mt-1">{urlErrors.website}</p>
                )}
              </div>

              {/* Site Image Upload */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-6 h-6 rounded-md bg-blue-100">
                    <ImageIcon className="h-3 w-3 text-blue-600" />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-gray-900">Site Image</h5>
                    <p className="text-xs text-gray-500">Upload an image to represent this site (optional)</p>
                  </div>
                </div>

                {formData.siteImagePreview ? (
                  // Image Preview with Remove Option
                  <div className="relative rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <img
                          src={formData.siteImagePreview || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80"}
                          alt="Site preview"
                          className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleImageRemove}
                          className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full bg-white border border-gray-300 hover:bg-gray-50"
                          title="Remove image"
                        >
                          <Trash2 className="h-3 w-3 text-gray-600" />
                        </Button>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {formData.siteImage?.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formData.siteImage && (formData.siteImage.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <div className="mt-2">
                          <label className="inline-flex">
                            <span className="text-xs text-blue-600 hover:text-blue-800 cursor-pointer">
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
                    className="relative rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition-colors duration-200 p-6 text-center cursor-pointer"
                    onDragOver={handleDragOver}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('siteImageInput')?.click()}
                  >
                    <input
                      id="siteImageInput"
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                    <div className="space-y-2">
                      <div className="flex justify-center">
                        <Upload className="h-8 w-8 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Upload site image</p>
                        <p className="text-xs text-gray-500">Drag and drop or click to browse</p>
                      </div>
                      <div className="text-xs text-gray-400">
                        Supports: JPEG, PNG, WebP • Max size: 5MB
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <label className="text-sm font-medium text-gray-700">Active Site</label>
                  <p className="text-xs text-gray-500">Enable this site for operations</p>
                </div>
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) => handleInputChange("isActive", checked)}
                />
              </div>
            </div>
          </div>
        );

      case "access-information":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg mb-1">Access Information</h2>
              <p className="text-sm text-gray-600 mb-3">
                Configure operation hours and access control settings for site security.
              </p>
            </div>

            <div className="space-y-8">
              <div className="space-y-1">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-start text-base">
                    <span className="bg-white pr-4 text-slate-600 font-medium">Operation Hours</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Configure daily operation schedule and working hours for the site</p>
              </div>

              <WeeklyHoursInput
                value={formData.operationHours}
                onChange={(hours) => handleInputChange("operationHours", hours)}
                className="w-full"
              />

              <div className="space-y-1">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-start text-base">
                    <span className="bg-white pr-4 text-slate-600 font-medium">Access Rules & Guidelines</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Define access policies, security procedures, and visitor guidelines for the site</p>
              </div>

              <div className="space-y-1">
                <FloatingTextarea
                  label="Access Notes"
                  value={formData.accessNotes}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    if (newValue.length <= 500) {
                      handleInputChange("accessNotes", newValue);
                    }
                  }}
                  className="w-full"
                  rows={6}
                  placeholder="E.g. Access instructions, gate rules, holiday schedules..."
                  maxLength={500}
                />
                <div className="text-xs text-muted-foreground text-right">
                  {formData.accessNotes.length}/500
                </div>
              </div>
            </div>
          </div>
        );

      case "management-contact":
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-lg mb-1">Management & Contact</h2>
              <p className="text-sm text-gray-600 mb-3">
                Configure management company details and developer contact information.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-start text-base">
                    <span className="bg-white pr-4 text-slate-600 font-medium">Management Information</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Configure the property management company details and contact information</p>
              </div>

              <FloatingInput
                label="Company Name"
                value={formData.propertyManagementCompany}
                onChange={(e) => handleInputChange("propertyManagementCompany", e.target.value)}
                className="w-full"
              />

              <FloatingInput
                label="Registration No"
                value={formData.registrationNo}
                onChange={(e) => handleInputChange("registrationNo", e.target.value)}
                className="w-full"
              />

              <div className="flex items-center space-x-2 py-2">
                <div className="relative">
                  <input
                    type="checkbox"
                    id="sameAsSiteAddress"
                    checked={formData.sameAsSiteAddress}
                    onChange={(e) => handleInputChange("sameAsSiteAddress", e.target.checked)}
                    className="sr-only"
                  />
                  <label
                    htmlFor="sameAsSiteAddress"
                    className="w-4 h-4 rounded-[4px] border cursor-pointer flex items-center justify-center transition-all duration-200 ease-in-out"
                    style={{
                      backgroundColor: formData.sameAsSiteAddress ? '#2B7FFF' : 'transparent',
                      borderColor: formData.sameAsSiteAddress ? '#2B7FFF' : '#9ca3af'
                    }}
                  >
                    {formData.sameAsSiteAddress && (
                      <Check className="w-3 h-3 text-white" strokeWidth={2.5} />
                    )}
                  </label>
                </div>
                <label htmlFor="sameAsSiteAddress" className="text-sm text-gray-700 cursor-pointer">Same as Site Address</label>
              </div>

              {!formData.sameAsSiteAddress && (
                <>
                  <FloatingTextarea
                    label="Address"
                    value={formData.propertyManagementAddress}
                    onChange={(e) => handleInputChange("propertyManagementAddress", e.target.value)}
                    className="w-full"
                    rows={2}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FloatingInput
                      label="City"
                      value={formData.propertyManagementCity}
                      onChange={(e) => handleInputChange("propertyManagementCity", e.target.value)}
                      className="w-full"
                    />
                    <FloatingSelect
                      label="State"
                      options={stateOptions}
                      value={formData.propertyManagementState}
                      onChange={(value) => handleInputChange("propertyManagementState", value)}
                      className="w-full"
                    />
                    <FloatingInput
                      label="Postal Code"
                      value={formData.propertyManagementPostalCode}
                      onChange={(e) => handleInputChange("propertyManagementPostalCode", e.target.value)}
                      className="w-full"
                    />
                  </div>
                </>
              )}

              <FloatingPhoneInput
                label="Phone No"
                value={formData.propertyManagementPhone}
                countryCode={formData.propertyManagementPhoneCountry}
                onChange={(value) => handleInputChange("propertyManagementPhone", value)}
                onCountryChange={(code) => handleInputChange("propertyManagementPhoneCountry", code)}
                className="w-full"
              />

              <FloatingInput
                label="Email"
                type="email"
                value={formData.propertyManagementEmail}
                onChange={(e) => handleInputChange("propertyManagementEmail", e.target.value)}
                className="w-full"
              />
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-start text-base">
                    <span className="bg-white pr-4 text-slate-600 font-medium">Developer Information</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Configure the developer company details if different from property management</p>
              </div>

              <FloatingInput
                label="Company Name"
                value={formData.developerCompany}
                onChange={(e) => handleInputChange("developerCompany", e.target.value)}
                className="w-full"
              />

              <FloatingPhoneInput
                label="Phone No"
                value={formData.developerPhone}
                countryCode={formData.developerPhoneCountry}
                onChange={(value) => handleInputChange("developerPhone", value)}
                onCountryChange={(code) => handleInputChange("developerPhoneCountry", code)}
                className="w-full"
              />

              <FloatingInput
                label="Email"
                type="email"
                value={formData.developerEmail}
                onChange={(e) => handleInputChange("developerEmail", e.target.value)}
                className="w-full"
              />
            </div>
          </div>
        );

      case "social-media-links":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg mb-1">Social Media Links</h2>
              <p className="text-sm text-gray-600 mb-3">
                Configure social media presence and sharing options for public engagement.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <FloatingInput
                  label="Facebook Page URL"
                  value={formData.facebookUrl}
                  onChange={(e) => handleInputChange("facebookUrl", e.target.value)}
                  className="w-full"
                  placeholder="https://www.facebook.com/yourpage"
                  error={!!urlErrors.facebookUrl}
                />
                {urlErrors.facebookUrl && (
                  <p className="text-sm text-red-500">{urlErrors.facebookUrl}</p>
                )}
              </div>

              <div className="space-y-1">
                <FloatingInput
                  label="Instagram Profile URL"
                  value={formData.instagramUrl}
                  onChange={(e) => handleInputChange("instagramUrl", e.target.value)}
                  className="w-full"
                  placeholder="https://www.instagram.com/yourprofile"
                  error={!!urlErrors.instagramUrl}
                />
                {urlErrors.instagramUrl && (
                  <p className="text-sm text-red-500">{urlErrors.instagramUrl}</p>
                )}
              </div>

              <div className="space-y-1">
                <FloatingInput
                  label="X Profile URL"
                  value={formData.twitterUrl}
                  onChange={(e) => handleInputChange("twitterUrl", e.target.value)}
                  className="w-full"
                  placeholder="https://www.x.com/yourprofile"
                  error={!!urlErrors.twitterUrl}
                />
                {urlErrors.twitterUrl && (
                  <p className="text-sm text-red-500">{urlErrors.twitterUrl}</p>
                )}
              </div>

              <div className="space-y-1">
                <FloatingInput
                  label="TikTok Profile URL"
                  value={formData.tiktokUrl}
                  onChange={(e) => handleInputChange("tiktokUrl", e.target.value)}
                  className="w-full"
                  placeholder="https://www.tiktok.com/@yourprofile"
                  error={!!urlErrors.tiktokUrl}
                />
                {urlErrors.tiktokUrl && (
                  <p className="text-sm text-red-500">{urlErrors.tiktokUrl}</p>
                )}
              </div>

              <div className="space-y-1">
                <FloatingInput
                  label="LinkedIn Company URL"
                  value={formData.linkedinUrl}
                  onChange={(e) => handleInputChange("linkedinUrl", e.target.value)}
                  className="w-full"
                  placeholder="https://www.linkedin.com/company/yourcompany"
                  error={!!urlErrors.linkedinUrl}
                />
                {urlErrors.linkedinUrl && (
                  <p className="text-sm text-red-500">{urlErrors.linkedinUrl}</p>
                )}
              </div>

              <div className="space-y-1">
                <FloatingInput
                  label="YouTube Channel URL"
                  value={formData.youtubeUrl}
                  onChange={(e) => handleInputChange("youtubeUrl", e.target.value)}
                  className="w-full"
                  placeholder="https://www.youtube.com/channel/yourchannel"
                  error={!!urlErrors.youtubeUrl}
                />
                {urlErrors.youtubeUrl && (
                  <p className="text-sm text-red-500">{urlErrors.youtubeUrl}</p>
                )}
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <label className="text-sm font-medium text-gray-700">Enable Social Sharing</label>
                  <p className="text-xs text-gray-500">Allow social media sharing for public view</p>
                </div>
                <Switch
                  checked={formData.enableSocialSharing}
                  onCheckedChange={(checked) => handleInputChange("enableSocialSharing", checked)}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-black/55 z-[9998] transition-all duration-300 ease-out"
          onClick={onClose}
        />
      )}

      {/* Add Site Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col max-w-[90%] ${getDrawerWidthClass(size)} rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${isOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0"
          }`}
        style={{
          ...getDrawerWidthStyle(size),
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Drawer Header - Full Width */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  Add Site
                </h3>
                <p className="text-sm text-muted-foreground">
                  Create a new site with comprehensive configuration options
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200 ml-4"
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
                <nav className="space-y-1 px-0">
                  {sidebarSections.map((section) => {
                    const IconComponent = section.icon;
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
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive
                              ? "text-primary"
                              : "text-[#374151] hover:text-primary"
                              }`}
                          >
                            <IconComponent className="h-4 w-4" />
                          </div>
                        ) : (
                          <>
                            <IconComponent className="w-4 h-4 mr-3" />
                            <span className="truncate font-medium">{section.label}</span>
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
            <div className="p-4 border-t border-gray-200/50 shrink-0 transition-all duration-300">
              {sidebarCollapsed ? (
                <button
                  onClick={toggleSidebar}
                  className="w-full h-8 flex items-center justify-center rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                  title="Expand sidebar"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <Button
                  variant="ghost"
                  onClick={toggleSidebar}
                  className="w-full justify-start h-8 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <ChevronLeft className="w-4 h-4 mr-3" />
                  <span>Collapse</span>
                </Button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 sidebar-scroll bg-white">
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
              className="px-6 py-2 border-gray-300 text-slate-600 hover:bg-slate-50 bg-white transition-all duration-200 rounded-lg"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveChanges}
              disabled={!isFormValid || buttonState !== 'create'}
              className={`px-6 py-2 text-white transition-all duration-200 rounded-lg ${!isFormValid || buttonState !== 'create'
                ? 'bg-[#2B7FFF]/50 cursor-not-allowed'
                : 'bg-[#2B7FFF] hover:bg-[#2B7FFF]/90'
                }`}
            >
              {buttonState === 'create' && 'Create'}
              {buttonState === 'creating' && 'Creating...'}
              {buttonState === 'created' && `Created (${countdown})`}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}