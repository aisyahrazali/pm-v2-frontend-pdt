import { Eye, EyeOff, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { getClearIconStyling, getInputStyling, getLabelStyling } from '../../../../components/ui/input-utils';
import { Label } from '../../../../components/ui/label';
import { useAuthAdmin } from '../hooks/useAuth';

import LoginService, { type LoginRequest } from '../services/AdminLoginService';

interface LoginFormProps {
  onForgotPassword?: () => void;
  onLoginSuccess?: () => void;
}

export function LoginForm({ onForgotPassword, onLoginSuccess }: LoginFormProps) {
  const { adminLogin } = useAuthAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // Validation error states
  const [loginEmailError, setLoginEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Focus states
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  // Enhanced email validation with regex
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

  // Real-time email validation for login
  const handleLoginEmailChange = (value: string) => {
    setEmail(value);

    // Immediate validation for real-time feedback
    if (value.trim()) {
      const error = validateEmail(value);
      setLoginEmailError(error);
    } else {
      setLoginEmailError('');
    }
  };

  // Additional validation effect for edge cases
  useEffect(() => {
    if (email.trim()) {
      const error = validateEmail(email);
      if (loginEmailError !== error) {
        setLoginEmailError(error);
      }
    }
  }, [email, loginEmailError]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset errors
    setLoginEmailError('');
    setPasswordError('');
    setApiError('');

    let hasErrors = false;
    let loginIdentifier = '';

    // Final validation before submit
    if (!email.trim()) {
      setLoginEmailError('Email is required');
      hasErrors = true;
    } else {
      const emailErr = validateEmail(email);
      if (emailErr) {
        setLoginEmailError(emailErr);
        hasErrors = true;
      } else {
        loginIdentifier = email.trim();
      }
    }

    if (!password.trim()) {
      setPasswordError('Password is required');
      hasErrors = true;
    }

    if (hasErrors) {
      return;
    }

    setIsLoading(true);

    try {
      // Prepare login data for API
      const loginData: LoginRequest = {
        login: loginIdentifier,
        password: password.trim()
      };

      const result = await LoginService.loginUser(loginData);

      if (result.status) {
        toast.success(result.message || 'Login successful! Welcome back.');
        console.log('Login successful for:', loginIdentifier);
        console.log('User data:', result.data?.user);

        // Update admin authentication state
        if (result.data?.user && result.data?.token) {
          adminLogin(result.data.user, result.data.token);
        }

        // Clear form data
        setEmail('');
        setPassword('');

        // Call the callback to navigate to dashboard
        if (onLoginSuccess) {
          onLoginSuccess();
        }
        console.log('after navigation');
      } else {
        setApiError(result.message || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error("Error during login:", error);
      setApiError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 mx-auto">
      <div className="mb-8">
        <h2 className="mb-2 text-2xl font-bold text-gray-800 underline decoration-gray-300">Admin Login</h2>
        <p className="text-gray-600">
          Sign in to access the admin dashboard.
        </p>
      </div>

      {/* API Error Message */}
      {apiError && (
        <div className="p-3 mb-6 text-sm text-red-700 border border-red-200 rounded-lg bg-red-50">
          {apiError}
        </div>
      )}

      <form onSubmit={handleLogin} noValidate className="space-y-6">
        <div className="space-y-3">
          <Label htmlFor="login-email" className="sr-only">
            Email
          </Label>
          <div className="space-y-1">
            <div className="relative w-full">
              <Input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => handleLoginEmailChange(e.target.value)}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                inputMode="email"
                autoComplete="email"
                className={`${getInputStyling(email.trim().length > 0, !!loginEmailError, email.trim().length > 0)} w-full`}
              />
              <label className={getLabelStyling(email.trim().length > 0, emailFocused, !!loginEmailError)}>
                Email
              </label>
              {email.trim().length > 0 && (
                <X
                  className={getClearIconStyling()}
                  onClick={() => {
                    setEmail('');
                    setLoginEmailError('');
                  }}
                />
              )}
            </div>
            {loginEmailError && (
              <p className="text-sm text-red-500">{loginEmailError}</p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <Label htmlFor="password" className="sr-only">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) {
                  setPasswordError('');
                }
              }}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              className={`${getInputStyling(password.trim().length > 0, !!passwordError, true)} w-full pr-16`}
            />
            <label className={getLabelStyling(password.trim().length > 0, passwordFocused, !!passwordError)}>
              Password
            </label>
            {password.trim().length > 0 && (
              <X
                className="absolute w-4 h-4 text-gray-400 transition-colors transform -translate-y-1/2 cursor-pointer right-10 top-1/2 hover:text-gray-600"
                onClick={() => {
                  setPassword('');
                  if (passwordError) {
                    setPasswordError('');
                  }
                }}
              />
            )}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute text-gray-400 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {passwordError && (
            <p className="text-sm text-red-500">{passwordError}</p>
          )}
        </div>

        {/* reCAPTCHA v3 Information */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            This site is protected by reCAPTCHA and the Google{' '}
            <a href="https://policies.google.com/privacy" className="text-blue-500 hover:underline">
              Privacy Policy
            </a>{' '}
            and{' '}
            <a href="https://policies.google.com/terms" className="text-blue-500 hover:underline">
              Terms of Service
            </a>{' '}
            apply.
          </p>
        </div>

        <div className="space-y-[10px]">
          <Button
            type="submit"
            className="w-full h-12 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Log In'}
          </Button>

          <Button
            type="button"
            className="w-full h-12 text-black border-0 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-black"
            onClick={onForgotPassword}
          >
            Forgot Password?
          </Button>
        </div>
      </form>

      <div className="mt-6 space-y-1 text-center text-gray-500">
        <p>By signing in, you agree to our</p>
        <p>
          <span className="text-blue-500 cursor-pointer hover:text-blue-600">End User License Agreement</span>
          {' '}and{' '}
          <span className="text-blue-500 cursor-pointer hover:text-blue-600">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}