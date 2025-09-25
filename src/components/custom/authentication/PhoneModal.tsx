import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { getInputStyling, getLabelStyling } from '../../ui/input-utils';

interface PhoneModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (phoneNumber: string) => void;
  title?: string;
  description?: string;
  buttonText?: string;
  isLoading?: boolean;
}

export function PhoneModal({
  open,
  onClose,
  onSubmit,
  title = "Enter Phone Number",
  description = "Please enter your phone number to continue.",
  buttonText = "Continue",
  isLoading = false
}: PhoneModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [phoneFocused, setPhoneFocused] = useState(false);

  const validatePhone = (phone: string): string => {
    if (!phone.trim()) {
      return 'Phone number is required';
    }
    if (phone.length < 10) {
      return 'Please enter a valid phone number';
    }
    return '';
  };

  const isPhoneValid = phoneNumber.trim() && phoneNumber.length >= 10;

  const handlePhoneChange = (value: string) => {
    // Only allow numeric characters and limit to 15 digits
    const numericValue = value.replace(/[^0-9]/g, '').slice(0, 15);
    setPhoneNumber(numericValue);
    if (phoneError) {
      setPhoneError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset errors
    setPhoneError('');

    // Validate phone
    const phoneErr = validatePhone(phoneNumber);
    if (phoneErr) {
      setPhoneError(phoneErr);
      return;
    }

    if (onSubmit) {
      onSubmit(phoneNumber);
    }
  };

  const handleClose = () => {
    setPhoneNumber('');
    setPhoneError('');
    setPhoneFocused(false);
    onClose();
  };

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
          <div className="space-y-3">
            <Label htmlFor="phone-modal-input" className="sr-only">
              Phone Number
            </Label>
            <div className="space-y-1">
              <div className="flex relative">
                <div className={`flex items-center px-3 border border-r-0 rounded-l-lg text-gray-600 transition-colors ${phoneNumber.trim().length > 0 || phoneFocused
                  ? 'bg-white border-blue-500'
                  : 'bg-input-background border-input'
                  } ${phoneError ? 'border-red-500' : ''}`}>
                  +60
                </div>
                <div className="flex-1 relative">
                  <Input
                    id="phone-modal-input"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    onFocus={() => setPhoneFocused(true)}
                    onBlur={() => setPhoneFocused(false)}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={15}
                    className={`${getInputStyling(phoneNumber.trim().length > 0, !!phoneError)} rounded-l-none border-l-0`}
                  />
                  <label
                    htmlFor="phone-modal-input"
                    className={getLabelStyling(phoneNumber.trim().length > 0, phoneFocused, !!phoneError)}
                  >
                    Phone No.
                  </label>
                </div>
              </div>
              {phoneError && (
                <p className="text-red-500 text-sm">{phoneError}</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Button
              type="submit"
              className={`w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-colors ${isLoading || !isPhoneValid
                ? 'bg-blue-500/50 text-white cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              disabled={isLoading || !isPhoneValid}
            >
              {isLoading ? 'Processing...' : buttonText}
              {!isLoading && isPhoneValid && <ChevronRight className="w-4 h-4" />}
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