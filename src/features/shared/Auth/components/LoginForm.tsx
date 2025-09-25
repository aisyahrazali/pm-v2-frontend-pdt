import { ChevronDown, ChevronRight, Eye, EyeOff, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { UnableToActivateModal } from '../../../../components/ui/UnableToActivateModal';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { getClearIconStyling, getInputStyling, getLabelStyling } from '../../../../components/ui/input-utils';
import { Label } from '../../../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../../components/ui/tabs';

import LoginService, { type LoginRequest } from '../services/LoginService';

interface LoginFormProps {
  onActivationSubmit?: (identifier: string, isPhone: boolean) => void;
  onLoginSuccess?: () => void;
}

export function LoginForm({ onActivationSubmit, onLoginSuccess }: LoginFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [usePhoneLogin, setUsePhoneLogin] = useState(false);
  const [usePhoneActivation, setUsePhoneActivation] = useState(false);
  const [showUnableToActivateModal, setShowUnableToActivateModal] = useState(false);
  const [apiError, setApiError] = useState('');
  const [underMaintenance, setUnderMaintenance] = useState(false);

  // Country code dropdown states
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState({
    code: '+60',
    country: 'Malaysia',
    flag: '🇲🇾'
  });

  // Validation error states
  const [loginEmailError, setLoginEmailError] = useState('');
  const [loginPhoneError, setLoginPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [activationEmailError, setActivationEmailError] = useState('');
  const [activationPhoneError, setActivationPhoneError] = useState('');

  // Focus states
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);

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

  const validatePhone = (phone: string): string => {
    if (!phone.trim()) {
      return 'Phone number is required';
    }
    if (phone.length < 10) {
      return 'Please enter a valid phone number';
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

  // Real-time email validation for activation
  const handleActivationEmailChange = (value: string) => {
    setEmail(value);

    // Immediate validation for real-time feedback
    if (value.trim()) {
      const error = validateEmail(value);
      setActivationEmailError(error);
    } else {
      setActivationEmailError('');
    }
  };

  // Additional validation effect for edge cases
  useEffect(() => {
    if (email.trim()) {
      const error = validateEmail(email);
      // Update appropriate error state based on current tab/context
      if (usePhoneLogin || usePhoneActivation) {
        // If we're using phone for login but email for activation
        if (!usePhoneActivation && activationEmailError !== error) {
          setActivationEmailError(error);
        }
      } else {
        // Using email for login
        if (loginEmailError !== error) {
          setLoginEmailError(error);
        }
        if (activationEmailError !== error) {
          setActivationEmailError(error);
        }
      }
    }
  }, [email, usePhoneLogin, usePhoneActivation, activationEmailError, loginEmailError]);

  // Country code dropdown functions
  const getDropdownStyling = () => {
    const baseClasses = "flex items-center justify-between px-3 border rounded-l-lg text-gray-600 transition-colors cursor-pointer h-12";
    const focusClasses = phoneNumber.trim().length > 0 || phoneFocused
      ? 'bg-white border-blue-500'
      : 'bg-input-background border-gray-300';
    const errorClasses = (loginPhoneError || activationPhoneError) ? 'border-red-500' : '';

    return `${baseClasses} ${focusClasses} ${errorClasses}`;
  };

  const handleCountrySelect = (countryCode: typeof selectedCountryCode) => {
    setSelectedCountryCode(countryCode);
    setShowDropdown(false);
  };

  const handlePhoneChange = (value: string, isLogin: boolean = false) => {
    // Only allow numeric characters and limit to 15 digits
    const numericValue = value.replace(/[^0-9]/g, '').slice(0, 15);
    setPhoneNumber(numericValue);

    // Clear errors
    if (isLogin && loginPhoneError) {
      setLoginPhoneError('');
    }
    if (!isLogin && activationPhoneError) {
      setActivationPhoneError('');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset errors
    setLoginEmailError('');
    setLoginPhoneError('');
    setPasswordError('');
    setApiError('');

    let hasErrors = false;
    let loginIdentifier = '';

    // Final validation before submit
    if (usePhoneLogin) {
      if (!phoneNumber.trim()) {
        setLoginPhoneError('Phone number is required');
        hasErrors = true;
      } else {
        const phoneErr = validatePhone(phoneNumber);
        if (phoneErr) {
          setLoginPhoneError(phoneErr);
          hasErrors = true;
        } else {
          // Format phone number with country code
          loginIdentifier = `${selectedCountryCode.code}${phoneNumber}`;
        }
      }
    } else {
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
      // Prepare login data for API (ignoring reCAPTCHA)
      const loginData: LoginRequest = {
        login: loginIdentifier,
        password: password.trim()
      };

      const result = await LoginService.loginUser(loginData);

      if (result.status) {
        toast.success(result.message || 'Login successful! Welcome back.');
        console.log('Login successful for:', loginIdentifier);
        console.log('User data:', result.data?.user);

        // Clear form data
        setEmail('');
        setPhoneNumber('');
        setPassword('');

        // Call the callback to navigate to manage account or dashboard
        if (onLoginSuccess) {
          onLoginSuccess();
        }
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

  const handleActivation = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset errors
    setActivationEmailError('');
    setActivationPhoneError('');

    let hasErrors = false;
    const currentIdentifier = usePhoneActivation ? phoneNumber : email;

    // Final validation before submit
    if (usePhoneActivation) {
      if (!phoneNumber.trim()) {
        setActivationPhoneError('Phone number is required');
        hasErrors = true;
      } else {
        const phoneErr = validatePhone(phoneNumber);
        if (phoneErr) {
          setActivationPhoneError(phoneErr);
          hasErrors = true;
        }
      }
    } else {
      if (!email.trim()) {
        setActivationEmailError('Email is required');
        hasErrors = true;
      } else {
        const emailErr = validateEmail(email);
        if (emailErr) {
          setActivationEmailError(emailErr);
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

      // Check if the email is "fatin@gmail.com" - show unable to activate modal
      if (!usePhoneActivation && email.toLowerCase() === 'fatin@gmail.com') {
        setShowUnableToActivateModal(true);
        setIsLoading(false);
        return;
      }

      toast.success('Activation code sent successfully!');

      // Call the callback to navigate to OTP form
      if (onActivationSubmit) {
        onActivationSubmit(currentIdentifier, usePhoneActivation);
      }
    } catch (error) {
      console.error("Error during activation:", error);
      toast.error('Activation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnableToActivateClose = () => {
    setShowUnableToActivateModal(false);
  };

  const handleClick = () => {
    setUnderMaintenance(!underMaintenance);
  };

  return (
    <>
      <div className="w-full max-w-md p-8 mx-auto">
        <div className="mb-8">
          <h2 className="mb-2 text-2xl font-bold text-gray-800 underline decoration-gray-300">Get Started</h2>
          <p className="text-gray-600">
            Activate your account or log in to get started with iNeighbour.
          </p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full h-12 grid-cols-2 p-1 mb-8 rounded-lg bg-gray-50">
            <TabsTrigger
              value="login"
              className="data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm text-gray-600 rounded-md h-10"
            >
              Login
            </TabsTrigger>
            <TabsTrigger
              value="activation"
              className="data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm text-gray-600 rounded-md h-10"
            >
              Activation
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-6">
            {/* Under Maintenance Alert */}
            {underMaintenance && (
              <div className="p-4 border-l-4 rounded-lg shadow-sm bg-amber-50 border-amber-400">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="w-5 h-5 text-amber-400 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-1 ml-3">
                    <h3 className="text-sm font-semibold text-amber-800">
                      System Under Maintenance
                    </h3>
                    <div className="mt-2 text-sm text-amber-700">
                      <p>
                        i-Neighbour is currently undergoing scheduled maintenance to improve your experience.
                        Our services will be restored shortly. We appreciate your patience.
                      </p>
                      <div className="flex items-center mt-3 text-xs text-amber-600">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span>Estimated completion: 30 minutes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* API Error Message */}
            {apiError && !underMaintenance && (
              <div className="p-3 text-sm text-red-700 border border-red-200 rounded-lg bg-red-50">
                {apiError}
              </div>
            )}

            <form onSubmit={handleLogin} noValidate className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="login-identifier" className="sr-only">
                  {usePhoneLogin ? 'Phone Number' : 'Email'}
                </Label>
                {usePhoneLogin ? (
                  <div className="space-y-1">
                    <div className="relative flex items-stretch">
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
                          <div className="absolute left-0 z-50 w-56 mt-1 overflow-y-auto bg-white border border-gray-200 shadow-lg top-full rounded-xl max-h-60">
                            {countryCodes.map((countryCode) => (
                              <div
                                key={countryCode.code}
                                className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 last:border-b-0"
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
                      <div className="relative flex-1 -ml-px">
                        <Input
                          id="login-phone"
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => handlePhoneChange(e.target.value, true)}
                          onFocus={() => setPhoneFocused(true)}
                          onBlur={() => setPhoneFocused(false)}
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={15}
                          className={`${getInputStyling(phoneNumber.trim().length > 0, !!loginPhoneError, phoneNumber.trim().length > 0)} rounded-l-none border-l-0`}
                        />
                        <label className={getLabelStyling(phoneNumber.trim().length > 0, phoneFocused, !!loginPhoneError)}>
                          Phone No.
                        </label>
                        {phoneNumber.trim().length > 0 && (
                          <X
                            className={getClearIconStyling()}
                            onClick={() => {
                              setPhoneNumber('');
                              if (loginPhoneError) {
                                setLoginPhoneError('');
                              }
                            }}
                          />
                        )}
                      </div>
                    </div>
                    {loginPhoneError && (
                      <p className="text-sm text-red-500">{loginPhoneError}</p>
                    )}
                  </div>
                ) : (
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
                )}
                <button
                  type="button"
                  className="text-blue-500 hover:text-blue-600"
                  onClick={() => setUsePhoneLogin(!usePhoneLogin)}
                >
                  {usePhoneLogin ? 'Use email instead' : 'Use phone number instead'}
                </button>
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
                  onClick={() => navigate('/forgot-password')}
                >
                  Forgot Password?
                </Button>
              </div>
            </form>

            <div className="space-y-1 text-center text-gray-500">
              <p>By signing in, you agree to our</p>
              <p>
                <span className="text-blue-500 cursor-pointer hover:text-blue-600">End User License Agreement</span>
                {' '}and{' '}
                <span className="text-blue-500 cursor-pointer hover:text-blue-600">Privacy Policy</span>
              </p>
            </div>
          </TabsContent>

          <TabsContent value="activation" className="space-y-6">
            <form onSubmit={handleActivation} noValidate className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="activation-identifier" className="sr-only">
                  {usePhoneActivation ? 'Phone Number' : 'Email'}
                </Label>
                {usePhoneActivation ? (
                  <div className="space-y-1">
                    <div className="relative flex items-stretch">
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
                          <div className="absolute left-0 z-50 w-56 mt-1 overflow-y-auto bg-white border border-gray-200 shadow-lg top-full rounded-xl max-h-60">
                            {countryCodes.map((countryCode) => (
                              <div
                                key={countryCode.code}
                                className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 last:border-b-0"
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
                      <div className="relative flex-1 -ml-px">
                        <Input
                          id="activation-phone"
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => handlePhoneChange(e.target.value)}
                          onFocus={() => setPhoneFocused(true)}
                          onBlur={() => setPhoneFocused(false)}
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={15}
                          className={`${getInputStyling(phoneNumber.trim().length > 0, !!activationPhoneError, phoneNumber.trim().length > 0)} rounded-l-none border-l-0`}
                        />
                        <label className={getLabelStyling(phoneNumber.trim().length > 0, phoneFocused, !!activationPhoneError)}>
                          Phone No.
                        </label>
                        {phoneNumber.trim().length > 0 && (
                          <X
                            className={getClearIconStyling()}
                            onClick={() => {
                              setPhoneNumber('');
                              if (activationPhoneError) {
                                setActivationPhoneError('');
                              }
                            }}
                          />
                        )}
                      </div>
                    </div>
                    {activationPhoneError && (
                      <p className="text-sm text-red-500">{activationPhoneError}</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="relative w-full">
                      <Input
                        id="activation-email"
                        type="email"
                        value={email}
                        onChange={(e) => handleActivationEmailChange(e.target.value)}
                        onFocus={() => setEmailFocused(true)}
                        onBlur={() => setEmailFocused(false)}
                        inputMode="email"
                        autoComplete="email"
                        className={`${getInputStyling(email.trim().length > 0, !!activationEmailError, email.trim().length > 0)} w-full`}
                      />
                      <label className={getLabelStyling(email.trim().length > 0, emailFocused, !!activationEmailError)}>
                        Email
                      </label>
                      {email.trim().length > 0 && (
                        <X
                          className={getClearIconStyling()}
                          onClick={() => {
                            setEmail('');
                            setActivationEmailError('');
                          }}
                        />
                      )}
                    </div>
                    {activationEmailError && (
                      <p className="text-sm text-red-500">{activationEmailError}</p>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  className="text-blue-500 hover:text-blue-600"
                  onClick={() => setUsePhoneActivation(!usePhoneActivation)}
                >
                  {usePhoneActivation ? 'Use email instead' : 'Use phone number instead'}
                </button>
              </div>

              <Button
                type="submit"
                className="flex items-center justify-center w-full h-12 gap-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
                disabled={isLoading}
              >
                {isLoading ? 'Sending...' : 'Activate Now'}
                {!isLoading && <ChevronRight className="w-4 h-4" />}
              </Button>
            </form>

            <div className="mt-8 space-y-1 text-center text-gray-500">
              <p>By activating your account, you agree to our</p>
              <p>
                <span className="text-blue-500 cursor-pointer hover:text-blue-600">End User License Agreement</span>
                {' '}and{' '}
                <span className="text-blue-500 cursor-pointer hover:text-blue-600">Privacy Policy</span>
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div >

      {/* Unable to Activate Modal */}
      < UnableToActivateModal
        open={showUnableToActivateModal}
        onClose={handleUnableToActivateClose}
      />

      {/* Fixed Under Maintenance Demo Button */}
      <button
        onClick={handleClick}
        className="fixed z-50 px-4 py-2 text-sm font-medium text-gray-600 transition-all duration-200 bg-transparent border border-gray-300 rounded-lg shadow-sm bottom-6 right-6 hover:bg-gray-50 hover:border-gray-400 hover:text-gray-700"
      >
        🚧 {underMaintenance ? 'Hide' : 'Show'} Maintenance Demo
      </button>
    </>
  );
}