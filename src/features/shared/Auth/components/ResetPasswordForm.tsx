import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Eye, EyeOff, X } from 'lucide-react';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { toast } from 'sonner';
import { getInputStyling, getLabelStyling } from '../../../../components/ui/input-utils';

interface ResetPasswordFormProps {
  onBack: () => void;
  onCancel: () => void;
}

export function ResetPasswordForm({ onBack, onCancel }: ResetPasswordFormProps) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Validation error states
  const [newPasswordError, setNewPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  // Focus states
  const [newPasswordFocused, setNewPasswordFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);

  const validatePassword = (password: string): string => {
    if (!password.trim()) {
      return 'Password is required';
    }

    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const isValidLength = password.length >= 8 && password.length <= 12;

    if (!hasLower || !hasUpper) {
      return 'Password must include both lower and uppercase characters';
    }
    if (!hasNumber || !hasSymbol) {
      return 'Password must include at least one number and symbol';
    }
    if (!isValidLength) {
      return 'Password must be 8-12 characters long';
    }

    return '';
  };

  const validateConfirmPassword = (password: string, confirmPassword: string): string => {
    if (!confirmPassword.trim()) {
      return 'Please confirm your password';
    }
    if (password !== confirmPassword) {
      return 'Passwords do not match';
    }
    return '';
  };

  const isFormValid = () => {
    if (!newPassword.trim() || !confirmPassword.trim()) return false;
    if (validatePassword(newPassword)) return false;
    if (validateConfirmPassword(newPassword, confirmPassword)) return false;
    return true;
  };

  const handleClearNewPassword = () => {
    setNewPassword('');
    if (newPasswordError) {
      setNewPasswordError('');
    }
  };

  const handleClearConfirmPassword = () => {
    setConfirmPassword('');
    if (confirmPasswordError) {
      setConfirmPasswordError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset errors
    setNewPasswordError('');
    setConfirmPasswordError('');

    let hasErrors = false;

    // Validate new password
    const newPasswordErr = validatePassword(newPassword);
    if (newPasswordErr) {
      setNewPasswordError(newPasswordErr);
      hasErrors = true;
    }

    // Validate confirm password
    const confirmPasswordErr = validateConfirmPassword(newPassword, confirmPassword);
    if (confirmPasswordErr) {
      setConfirmPasswordError(confirmPasswordErr);
      hasErrors = true;
    }

    if (hasErrors) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Password reset successfully!');
      console.log('Password reset successful');
      // Here you would typically redirect to login page or dashboard
    } catch (error) {
      console.error("Error resetting password:", error);
      toast.error('Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-8">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <button
            onClick={onBack}
            className="mr-4 text-gray-600 hover:text-gray-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl text-gray-800 underline decoration-gray-300 font-bold">Reset Password</h2>
        </div>
        <div className="text-gray-600">
          <p className="mb-3">Your password needs to:</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>Include both lower and uppercase characters.</li>
            <li>Include at least one number and symbol.</li>
            <li>At least 8-12 characters long.</li>
          </ul>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="new-password" className="sr-only">New Password</Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (newPasswordError) {
                    setNewPasswordError('');
                  }
                }}
                onFocus={() => setNewPasswordFocused(true)}
                onBlur={() => setNewPasswordFocused(false)}
                className={`${getInputStyling(newPassword.trim().length > 0, !!newPasswordError, newPassword.trim().length > 0)} w-full pr-16`}
              />
              <label className={getLabelStyling(newPassword.trim().length > 0, newPasswordFocused, !!newPasswordError)}>
                New Password
              </label>
              {newPassword.trim().length > 0 && (
                <X
                  className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors w-4 h-4"
                  onClick={handleClearNewPassword}
                />
              )}
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {newPasswordError && (
              <p className="text-sm text-red-500">{newPasswordError}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor="confirm-password" className="sr-only">Confirm New Password</Label>
            <div className="relative">
              <Input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (confirmPasswordError) {
                    setConfirmPasswordError('');
                  }
                }}
                onFocus={() => setConfirmPasswordFocused(true)}
                onBlur={() => setConfirmPasswordFocused(false)}
                className={`${getInputStyling(confirmPassword.trim().length > 0, !!confirmPasswordError, confirmPassword.trim().length > 0)} w-full pr-16`}
              />
              <label className={getLabelStyling(confirmPassword.trim().length > 0, confirmPasswordFocused, !!confirmPasswordError)}>
                Confirm New Password
              </label>
              {confirmPassword.trim().length > 0 && (
                <X
                  className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors w-4 h-4"
                  onClick={handleClearConfirmPassword}
                />
              )}
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {confirmPasswordError && (
              <p className="text-sm text-red-500">{confirmPasswordError}</p>
            )}
          </div>
        </div>

        <div className="space-y-[10px]">
          <Button
            type="submit"
            className={`w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-colors ${isLoading || !isFormValid()
              ? 'bg-blue-500/50 text-white cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            disabled={isLoading || !isFormValid()}
          >
            {isLoading ? 'Resetting...' : 'Continue'}
            {!isLoading && isFormValid() && <ChevronRight className="w-4 h-4" />}
          </Button>

          <Button
            type="button"
            className="w-full h-12 text-black hover:text-black rounded-lg border-0"
            style={{ backgroundColor: '#F1F5F9' }}
            onClick={onCancel}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}