import { ArrowLeft, Check, Copy, Download, QrCode, Share, X } from "lucide-react";
import React, { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../../components/ui/button";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { ImageWithFallback } from "../../../../components/ui/ImageWithFallback";
import { Switch } from "../../../../components/ui/switch";
import qrCodeEnabledImage from "../Assets/photo-1586023492125-27b2c045efd7.jpeg";

interface SiteQRCodeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  siteName?: string;
  siteId?: string;
}

export function SiteQRCodeDrawer({
  isOpen,
  onClose,
  siteName = "Pavilion Residences",
  siteId = "S001",
}: SiteQRCodeDrawerProps) {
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

  // Static QR link since QR is static
  const qrLink = `https://cloudcity.com/qr/site/${siteId}`;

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
            link.download = `${siteName}_QR_Code.png`;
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
        alert(`QR Code for ${siteName} would be opened in a new tab here.`);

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
                        Site QR Code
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
                    ? `Share the QR code for ${siteName} by copying the link or sending via email.`
                    : "Enable QR code sharing for seamless site information access and visitor registration."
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
                  This QR code provides static access to {siteName} site information.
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
                      alt="Site QR Code - Enabled"
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div className="max-w-sm text-center">
                    <h4 className="mb-2 text-lg font-semibold text-gray-800">
                      Scan Code for Site Registration
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600">
                      Scan or share the QR code to help community members easily register and access {siteName} site information.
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
                      QR code sharing is currently disabled for {siteName}.
                      Enable sharing to generate a QR code for site information access.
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
}