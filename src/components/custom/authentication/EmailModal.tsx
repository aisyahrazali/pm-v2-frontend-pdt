import React, { useState, useEffect } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { getInputStyling, getLabelStyling, getClearIconStyling } from '../../ui/input-utils';

interface EmailModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (email: string) => void;
  title?: string;
  description?: string;
  buttonText?: string;
  isLoading?: boolean;
}

export function EmailModal({
  open,
  onClose,
  onSubmit,
  title = "Enter Email",
  description = "Please enter your email address to continue.",
  buttonText = "Continue",
  isLoading = false
}: EmailModalProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);

  // Comprehensive email validation with proper regex
  const validateEmail = (email: string): string => {
    if (!email.trim()) {
      return ''; // Don't show error for empty field
    }

    // More comprehensive email regex
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (!emailRegex.test(email.trim())) {
      return 'Please enter a valid email address';
    }

    return '';
  };

  // Real-time email validation with automatic error detection
  const handleEmailChange = (value: string) => {
    setEmail(value);

    // Immediate validation for real-time feedback
    if (value.trim()) {
      // Show error immediately if format is invalid
      const error = validateEmail(value);
      setEmailError(error);
    } else {
      // Clear error when field is empty
      setEmailError('');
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

  // Validate when field gets focus too
  const handleEmailFocus = () => {
    setEmailFocused(true);

    // Validate on focus if field has content
    if (email.trim()) {
      const error = validateEmail(email);
      setEmailError(error);
    }
  };

  const isEmailValid = email.trim() && !validateEmail(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Final validation before submit
    if (!email.trim()) {
      setEmailError('Email is required');
      return;
    }

    const emailErr = validateEmail(email);
    if (emailErr) {
      setEmailError(emailErr);
      return;
    }

    if (onSubmit) {
      onSubmit(email);
    }
  };

  const handleClose = () => {
    setEmail('');
    setEmailError('');
    setEmailFocused(false);
    onClose();
  };

  const handleClearEmail = () => {
    setEmail('');
    setEmailError('');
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

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-gray-900 mb-2">
            {title}
          </DialogTitle>
          <DialogDescription className="text-gray-600 text-sm">
            {description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-6 mt-6">
          <div className="space-y-1">
            <Label htmlFor="modal-email" className="sr-only">
              Email
            </Label>
            <div className="relative w-full">
              <Input
                id="modal-email"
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
              <p className="text-sm text-red-500 mt-1">{emailError}</p>
            )}
          </div>

          <div className="space-y-3">
            <Button
              type="submit"
              className={`w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-colors ${isLoading || !isEmailValid
                ? 'bg-blue-500/50 text-white cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              disabled={isLoading || !isEmailValid}
            >
              {isLoading ? 'Processing...' : buttonText}
              {!isLoading && isEmailValid && <ChevronRight className="w-4 h-4" />}
            </Button>

            <Button
              type="button"
              className="w-full h-12 bg-slate-100 hover:bg-slate-200 text-black hover:text-black rounded-lg border-0"
              onClick={handleClose}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}