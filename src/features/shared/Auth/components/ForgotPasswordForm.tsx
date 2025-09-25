import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { getClearIconStyling, getInputStyling, getLabelStyling } from '../../../../components/ui/input-utils';
import { Label } from '../../../../components/ui/label';
import { OTPForm } from './OTPForm';

interface ForgotPasswordFormProps {
  onCancel: () => void;
}

export function ForgotPasswordForm({ onCancel }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [usePhone, setUsePhone] = useState(false);
  const [showOTP, setShowOTP] = useState(false);

  // Validation error states
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  // Focus states
  const [emailFocused, setEmailFocused] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);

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

  // Real-time email validation
  const handleEmailChange = (value: string) => {
    setEmail(value);

    // Immediate validation for real-time feedback
    if (value.trim()) {
      const error = validateEmail(value);
      setEmailError(error);
    } else {
      setEmailError('');
    }
  };

  const handleEmailFocus = () => {
    setEmailFocused(true);

    // Validate on focus if field has content
    if (email.trim()) {
      const error = validateEmail(email);
      setEmailError(error);
    }
  };

  const handleEmailBlur = () => {
    setEmailFocused(false);

    // Final validation on blur
    if (email.trim()) {
      const error = validateEmail(email);
      setEmailError(error);
    }
  };

  const handlePhoneChange = (value: string) => {
    // Only allow numeric characters and limit to 15 digits
    const numericValue = value.replace(/[^0-9]/g, '').slice(0, 15);
    setPhoneNumber(numericValue);
    if (phoneError) {
      setPhoneError('');
    }
  };

  // Additional validation effect for edge cases
  useEffect(() => {
    if (email.trim()) {
      const error = validateEmail(email);
      if (error !== emailError) {
        setEmailError(error);
      }
    }
  }, [email]);

  const isFormValid = usePhone
    ? phoneNumber.trim() && phoneNumber.length >= 10
    : email.trim() && !validateEmail(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset errors
    setEmailError('');
    setPhoneError('');

    let hasErrors = false;

    // Final validation before submit
    if (usePhone) {
      if (!phoneNumber.trim()) {
        setPhoneError('Phone number is required');
        hasErrors = true;
      } else {
        const phoneErr = validatePhone(phoneNumber);
        if (phoneErr) {
          setPhoneError(phoneErr);
          hasErrors = true;
        }
      }
    } else {
      if (!email.trim()) {
        setEmailError('Email is required');
        hasErrors = true;
      } else {
        const emailErr = validateEmail(email);
        if (emailErr) {
          setEmailError(emailErr);
          hasErrors = true;
        }
      }
    }

    if (hasErrors) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Reset code sent successfully!');
      setShowOTP(true);
    } catch (error) {
      console.error("Error sending reset code:", error);
      toast.error('Failed to send reset code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToForgotPassword = () => {
    setShowOTP(false);
  };

  const handleClearEmail = () => {
    setEmail('');
    setEmailError('');
  };

  // Show OTP form if user has submitted forgot password form
  if (showOTP) {
    return (
      <OTPForm
        identifier={usePhone ? phoneNumber : email}
        isPhone={usePhone}
        onBack={handleBackToForgotPassword}
        onCancel={onCancel}
      />
    );
  }

  return (
    <div className="w-full max-w-md p-8 mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Link
            to="/login"
            className="mr-4 text-gray-600 hover:text-gray-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h2 className="text-2xl font-bold text-gray-800 underline decoration-gray-300">Forgot Password?</h2>
        </div>
        <p className="text-gray-600">
          No worries. Enter your <span className="font-bold">email</span> or <span className="font-bold">phone number</span>
          <br />
          and we'll send you a reset code.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="space-y-3">
          <Label htmlFor="forgot-identifier" className="sr-only">
            {usePhone ? 'Phone Number' : 'Email'}
          </Label>
          {usePhone ? (
            <div className="space-y-1">
              <div className="relative flex items-stretch">
                <div className={`flex items-center px-3 border rounded-l-lg text-gray-600 transition-colors ${phoneNumber.trim().length > 0 || phoneFocused
                  ? 'bg-white border-blue-500'
                  : 'bg-input-background border-gray-300'
                  } ${phoneError ? 'border-red-500' : ''}`}>
                  +60
                </div>
                <div className="relative flex-1 -ml-px">
                  <Input
                    id="forgot-phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    onFocus={() => setPhoneFocused(true)}
                    onBlur={() => setPhoneFocused(false)}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={15}
                    className={`${getInputStyling(phoneNumber.trim().length > 0, !!phoneError, phoneNumber.trim().length > 0)} rounded-l-none border-l-0`}
                  />
                  <label className={getLabelStyling(phoneNumber.trim().length > 0, phoneFocused, !!phoneError)}>
                    Phone No.
                  </label>
                  {phoneNumber.trim().length > 0 && (
                    <X
                      className={getClearIconStyling()}
                      onClick={() => {
                        setPhoneNumber('');
                        if (phoneError) {
                          setPhoneError('');
                        }
                      }}
                    />
                  )}
                </div>
              </div>
              {phoneError && (
                <p className="text-sm text-red-500">{phoneError}</p>
              )}
            </div>
          ) : (
            <div className="space-y-1">
              <div className="relative w-full">
                <Input
                  id="forgot-email"
                  type="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  onFocus={handleEmailFocus}
                  onBlur={handleEmailBlur}
                  inputMode="email"
                  autoComplete="email"
                  className={`${getInputStyling(email.trim().length > 0, !!emailError, email.trim().length > 0)} w-full`}
                />
                <label className={getLabelStyling(email.trim().length > 0, emailFocused, !!emailError)}>
                  Email
                </label>
                {email.trim().length > 0 && (
                  <X
                    className={getClearIconStyling()}
                    onClick={handleClearEmail}
                  />
                )}
              </div>
              {emailError && (
                <p className="text-sm text-red-500">{emailError}</p>
              )}
            </div>
          )}
          <button
            type="button"
            className="text-blue-500 hover:text-blue-600"
            onClick={() => setUsePhone(!usePhone)}
          >
            {usePhone ? 'Use email instead' : 'Use phone number instead'}
          </button>
        </div>

        <div className="space-y-[10px]">
          <Button
            type="submit"
            className={`w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-colors ${isLoading || !isFormValid
              ? 'bg-blue-500/50 text-white cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            disabled={isLoading || !isFormValid}
          >
            {isLoading ? 'Sending...' : 'Continue'}
            {!isLoading && isFormValid && <ChevronRight className="w-4 h-4" />}
          </Button>

          <Button
            type="button"
            className="w-full h-12 text-black border-0 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-black"
            onClick={onCancel}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}