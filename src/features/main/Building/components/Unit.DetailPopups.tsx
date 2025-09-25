import {
  ArrowLeft,
  CalendarIcon,
  Check,
  Copy,
  Download,
  Edit,
  History,
  Mic,
  QrCode,
  Save,
  Share,
  StickyNote,
  UserCog,
  X
} from 'lucide-react';
import React from 'react';
import { toast } from "sonner";
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Calendar as CalendarComponent } from '../../../../components/ui/calendar';
import { FloatingInput } from '../../../../components/ui/floating-input';
import { FloatingTextarea } from '../../../../components/ui/floating-textarea';
import { ImageWithFallback } from '../../../../components/ui/ImageWithFallback';
import { Label } from '../../../../components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '../../../../components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { StandardPopup } from '../../../../components/ui/standard-popup';
import { Switch } from '../../../../components/ui/switch';
import qrCodeEnabledImage from "../../Assets/photo-1586023492125-27b2c045efd7.jpeg";
import { UnitShowPage } from '../data/Unit.showPage.mockData';

interface UnitQRCodeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  unitName?: string;
  unitId?: string;
}

// Type definitions for better type safety
interface Owner {
  id: number;
  name: string;
  email: string;
  phone: string;
  relationship: string;
  moveInDate: string;
  status: string;
}

interface Occupant {
  id: number;
  name: string;
  type: string;
  relationship: string;
  phone: string;
  email: string;
  moveInDate: string;
  status: string;
  emergencyContact: string;
  documents: string[];
}

interface IntercomData {
  id?: string;
  unitNumber: string;
  building: string;
  personId: string;
  personName: string;
  personType: 'Owner' | 'Occupant';
  status: 'Active' | 'Inactive';
  isVisible: boolean;
  number: string;
  notes: string;
  lastUpdated?: string;
}

interface NoteData {
  id?: string;
  title: string;
  content: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  isPrivate: boolean;
  createdAt?: string;
  author?: string;
  lastModified?: string;
}

interface OwnerData {
  id?: string;
  name: string;
  email?: string;
  phone?: string;
  type?: string;
  startDate?: Date | string;
  endDate?: Date | string;
  notes?: string;
}

