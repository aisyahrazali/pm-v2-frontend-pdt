import React, { useState, useRef } from "react";
import { Button } from "../../../../components/ui/button";
import { Switch } from "../../../../components/ui/switch";
import { QrCode, Download, Share, X, Copy, Mail, Check, ArrowLeft, User } from "lucide-react";
import { ImageWithFallback } from "../../../../components/ui/ImageWithFallback";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { toast } from "sonner";
import QRDummyImage from "../assets/QR dummy.png";

interface UserQRDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  userData?: {
    name?: string;
    employeeName?: string;
    residentName?: string;
    tenantName?: string;
    occupantName?: string;
    employeeId?: string;
    residentId?: string;
    tenantId?: string;
    occupantId?: string;
    email?: string;
    phone?: string;
    siteId?: string;
  };
}

export function UserQRDrawer({
  isOpen,
  onClose,
  userData = {}
}: UserQRDrawerProps) {
  const [isQRSharingEnabled, setIsQRSharingEnabled] = useState(true);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'downloaded'>('idle');
  const [countdown, setCountdown] = useState(3);
  const [showShareView, setShowShareView] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [emailAddress, setEmailAddress] = useState("");
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [isEmailInvalid, setIsEmailInvalid] = useState(false);
  const downloadStateRef = useRef<'idle' | 'downloading' | 'downloaded'>('idle');
  const cleanupFunctionsRef = useRef<(() => void)[]>([]);

  // Get user details
  const userName = userData.name || userData.employeeName || userData.residentName || userData.tenantName || userData.occupantName || 'User';
  const userId = userData.employeeId || userData.residentId || userData.tenantId || userData.occupantId || 'USER001';

  // Static QR link for user QR code
  const qrLink = `https://cloudcity.com/qr/user/${userId}`;

  // Get QR code image source
  const getQRImageSrc = (enabled: boolean = true) => {
    return QRDummyImage;
  };

  // Get QR image styles based on enabled state
  const getQRImageStyles = (enabled: boolean = true) => {
    return enabled
      ? "w-full h-full object-contain"
      : "w-full h-full object-contain opacity-30";
  };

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
      toast.success("User QR link copied to clipboard");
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
        toast.error("User QR Code sharing is disabled");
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
            link.download = `${userName.replace(/\s+/g, '_')}_QR_Code.png`;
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
              toast.success("User QR Code downloaded successfully!");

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
          toast.success("User QR Code downloaded successfully!");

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
        alert(`QR Code for ${userName} would be opened in a new tab here.`);

        // Fallback timeout for error case
        setTimeout(() => {
          if (downloadStateRef.current === 'downloading') {
            cleanup();
            startCountdownAfterReturn();
          }
        }, 12000);
      };

      img.src = QRDummyImage;
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Failed to download User QR Code. Please try again.");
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

      {/* User QR Code Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col w-1/3 rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${
          isOpen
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
              <div className="text-left flex-1">
                <div className="flex items-center mb-1">
                  {showShareView ? (
                    <h3 className="text-lg font-semibold text-[#2B7FFF]">
                      Share QR Code
                    </h3>
                  ) : (
                    <>
                      <h3 className="text-lg font-semibold text-[#2B7FFF] mr-4">
                        User QR Code
                      </h3>
                      <Switch
                        id="user-qr-sharing"
                        checked={isQRSharingEnabled}
                        onCheckedChange={setIsQRSharingEnabled}
                      />
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {showShareView
                    ? `Share the QR code for ${userName} by copying the link or sending via email.`
                    : "Enable QR code sharing for seamless user identification and access management."
                  }
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200 ml-4"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sidebar-scroll bg-white">
          {showShareView ? (
            // Share View Content
            <div className="h-full flex flex-col justify-center space-y-6">
              {/* QR Preview */}
              <div className="flex justify-center">
                <div className="w-72 h-72 bg-white flex items-center justify-center border border-gray-200 rounded-lg p-4">
                  <ImageWithFallback
                    src={getQRImageSrc(true)}
                    alt="User QR Code Preview"
                    className={getQRImageStyles(true)}
                  />
                </div>
              </div>

              <div className="text-center">
                <p className="text-xs text-gray-500">
                  This QR code provides access to {userName}'s profile and contact information.
                </p>
              </div>

              {/* Copy Link Section */}
              <div className="space-y-3">
                <div className="relative">
                  <FloatingInput
                    id="user-qr-code-link"
                    type="text"
                    label="User QR Code Link"
                    value={qrLink}
                    readOnly
                    className="text-selection-enabled pr-12 font-mono bg-gray-50 border-gray-300 focus:bg-gray-50 hover:bg-gray-50 focus:border-[#2B7FFF]"
                    data-no-clear="true"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
                  >
                    {linkCopied ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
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
                      className={`text-selection-enabled ${
                        isEmailInvalid
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : ''
                      }`}
                    />
                    {isEmailInvalid && (
                      <p className="text-red-500 text-sm mt-1">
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
                <div className="h-full flex flex-col items-center justify-center space-y-6">
                  <div className="w-72 h-72 bg-white flex items-center justify-center border border-gray-200 rounded-lg p-4">
                    <ImageWithFallback
                      src={getQRImageSrc(true)}
                      alt="User QR Code - Enabled"
                      className={getQRImageStyles(true)}
                    />
                  </div>
                  <div className="text-center max-w-sm">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">
                      Scan Code for User Access
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Scan or share the QR code to provide quick access to {userName}'s profile information and contact details.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center space-y-6">
                  <div className="w-72 h-72 bg-white flex items-center justify-center border border-gray-200 rounded-lg p-4 relative">
                    <ImageWithFallback
                      src={getQRImageSrc(false)}
                      alt="User QR Code Disabled"
                      className={getQRImageStyles(false)}
                    />
                    {/* Disabled overlay label */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-red-500/90 text-white px-6 py-2 rounded-lg font-bold text-lg transform -rotate-12 shadow-lg">
                        DISABLED
                      </div>
                    </div>
                  </div>

                  <div className="text-center max-w-sm">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">
                      QR Code Unavailable
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      QR code sharing is currently disabled for {userName}.
                      Enable sharing to generate a QR code for user access and identification.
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </div>
          ) : (
            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={handleShare}
                disabled={!isQRSharingEnabled}
                className="flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <Share className="h-4 w-4" />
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
}