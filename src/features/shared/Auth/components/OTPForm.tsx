import { ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '../../../../components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../../../components/ui/dialog';
import { Input } from '../../../../components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../../../../components/ui/input-otp';
import { getClearIconStyling, getInputStyling, getLabelStyling } from '../../../../components/ui/input-utils';
import { Label } from '../../../../components/ui/label';
import { ResetPasswordForm } from './ResetPasswordForm';

interface OTPFormProps {
  identifier: string;
  isPhone: boolean;
  onBack: () => void;
  onCancel: () => void;
  isActivationFlow?: boolean;
  onActivationComplete?: () => void;
}

export function OTPForm({
  identifier: initialIdentifier,
  isPhone: initialIsPhone,
  onBack,
  onCancel,
  isActivationFlow = false,
  onActivationComplete
}: OTPFormProps) {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);

  // Current contact method state
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [isPhone, setIsPhone] = useState(initialIsPhone);

  // Modal state
  const [showContactModal, setShowContactModal] = useState(false);
  const [modalMode, setModalMode] = useState<'phone' | 'email'>('phone');
  const [newContact, setNewContact] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactFocused, setContactFocused] = useState(false);
  const [isContactLoading, setIsContactLoading] = useState(false);

  // Country code dropdown states
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState({
    code: '+60',
    country: 'Malaysia',
    flag: '🇲🇾'
  });

  // Country codes data
  const countryCodes = [
    { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
    { code: '+65', country: 'Singapore', flag: '🇸🇬' },
    { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
    { code: '+66', country: 'Thailand', flag: '🇹🇭' },
    { code: '+84', country: 'Vietnam', flag: '🇻🇳' },
    { code: '+63', country: 'Philippines', flag: '🇵🇭' },
    { code: '+1', country: 'United States', flag: '🇺🇸' },
    { code: '+44', country: 'United Kingdom', flag: '🇬🇧' },
    { code: '+86', country: 'China', flag: '🇨🇳' },
    { code: '+91', country: 'India', flag: '🇮🇳' },
    { code: '+81', country: 'Japan', flag: '🇯🇵' },
    { code: '+82', country: 'South Korea', flag: '🇰🇷' },
    { code: '+61', country: 'Australia', flag: '🇦🇺' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
    { code: '+49', country: 'Germany', flag: '🇩🇪' },
    { code: '+39', country: 'Italy', flag: '🇮🇹' },
    { code: '+34', country: 'Spain', flag: '🇪🇸' },
    { code: '+31', country: 'Netherlands', flag: '🇳🇱' },
    { code: '+41', country: 'Switzerland', flag: '🇨🇭' },
    { code: '+46', country: 'Sweden', flag: '🇸🇪' },
  ];

  // Countdown timer for resend
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  // Real-time email validation effect
  useEffect(() => {
    if (modalMode === 'email' && newContact.trim()) {
      const error = validateEmail(newContact);
      if (error !== contactError) {
        setContactError(error);
      }
    }
  }, [newContact, modalMode]);

  const formatIdentifier = (identifier: string, isPhone: boolean) => {
    if (isPhone) {
      // Keep country code visible + mask the rest except last 4 digits
      const last4 = identifier.slice(-4);
      // Extract country code (assuming it starts with + and is followed by 1-3 digits)
      const countryCodeMatch = identifier.match(/^(\+\d{1,3})/);
      const countryCode = countryCodeMatch ? countryCodeMatch[1] : '+60';
      return `${countryCode} **${last4}`;
    } else {
      const [username, domain] = identifier.split('@');
      return `${username.charAt(0)}${'*'.repeat(username.length - 1)}@${domain}`;
    }
  };

  // Enhanced email validation with proper regex
  const validateEmail = (email: string): string => {
    if (!email.trim()) {
      return ''; // Don't show error for empty field
    }

    // Comprehensive email regex
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (!emailRegex.test(email.trim())) {
      return 'Please enter a valid email address';
    }

    return '';
  };

  const validatePhone = (phone: string): string => {
    if (!phone.trim()) {
      return 'Phone number is required';
    }
    if (phone.length < 10) {
      return 'Please enter a valid phone number';
    }
    return '';
  };

  // Country code dropdown functions
  const getDropdownStyling = () => {
    const baseClasses = "flex items-center justify-between px-3 border rounded-l-lg text-gray-600 transition-colors cursor-pointer h-12";
    const focusClasses = newContact.trim().length > 0 || contactFocused
      ? 'bg-white border-blue-500'
      : 'bg-input-background border-gray-300';
    const errorClasses = contactError ? 'border-red-500' : '';

    return `${baseClasses} ${focusClasses} ${errorClasses}`;
  };

  const handleCountrySelect = (countryCode: typeof selectedCountryCode) => {
    setSelectedCountryCode(countryCode);
    setShowDropdown(false);
  };

  const handleContactMethodToggle = (mode: 'phone' | 'email') => {
    setModalMode(mode);
    setNewContact('');
    setContactError('');
    setShowContactModal(true);
  };

  const handlePhoneChange = (value: string) => {
    // Only allow numeric characters and limit to 15 digits
    const numericValue = value.replace(/[^0-9]/g, '').slice(0, 15);
    setNewContact(numericValue);
    if (contactError) {
      setContactError('');
    }
  };

  // Real-time email validation
  const handleEmailChange = (value: string) => {
    setNewContact(value);

    // Immediate validation for real-time feedback
    if (value.trim()) {
      const error = validateEmail(value);
      setContactError(error);
    } else {
      setContactError('');
    }
  };

  const handleEmailFocus = () => {
    setContactFocused(true);

    // Validate on focus if field has content
    if (newContact.trim()) {
      const error = validateEmail(newContact);
      setContactError(error);
    }
  };

  const handleEmailBlur = () => {
    setContactFocused(false);

    // Final validation on blur
    if (newContact.trim()) {
      const error = validateEmail(newContact);
      setContactError(error);
    }
  };

  const isContactValid = modalMode === 'phone'
    ? newContact.trim() && newContact.length >= 10
    : newContact.trim() && !validateEmail(newContact);

  const handleContactSubmit = async () => {
    // Reset error
    setContactError('');

    let hasErrors = false;

    // Final validation before submit
    if (modalMode === 'phone') {
      if (!newContact.trim()) {
        setContactError('Phone number is required');
        hasErrors = true;
      } else {
        const phoneErr = validatePhone(newContact);
        if (phoneErr) {
          setContactError(phoneErr);
          hasErrors = true;
        }
      }
    } else {
      if (!newContact.trim()) {
        setContactError('Email is required');
        hasErrors = true;
      } else {
        const emailErr = validateEmail(newContact);
        if (emailErr) {
          setContactError(emailErr);
          hasErrors = true;
        }
      }
    }

    if (hasErrors) {
      return;
    }

    setIsContactLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Update the contact method
      setIdentifier(newContact);
      setIsPhone(modalMode === 'phone');

      // Reset OTP and timer
      setOtp('');
      setResendTimer(60);
      setCanResend(false);

      // Close modal
      setShowContactModal(false);

      toast.success(`Code sent to your ${modalMode}!`);
    } catch (error) {
      console.error("Error sending code:", error);
      toast.error('Failed to send code. Please try again.');
    } finally {
      setIsContactLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!canResend) return;

    setCanResend(false);
    setResendTimer(60);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Code resent successfully!');
    } catch (error) {
      console.error("Error resending code:", error);
      toast.error('Failed to resend code. Please try again.');
    }
  };

  const handleOTPChange = (value: string) => {
    // Only allow numeric characters
    const numericValue = value.replace(/[^0-9]/g, '');
    setOtp(numericValue);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error('Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('OTP verified successfully!');

      if (isActivationFlow) {
        // For activation flow, complete the process
        toast.success('Account activated successfully!');
        if (onActivationComplete) {
          onActivationComplete();
        }
      } else {
        // For password reset flow, continue to reset password
        setShowResetPassword(true);
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      toast.error('Invalid OTP. Please try again.');
      setOtp('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToOTP = () => {
    setShowResetPassword(false);
  };

  const handleClearContact = () => {
    setNewContact('');
    setContactError('');
  };

  // Show Reset Password form if OTP is verified and it's not activation flow
  if (showResetPassword && !isActivationFlow) {
    return (
      <ResetPasswordForm
        onBack={handleBackToOTP}
        onCancel={onCancel}
      />
    );
  }

  const pageTitle = isActivationFlow ? 'Enter Activation Code' : 'Enter OTP';
  const codeDescription = isActivationFlow
    ? 'A 6 digits activation code has been sent to'
    : 'A 6 digits code has been sent to';

  return (
    <>
      <div className="w-full max-w-md mx-auto p-8">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <button
              onClick={onBack}
              className="mr-4 text-gray-600 hover:text-gray-800"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-2xl text-gray-800 underline decoration-gray-300 font-bold">{pageTitle}</h2>
          </div>
          <p className="text-gray-600">
            {codeDescription}
            <br />
            <span className="font-bold">{formatIdentifier(identifier, isPhone)}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between">
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={handleOTPChange}
                pattern="[0-9]*"
                className="gap-3"
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} className="w-16 h-16 text-center rounded-lg" />
                  <InputOTPSlot index={1} className="w-16 h-16 text-center rounded-lg" />
                  <InputOTPSlot index={2} className="w-16 h-16 text-center rounded-lg" />
                  <InputOTPSlot index={3} className="w-16 h-16 text-center rounded-lg" />
                  <InputOTPSlot index={4} className="w-16 h-16 text-center rounded-lg" />
                  <InputOTPSlot index={5} className="w-16 h-16 text-center rounded-lg" />
                </InputOTPGroup>
              </InputOTP>
            </div>

            <div className="text-center space-y-2">
              <button
                type="button"
                onClick={handleResendCode}
                disabled={!canResend}
                className={`${canResend
                  ? 'text-blue-500 hover:text-blue-600'
                  : 'text-gray-400 cursor-not-allowed'
                  }`}
              >
                Resend Code {!canResend && `${resendTimer}s`}
              </button>

              <div>
                <button
                  type="button"
                  className="text-blue-500 hover:text-blue-600"
                  onClick={() => handleContactMethodToggle(isPhone ? 'email' : 'phone')}
                >
                  Use {isPhone ? 'email' : 'phone number'} instead
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-[10px]">
            <Button
              type="submit"
              className={`w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-colors ${isLoading || otp.length !== 6
                ? 'bg-blue-500/50 text-white cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              disabled={isLoading || otp.length !== 6}
            >
              {isLoading ? 'Verifying...' : isActivationFlow ? 'Activate Account' : 'Verify OTP'}
              {!isLoading && otp.length === 6 && <ChevronRight className="w-4 h-4" />}
            </Button>

            <Button
              type="button"
              className="w-full h-12 bg-slate-100 hover:bg-slate-200 text-black hover:text-black rounded-lg border-0"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>

      {/* Contact Method Change Modal */}
      <Dialog open={showContactModal} onOpenChange={setShowContactModal}>
        <DialogContent className="sm:max-w-md mx-auto p-8 rounded-2xl">
          <DialogHeader className="text-center space-y-4">
            <DialogTitle className="text-xl text-gray-700">
              Please enter your {modalMode === 'phone' ? 'phone number' : 'email address'}.
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-sm">
              We'll send a new verification code to your {modalMode === 'phone' ? 'phone number' : 'email address'}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="space-y-1">
              <Label htmlFor="new-contact" className="sr-only">
                {modalMode === 'phone' ? 'Phone Number' : 'Email Address'}
              </Label>
              {modalMode === 'phone' ? (
                <div className="flex relative items-stretch">
                  <div className="relative">
                    <div
                      className={getDropdownStyling()}
                      onClick={() => setShowDropdown(!showDropdown)}
                    >
                      <span className="flex items-center gap-1">
                        <span className="text-base">{selectedCountryCode.flag}</span>
                        <span className="text-sm font-medium">{selectedCountryCode.code}</span>
                      </span>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>

                    {/* Dropdown Menu */}
                    {showDropdown && (
                      <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
                        {countryCodes.map((countryCode) => (
                          <div
                            key={countryCode.code}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                            onClick={() => handleCountrySelect(countryCode)}
                          >
                            <span className="text-base">{countryCode.flag}</span>
                            <span className="text-sm font-medium">{countryCode.code}</span>
                            <span className="text-sm text-gray-600 truncate">{countryCode.country}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 relative -ml-px">
                    <Input
                      id="new-contact"
                      type="tel"
                      value={newContact}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      onFocus={() => setContactFocused(true)}
                      onBlur={() => setContactFocused(false)}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={15}
                      className={`${getInputStyling(newContact.trim().length > 0, !!contactError, newContact.trim().length > 0)} rounded-l-none border-l-0`}
                    />
                    <label
                      htmlFor="new-contact"
                      className={getLabelStyling(newContact.trim().length > 0, contactFocused, !!contactError)}
                    >
                      Phone No.
                    </label>
                    {newContact.trim().length > 0 && (
                      <X
                        className={getClearIconStyling()}
                        onClick={handleClearContact}
                      />
                    )}
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <Input
                    id="new-contact"
                    type="email"
                    value={newContact}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    onFocus={handleEmailFocus}
                    onBlur={handleEmailBlur}
                    inputMode="email"
                    autoComplete="email"
                    className={`${getInputStyling(newContact.trim().length > 0, !!contactError, newContact.trim().length > 0)} w-full`}
                  />
                  <label className={getLabelStyling(newContact.trim().length > 0, contactFocused, !!contactError)}>
                    Email
                  </label>
                  {newContact.trim().length > 0 && (
                    <X
                      className={getClearIconStyling()}
                      onClick={handleClearContact}
                    />
                  )}
                </div>
              )}
              {contactError && (
                <p className="text-red-500 text-sm">{contactError}</p>
              )}
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleContactSubmit}
                className={`w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-colors ${isContactLoading || !isContactValid
                  ? 'bg-blue-500/50 text-white cursor-not-allowed'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
                  }`}
                disabled={isContactLoading || !isContactValid}
              >
                {isContactLoading ? 'Sending...' : 'Continue'}
                {!isContactLoading && isContactValid && <ChevronRight className="w-4 h-4" />}
              </Button>

              <Button
                type="button"
                onClick={() => setShowContactModal(false)}
                className="w-full h-12 bg-slate-100 hover:bg-slate-200 text-black hover:text-black rounded-lg border-0"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}