// QR Code Drawer Component
export const UnitQRCodeDrawer = ({
  isOpen,
  onClose,
  unitName = "Unit 15-08",
  unitId = "U001",
}: UnitQRCodeDrawerProps) => {
  const [isQRSharingEnabled, setIsQRSharingEnabled] = React.useState(true);
  const [downloadState, setDownloadState] = React.useState<'idle' | 'downloading' | 'downloaded'>('idle');
  const [countdown, setCountdown] = React.useState(3);
  const [showShareView, setShowShareView] = React.useState(false);
  const [linkCopied, setLinkCopied] = React.useState(false);
  const [emailAddress, setEmailAddress] = React.useState("");
  const [isEmailSending, setIsEmailSending] = React.useState(false);
  const [isEmailInvalid, setIsEmailInvalid] = React.useState(false);
  const downloadStateRef = React.useRef<'idle' | 'downloading' | 'downloaded'>('idle');
  const cleanupFunctionsRef = React.useRef<(() => void)[]>([]);

  // Static QR link since QR is static
  const qrLink = `https://cloudcity.com/qr/unit/${unitId}`;

  // Email validation function
  const validateEmail = (email: string): boolean => {
    if (!email.trim()) return true; // Empty email is not invalid, just not filled
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle email change with validation
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmailAddress(value);

    // Only show invalid state if user has typed something
    if (value.trim() && !validateEmail(value)) {
      setIsEmailInvalid(true);
    } else {
      setIsEmailInvalid(false);
    }
  };

  const handleShare = () => {
    setShowShareView(true);
  };

  const handleBackToQR = () => {
    setShowShareView(false);
    setEmailAddress("");
    setLinkCopied(false);
    setIsEmailInvalid(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(qrLink);
      setLinkCopied(true);
      toast.success("QR link copied to clipboard");
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (error) {
      toast.error("Failed to copy link");
    }
  };

  const handleEmailShare = async () => {
    if (!emailAddress.trim()) {
      toast.error("Please enter an email address");
      return;
    }

    if (!validateEmail(emailAddress)) {
      setIsEmailInvalid(true);
      toast.error("Please enter a valid email address");
      return;
    }

    setIsEmailSending(true);

    try {
      // Simulate email sending (in real app, this would be an API call)
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast.success(`QR code shared successfully to ${emailAddress}`);
      setEmailAddress("");
      setIsEmailInvalid(false);
      setShowShareView(false);
    } catch (error) {
      toast.error("Failed to send email");
    } finally {
      setIsEmailSending(false);
    }
  };

  const handleDownload = async () => {
    try {
      if (!isQRSharingEnabled) {
        toast.error("QR Code sharing is disabled");
        return;
      }

      // Clean up any previous event listeners
      cleanupFunctionsRef.current.forEach(cleanup => cleanup());
      cleanupFunctionsRef.current = [];

      // Step 1: Set to downloading state immediately to show "Downloading..." button
      setDownloadState('downloading');
      downloadStateRef.current = 'downloading';

      // Create a temporary image element to download
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.crossOrigin = 'anonymous';
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `${unitName}_QR_Code.png`;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            document.body.appendChild(link);

            // Function to start countdown ONLY after return from opened file
            const startCountdownAfterReturn = () => {
              // Ensure we're still in downloading state before transitioning
              if (downloadStateRef.current !== 'downloading') return;

              // Step 4: After return detected, set to downloaded state and start countdown
              setDownloadState('downloaded');
              downloadStateRef.current = 'downloaded';
              setCountdown(3);

              // Show success toast
              toast.success("QR Code downloaded successfully!");

              // Step 5: Start countdown timer that will auto-close drawer
              let timeLeft = 3;
              const timer = setInterval(() => {
                timeLeft -= 1;
                setCountdown(timeLeft);

                if (timeLeft <= 0) {
                  clearInterval(timer);
                  onClose(); // Close the drawer
                  // Reset states for next use
                  setTimeout(() => {
                    setDownloadState('idle');
                    downloadStateRef.current = 'idle';
                    setCountdown(3);
                  }, 500);
                }
              }, 1000);
            };

            // Step 3: Listen for window focus to detect when user returns from opened file tab
            const handleWindowFocus = () => {
              // Small delay to ensure user has fully returned
              setTimeout(() => {
                if (downloadStateRef.current === 'downloading') {
                  startCountdownAfterReturn();
                }
              }, 300);
            };

            // Also listen for visibility change as backup method
            const handleVisibilityChange = () => {
              if (!document.hidden && downloadStateRef.current === 'downloading') {
                // Small delay to ensure user has fully returned
                setTimeout(() => {
                  if (downloadStateRef.current === 'downloading') {
                    startCountdownAfterReturn();
                  }
                }, 300);
              }
            };

            // Set up event listeners before triggering download
            window.addEventListener('focus', handleWindowFocus);
            document.addEventListener('visibilitychange', handleVisibilityChange);

            // Store cleanup functions
            const cleanup = () => {
              window.removeEventListener('focus', handleWindowFocus);
              document.removeEventListener('visibilitychange', handleVisibilityChange);
            };
            cleanupFunctionsRef.current.push(cleanup);

            // Step 2: Trigger download
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            // Fallback: If no focus/visibility change detected after 12 seconds, start countdown anyway
            setTimeout(() => {
              if (downloadStateRef.current === 'downloading') {
                cleanup();
                startCountdownAfterReturn();
              }
            }, 12000);
          }
        }, 'image/png');
      };

      img.onerror = () => {
        // Fallback: simulate file opening process with focus detection for when image fails to load
        const startCountdownAfterReturn = () => {
          if (downloadStateRef.current !== 'downloading') return;

          setDownloadState('downloaded');
          downloadStateRef.current = 'downloaded';
          setCountdown(3);

          // Show success toast even on fallback
          toast.success("QR Code downloaded successfully!");

          let timeLeft = 3;
          const timer = setInterval(() => {
            timeLeft -= 1;
            setCountdown(timeLeft);

            if (timeLeft <= 0) {
              clearInterval(timer);
              onClose(); // Close the drawer
              // Reset states for next use
              setTimeout(() => {
                setDownloadState('idle');
                downloadStateRef.current = 'idle';
                setCountdown(3);
              }, 500);
            }
          }, 1000);
        };

        // Listen for focus/visibility change during fallback
        const handleWindowFocus = () => {
          setTimeout(() => {
            if (downloadStateRef.current === 'downloading') {
              startCountdownAfterReturn();
            }
          }, 300);
        };

        const handleVisibilityChange = () => {
          if (!document.hidden && downloadStateRef.current === 'downloading') {
            setTimeout(() => {
              if (downloadStateRef.current === 'downloading') {
                startCountdownAfterReturn();
              }
            }, 300);
          }
        };

        window.addEventListener('focus', handleWindowFocus);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        const cleanup = () => {
          window.removeEventListener('focus', handleWindowFocus);
          document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
        cleanupFunctionsRef.current.push(cleanup);

        // Show alert to simulate opening file interaction
        alert(`QR Code for ${unitName} would be opened in a new tab here.`);

        // Fallback timeout for error case
        setTimeout(() => {
          if (downloadStateRef.current === 'downloading') {
            cleanup();
            startCountdownAfterReturn();
          }
        }, 12000);
      };

      img.src = qrCodeEnabledImage;
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Failed to download QR Code. Please try again.");
      // Reset to idle state on error
      setDownloadState('idle');
      downloadStateRef.current = 'idle';
    }
  };

  const handleClose = () => {
    setShowShareView(false);
    setEmailAddress("");
    setLinkCopied(false);
    setIsEmailInvalid(false);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-black/55 z-[9998] transition-all duration-300 ease-out"
          onClick={handleClose}
        />
      )}

      {/* QR Code Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col w-1/3 rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${isOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0"
          }`}
        style={{
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3 mt-1">
                {showShareView ? (
                  <Share className="w-4 h-4 text-white" />
                ) : (
                  <QrCode className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center mb-1">
                  {showShareView ? (
                    <h3 className="text-lg font-semibold text-[#2B7FFF]">
                      Share QR Code
                    </h3>
                  ) : (
                    <>
                      <h3 className="text-lg font-semibold text-[#2B7FFF] mr-4">
                        Unit QR Code
                      </h3>
                      <Switch
                        id="qr-sharing"
                        checked={isQRSharingEnabled}
                        onCheckedChange={setIsQRSharingEnabled}
                      />
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {showShareView
                    ? `Share the QR code for ${unitName} by copying the link or sending via email.`
                    : "Enable QR code sharing for seamless unit information access and resident registration."
                  }
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="flex items-center justify-center w-8 h-8 ml-4 text-gray-500 transition-all duration-200 rounded-md hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-white sidebar-scroll">
          {showShareView ? (
            // Share View Content
            <div className="flex flex-col justify-center h-full space-y-6">
              {/* QR Preview */}
              <div className="flex justify-center">
                <div className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg w-72 h-72">
                  <ImageWithFallback
                    src={qrCodeEnabledImage}
                    alt="QR Code Preview"
                    className="object-contain w-full h-full"
                  />
                </div>
              </div>

              <div className="text-center">
                <p className="text-xs text-gray-500">
                  This QR code provides static access to {unitName} unit information.
                </p>
              </div>

              {/* Copy Link Section */}
              <div className="space-y-3">
                <div className="relative">
                  <FloatingInput
                    id="qr-code-link"
                    type="text"
                    label="QR Code Link"
                    value={qrLink}
                    readOnly
                    className="text-selection-enabled pr-12 font-mono bg-gray-50 border-gray-300 focus:bg-gray-50 hover:bg-gray-50 focus:border-[#2B7FFF]"
                    data-no-clear="true"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="absolute flex items-center justify-center w-8 h-8 text-gray-500 transition-all duration-200 -translate-y-1/2 rounded-md right-3 top-1/2 hover:text-gray-700 hover:bg-gray-100"
                  >
                    {linkCopied ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Email Sharing Section */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  {/* Email Input Container - Fixed Height */}
                  <div className="flex-1" style={{ height: '69px' }}>
                    <FloatingInput
                      id="email-address"
                      type="email"
                      label="Send to Email"
                      value={emailAddress}
                      onChange={handleEmailChange}
                      className={`text-selection-enabled ${isEmailInvalid
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : ''
                        }`}
                    />
                    {isEmailInvalid && (
                      <p className="mt-1 text-sm text-red-500">
                        Please enter a valid email address
                      </p>
                    )}
                  </div>

                  {/* Button Container - Fixed Position */}
                  <div className="flex items-start">
                    <Button
                      onClick={handleEmailShare}
                      disabled={isEmailSending || !emailAddress.trim() || isEmailInvalid}
                      className="bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90 disabled:opacity-50 px-4 py-2 h-11 flex items-center shrink-0"
                    >
                      {isEmailSending ? 'Sending...' : 'Share'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // QR Code View Content
            <>
              {isQRSharingEnabled ? (
                <div className="flex flex-col items-center justify-center h-full space-y-6">
                  <div className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg w-72 h-72">
                    <ImageWithFallback
                      src={qrCodeEnabledImage}
                      alt="Unit QR Code - Enabled"
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div className="max-w-sm text-center">
                    <h4 className="mb-2 text-lg font-semibold text-gray-800">
                      Scan Code for Unit Access
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600">
                      Scan or share the QR code to help residents and visitors easily access {unitName} unit information.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full space-y-6">
                  <div className="relative flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg w-72 h-72">
                    <ImageWithFallback
                      src={qrCodeEnabledImage}
                      alt="QR Code Disabled"
                      className="object-contain w-full h-full opacity-30"
                    />
                    {/* Disabled Watermark */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="px-4 py-2 text-white transform rounded-lg shadow-lg bg-red-600/90 -rotate-12">
                        <span className="text-lg font-bold">DISABLED</span>
                      </div>
                    </div>
                  </div>

                  <div className="max-w-sm text-center">
                    <h4 className="mb-2 text-lg font-semibold text-gray-800">
                      QR Code Unavailable
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600">
                      QR code sharing is currently disabled for {unitName}.
                      Enable sharing to generate a QR code for unit information access.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer with Action Buttons */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl">
          {showShareView ? (
            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={handleBackToQR}
                className="flex items-center gap-2 transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </div>
          ) : (
            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={handleShare}
                disabled={!isQRSharingEnabled}
                className="flex items-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Share className="w-4 h-4" />
                Share
              </Button>
              <Button
                onClick={handleDownload}
                disabled={!isQRSharingEnabled || downloadState !== 'idle'}
                className="px-6 py-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90 transition-all duration-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4 mr-2" />
                {downloadState === 'idle' && 'Download'}
                {downloadState === 'downloading' && 'Downloading...'}
                {downloadState === 'downloaded' && `Downloaded (${countdown})`}
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// Intercom Management Popup
export const IntercomManagementPopup = ({
  isOpen,
  onClose,
  intercomData,
  onSave,
  mode = 'add'
}: {
  isOpen: boolean;
  onClose: () => void;
  intercomData?: IntercomData;
  onSave: (data: IntercomData) => void;
  mode?: 'add' | 'edit';
}) => {
  const [formData, setFormData] = React.useState({
    number: intercomData?.number || '',
    personId: intercomData?.personId || '',
    personName: intercomData?.personName || '',
    personType: intercomData?.personType || 'Owner',
    status: intercomData?.status || 'Active',
    isVisible: intercomData?.isVisible ?? true,
    notes: intercomData?.notes || ''
  });

  // Safe access to UnitShowPage with fallbacks
  const safeOwners = UnitShowPage?.owners || [];
  const safeTenants = UnitShowPage?.occupants?.filter(occupant => occupant.type === 'Tenant') || [];
  const safeOccupants = UnitShowPage?.occupants || [];

  // Get all available people from the unit with unique IDs
  const availablePeople = [
    ...safeOwners.map((owner: Owner) => ({
      id: `owner-${owner.id}`,
      name: owner.name,
      type: 'Owner'
    })),
    ...safeTenants.map((tenant: Occupant) => ({
      id: `tenant-${tenant.id}`,
      name: tenant.name,
      type: 'Tenant'
    })),
    ...safeOccupants.filter(occupant => !['Owner', 'Tenant'].includes(occupant.type)).map((occupant: Occupant, index: number) => ({
      id: `occupant-${index + 1}`,
      name: occupant.name,
      type: occupant.type
    }))
  ];

  const handlePersonChange = (personId: string) => {
    const selectedPerson = availablePeople.find(person => person.id === personId);
    if (selectedPerson) {
      setFormData({
        ...formData,
        personId: selectedPerson.id,
        personName: selectedPerson.name,
        personType: selectedPerson.type as 'Owner' | 'Occupant'
      });
    }
  };

  const handleSave = () => {
    if (!formData.number.trim()) {
      alert('Please enter an intercom number.');
      return;
    }

    if (!formData.personId) {
      alert('Please select a person for this intercom number.');
      return;
    }

    onSave({
      unitNumber: intercomData?.unitNumber || '',
      building: intercomData?.building || '',
      ...formData,
      lastUpdated: new Date().toLocaleDateString('en-GB')
    });
    onClose();
  };

  const icon = <Mic className="w-4 h-4 text-white" />;

  const actions = (
    <div className="flex justify-end space-x-3">
      <Button variant="outline" onClick={onClose}>
        Cancel
      </Button>
      <Button onClick={handleSave}>
        <Save className="w-4 h-4 mr-2" />
        Save
      </Button>
    </div>
  );

  return (
    <StandardPopup
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'add' ? 'Add Intercom Number' : 'Edit Intercom Number'}
      description={mode === 'add' ? 'Add a new intercom number for someone in this unit' : 'Edit intercom number details'}
      icon={icon}
      width="md"
      actions={actions}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Person *</Label>
          <Select value={formData.personId} onValueChange={handlePersonChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select a person">
                {formData.personName && (
                  <div className="flex items-center gap-2">
                    <span>{formData.personName}</span>
                    <Badge variant="outline" className="text-xs">
                      {formData.personType}
                    </Badge>
                  </div>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {availablePeople.map((person) => (
                <SelectItem key={person.id} value={person.id}>
                  <div className="flex items-center gap-2">
                    <span>{person.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {person.type}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <FloatingInput
          label="Intercom Number *"
          value={formData.number}
          onChange={(e) => setFormData({ ...formData, number: e.target.value })}
          placeholder="Enter intercom number (e.g., 1508, 15081)"
        />

        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as 'Active' | 'Inactive' })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="visible"
            checked={formData.isVisible}
            onCheckedChange={(checked) => setFormData({ ...formData, isVisible: checked })}
          />
          <Label htmlFor="visible">Visible in directory</Label>
        </div>

        <FloatingTextarea
          label="Notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Add any additional notes about this intercom number..."
          rows={3}
        />
      </div>
    </StandardPopup>
  );
};

// Unit History Drawer Component
interface UnitHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  unitId: string;
}

export const UnitHistoryDrawer = ({ isOpen, onClose, unitId }: UnitHistoryDrawerProps) => {
  // Mock history data with safe fallback
  const mockHistoryData = [
    {
      id: '1',
      timestamp: '2024-08-13 14:30:00',
      action: 'Status Changed',
      field: 'Occupancy Status',
      oldValue: 'Tenant',
      newValue: 'Owner',
      changedBy: 'Sarah Johnson',
      reason: 'Tenant purchased the unit',
      ipAddress: '192.168.1.45'
    },
    {
      id: '2',
      timestamp: '2024-08-10 09:15:00',
      action: 'Information Updated',
      field: 'Contact Email',
      oldValue: 'old.email@example.com',
      newValue: 'new.email@example.com',
      changedBy: 'System Admin',
      reason: 'Owner requested email change',
      ipAddress: '192.168.1.22'
    },
    {
      id: '3',
      timestamp: '2024-08-05 16:20:00',
      action: 'Tags Modified',
      field: 'Unit Tags',
      oldValue: 'Premium',
      newValue: 'Premium, AirBnB',
      changedBy: 'Ahmad Rahman',
      reason: 'Unit approved for short-term rental',
      ipAddress: '192.168.1.33'
    },
    {
      id: '4',
      timestamp: '2024-07-28 11:45:00',
      action: 'Access Updated',
      field: 'Access Level',
      oldValue: 'Standard',
      newValue: 'Premium',
      changedBy: 'Emma Davis',
      reason: 'Resident upgraded to premium package',
      ipAddress: '192.168.1.67'
    }
  ];

  const [historyData] = React.useState(mockHistoryData || []); // Safe fallback

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Status Changed':
        return <Check className="w-4 h-4" />;
      case 'Information Updated':
        return <Edit className="w-4 h-4" />;
      case 'Tags Modified':
        return <Edit className="w-4 h-4" />;
      case 'Access Updated':
        return <Edit className="w-4 h-4" />;
      default:
        return <History className="w-4 h-4" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Status Changed':
        return 'text-green-600 bg-green-100';
      case 'Information Updated':
        return 'text-blue-600 bg-blue-100';
      case 'Tags Modified':
        return 'text-purple-600 bg-purple-100';
      case 'Access Updated':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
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

      {/* History Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col w-2/3 max-w-4xl rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${isOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0"
          }`}
        style={{
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3 mt-1">
                <History className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  Unit History
                </h3>
                <p className="text-sm text-muted-foreground">
                  Change history and audit trail for Unit {unitId}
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

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-white sidebar-scroll">
          <div className="space-y-6">
            {/* Export Options */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
              <div>
                <h4 className="font-medium text-gray-900">Export History</h4>
                <p className="text-sm text-gray-600">Download audit trail for record keeping</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Excel
                </Button>
              </div>
            </div>

            {/* History Timeline */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Change History</h4>

              {historyData.length > 0 ? (
                <div className="space-y-6">
                  {historyData.map((entry, index) => (
                    <div key={entry.id} className="relative">
                      {index < historyData.length - 1 && (
                        <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200"></div>
                      )}
                      <div className="flex items-start space-x-4">
                        <div className={`rounded-full p-2 ${getActionColor(entry.action)} flex-shrink-0 mt-1`}>
                          {getActionIcon(entry.action)}
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-gray-900">{entry.action}</h4>
                            <span className="text-sm text-gray-500">{entry.timestamp}</span>
                          </div>

                          <div className="p-4 space-y-3 rounded-lg bg-gray-50">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                              <div>
                                <span className="text-sm font-medium text-gray-600">Field Changed:</span>
                                <p className="text-sm text-gray-900">{entry.field}</p>
                              </div>
                              <div>
                                <span className="text-sm font-medium text-gray-600">Changed By:</span>
                                <p className="text-sm text-gray-900">{entry.changedBy}</p>
                              </div>
                            </div>

                            {entry.oldValue && (
                              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                  <span className="text-sm font-medium text-red-600">Old Value:</span>
                                  <p className="p-2 text-sm text-gray-900 border-l-2 border-red-200 rounded bg-red-50">
                                    {entry.oldValue}
                                  </p>
                                </div>
                                <div>
                                  <span className="text-sm font-medium text-green-600">New Value:</span>
                                  <p className="p-2 text-sm text-gray-900 border-l-2 border-green-200 rounded bg-green-50">
                                    {entry.newValue}
                                  </p>
                                </div>
                              </div>
                            )}

                            {entry.reason && (
                              <div>
                                <span className="text-sm font-medium text-gray-600">Reason:</span>
                                <p className="text-sm text-gray-700">{entry.reason}</p>
                              </div>
                            )}

                            <div className="flex items-center justify-between pt-2 text-xs text-gray-500 border-t">
                              <span>IP Address: {entry.ipAddress}</span>
                              <span>Entry ID: {entry.id}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <History className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600">No history records found for this unit.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl">
          <div className="flex justify-end">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

// Add Note Popup Component
interface AddNotePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: NoteData) => void;
  noteData?: NoteData | null;
  mode?: "add" | "edit";
}

export const AddNotePopup = ({ isOpen, onClose, onSave, noteData, mode = "add" }: AddNotePopupProps) => {
  const [formData, setFormData] = React.useState({
    title: '',
    content: '',
    category: 'general',
    priority: 'medium',
    isPrivate: false
  });

  // Update form data when noteData changes or when opening in edit mode
  React.useEffect(() => {
    if (noteData && mode === 'edit') {
      setFormData({
        title: noteData.title || '',
        content: noteData.content || '',
        category: noteData.category || 'general',
        priority: noteData.priority || 'medium',
        isPrivate: noteData.isPrivate || false
      });
    }
  }, [noteData, mode]);

  const handleSave = () => {
    if (!formData.title.trim()) {
      alert('Please enter a note title.');
      return;
    }

    if (!formData.content.trim()) {
      alert('Please enter note content.');
      return;
    }

    const note = mode === 'edit'
      ? {
        ...noteData,
        ...formData,
        lastModified: new Date().toLocaleDateString('en-GB')
      }
      : {
        id: Date.now().toString(),
        ...formData,
        createdBy: 'Current User',
        createdDate: new Date().toLocaleDateString('en-GB'),
        lastModified: new Date().toLocaleDateString('en-GB')
      };

    onSave({
      ...note,
      priority: formData.priority as 'low' | 'medium' | 'high'
    });

    // Reset form
    setFormData({
      title: '',
      content: '',
      category: 'general',
      priority: 'medium',
      isPrivate: false
    });

    onClose();
  };

  const icon = <StickyNote className="w-4 h-4 text-white" />;

  const actions = (
    <div className="flex justify-end space-x-3">
      <Button variant="outline" onClick={onClose}>
        Cancel
      </Button>
      <Button onClick={handleSave}>
        <Save className="w-4 h-4 mr-2" />
        {mode === 'edit' ? 'Update Note' : 'Add Note'}
      </Button>
    </div>
  );

  return (
    <StandardPopup
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit Note' : 'Add Note'}
      description={mode === 'edit' ? 'Update the existing note' : 'Add a new note for this unit'}
      icon={icon}
      width="md"
      actions={actions}
    >
      <div className="space-y-4">
        <FloatingInput
          label="Note Title *"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Enter note title"
          className="text-selection-enabled"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="personal">Personal</SelectItem>
                <SelectItem value="administrative">Administrative</SelectItem>
                <SelectItem value="financial">Financial</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Priority</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <FloatingTextarea
          label="Note Content *"
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          placeholder="Enter note content..."
          rows={4}
          className="text-selection-enabled"
        />

        <div className="flex items-center space-x-2">
          <Switch
            id="private"
            checked={formData.isPrivate}
            onCheckedChange={(checked) => setFormData({ ...formData, isPrivate: checked })}
          />
          <Label htmlFor="private">Private Note</Label>
        </div>
      </div>
    </StandardPopup>
  );
};

// Change Unit Owner Drawer Component
interface ChangeUnitOwnerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentOwner?: OwnerData;
  onSave?: (ownerData: OwnerData) => void;
  unitName?: string;
}

export const ChangeUnitOwnerDrawer = ({
  isOpen,
  onClose,
  unitName = "",
  currentOwner,
  onSave = () => { }
}: ChangeUnitOwnerDrawerProps) => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    emergencyContact: '',
    moveInDate: '',
    reason: '',
    notes: ''
  });

  const [transferDate, setTransferDate] = React.useState<Date>();

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert('Please enter the new owner name.');
      return;
    }

    if (!formData.email.trim()) {
      alert('Please enter the new owner email.');
      return;
    }

    if (!transferDate) {
      alert('Please select a transfer date.');
      return;
    }

    const ownerData = {
      ...formData,
      transferDate: transferDate.toLocaleDateString('en-GB'),
      previousOwner: currentOwner?.name || 'Unknown',
      changedBy: 'Current User',
      changeDate: new Date().toLocaleDateString('en-GB')
    };

    onSave(ownerData);

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      emergencyContact: '',
      moveInDate: '',
      reason: '',
      notes: ''
    });
    setTransferDate(undefined);

    onClose();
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

      {/* Change Owner Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col w-1/2 max-w-2xl rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${isOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0"
          }`}
        style={{
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3 mt-1">
                <UserCog className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  {unitName ? `Change Unit Owner - ${unitName}` : 'Change Unit Owner'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Transfer ownership of this unit to a new owner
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

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-white sidebar-scroll">
          <div className="space-y-6">
            {/* Current Owner Info */}
            {currentOwner && (
              <div className="p-4 rounded-lg bg-gray-50">
                <h4 className="mb-2 font-medium text-gray-900">Current Owner</h4>
                <div className="text-sm text-gray-600">
                  <p><strong>Name:</strong> {currentOwner.name}</p>
                  <p><strong>Email:</strong> {currentOwner.email}</p>
                  <p><strong>Phone:</strong> {currentOwner.phone}</p>
                </div>
              </div>
            )}

            {/* New Owner Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">New Owner Information</h4>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FloatingInput
                  label="Full Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter new owner's full name"
                  className="text-selection-enabled"
                />

                <FloatingInput
                  label="Email Address *"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email address"
                  className="text-selection-enabled"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FloatingInput
                  label="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                  className="text-selection-enabled"
                />

                <FloatingInput
                  label="Emergency Contact"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  placeholder="Enter emergency contact number"
                  className="text-selection-enabled"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Transfer Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="justify-start w-full font-normal text-left"
                      >
                        <CalendarIcon className="w-4 h-4 mr-2" />
                        {transferDate ? transferDate.toLocaleDateString('en-GB') : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={transferDate}
                        onSelect={setTransferDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <FloatingInput
                  label="Move-in Date"
                  type="date"
                  value={formData.moveInDate}
                  onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
                  className="text-selection-enabled"
                />
              </div>

              <FloatingInput
                label="Reason for Transfer"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Enter reason for ownership transfer"
                className="text-selection-enabled"
              />

              <FloatingTextarea
                label="Additional Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Enter any additional notes or comments..."
                rows={3}
                className="text-selection-enabled"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl">
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90">
              <Save className="w-4 h-4 mr-2" />
              Transfer Ownership
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};