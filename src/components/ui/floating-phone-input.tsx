import React, { useState, forwardRef, useRef, useEffect } from "react";
import { cn } from "./utils";
import { ChevronDown, Search, Check } from "lucide-react";

export interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

export interface FloatingPhoneInputProps {
  label: string;
  value?: string;
  countryCode?: string;
  onChange?: (value: string) => void;
  onCountryChange?: (countryCode: string) => void;
  placeholder?: string;
  className?: string;
  required?: boolean;
  error?: boolean;
  readOnly?: boolean;
}

// Popular countries with their dial codes
const countries: Country[] = [
  { code: "MY", name: "Malaysia", dialCode: "+60", flag: "🇲🇾" },
  { code: "SG", name: "Singapore", dialCode: "+65", flag: "🇸🇬" },
  { code: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧" },
  { code: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺" },
  { code: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦" },
  { code: "IN", name: "India", dialCode: "+91", flag: "🇮🇳" },
  { code: "CN", name: "China", dialCode: "+86", flag: "🇨🇳" },
  { code: "JP", name: "Japan", dialCode: "+81", flag: "🇯🇵" },
  { code: "KR", name: "South Korea", dialCode: "+82", flag: "🇰🇷" },
  { code: "TH", name: "Thailand", dialCode: "+66", flag: "🇹🇭" },
  { code: "VN", name: "Vietnam", dialCode: "+84", flag: "🇻🇳" },
  { code: "ID", name: "Indonesia", dialCode: "+62", flag: "🇮🇩" },
  { code: "PH", name: "Philippines", dialCode: "+63", flag: "🇵🇭" },
  { code: "AE", name: "UAE", dialCode: "+971", flag: "🇦🇪" },
  { code: "SA", name: "Saudi Arabia", dialCode: "+966", flag: "🇸🇦" },
  { code: "FR", name: "France", dialCode: "+33", flag: "🇫🇷" },
  { code: "DE", name: "Germany", dialCode: "+49", flag: "🇩🇪" },
  { code: "IT", name: "Italy", dialCode: "+39", flag: "🇮🇹" },
  { code: "ES", name: "Spain", dialCode: "+34", flag: "🇪🇸" },
];

const FloatingPhoneInput = forwardRef<HTMLDivElement, FloatingPhoneInputProps>(
  ({
    className,
    label,
    value = "",
    countryCode = "MY",
    onChange,
    onCountryChange,
    placeholder = "Enter contact number",
    required = false,
    error = false,
    readOnly = false,
    ...props
  }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isTouched, setIsTouched] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const phoneInputRef = useRef<HTMLInputElement>(null);

    const selectedCountry = countries.find(country => country.code === countryCode) || countries[0];
    const hasValue = !!value;

    const filteredCountries = countries.filter(country =>
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.dialCode.includes(searchTerm)
    );

    // Label should float when focused or has value
    const shouldFloat = isFocused || hasValue;
    const shouldShowError = error && isTouched && !isFocused;

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setIsDropdownOpen(false);
          setSearchTerm("");
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
      if (isDropdownOpen && searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, [isDropdownOpen]);

    const handleFocus = () => {
      setIsFocused(true);
    };

    const handleBlur = () => {
      setIsFocused(false);
      setIsTouched(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.value);
    };

    const handleCountrySelect = (country: Country) => {
      onCountryChange?.(country.code);
      setIsDropdownOpen(false);
      setSearchTerm("");
      // Focus back to the phone input after country selection
      if (phoneInputRef.current) {
        phoneInputRef.current.focus();
      }
    };

    const toggleDropdown = () => {
      if (!readOnly) {
        setIsDropdownOpen(!isDropdownOpen);
        setSearchTerm("");
      }
    };

    return (
      <div className="relative" ref={ref} {...props}>
        {/* Floating Label - Positioned above the entire component when focused */}
        <label
          className={cn(
            "absolute px-1 transition-all duration-200 pointer-events-none bg-white z-10",
            shouldFloat
              ? "-top-2 left-3 text-sm font-medium"
              : "hidden",
            shouldShowError 
              ? "text-red-500"
              : "text-[#2B7FFF]"
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>

        <div
          className={cn(
            "relative w-full rounded-lg border bg-white transition-all duration-200 flex",
            shouldShowError 
              ? "border-red-500 focus-within:border-[#2B7FFF] focus-within:ring-2 focus-within:ring-[#2B7FFF]/20" 
              : "border-gray-200 focus-within:border-[#2B7FFF] focus-within:ring-2 focus-within:ring-[#2B7FFF]/20",
            readOnly && "bg-gray-50 cursor-not-allowed",
            className
          )}
        >
          {/* Country Dropdown Button - Only Flag and Chevron */}
          <div className="relative flex-shrink-0" ref={dropdownRef}>
            <button
              type="button"
              className={cn(
                "flex items-center gap-2 px-3 py-3 border-r border-gray-200 transition-colors duration-200 rounded-l-lg",
                readOnly ? "cursor-not-allowed bg-gray-50" : "hover:bg-gray-50 cursor-pointer"
              )}
              onClick={toggleDropdown}
              disabled={readOnly}
            >
              <span className="text-base">{selectedCountry.flag}</span>
              {!readOnly && (
                <ChevronDown 
                  className={cn(
                    "h-4 w-4 text-gray-400 transition-transform duration-200",
                    isDropdownOpen && "rotate-180"
                  )} 
                />
              )}
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && !readOnly && (
              <div className="absolute top-full left-0 z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-hidden w-full min-w-[280px] sm:min-w-[320px] max-w-[calc(100vw-2rem)]">
                {/* Search Input */}
                <div className="p-3 border-b border-gray-100">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search country..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:border-[#2B7FFF] focus:outline-none focus:ring-2 focus:ring-[#2B7FFF]/20"
                    />
                  </div>
                </div>

                {/* Countries List */}
                <div className="max-h-48 overflow-y-auto">
                  {filteredCountries.length === 0 ? (
                    <div className="px-4 py-3 text-sm text-gray-500 text-center">
                      No countries found
                    </div>
                  ) : (
                    filteredCountries.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        className={cn(
                          "w-full flex items-center justify-between px-4 py-3 text-sm cursor-pointer transition-colors duration-150 text-left",
                          countryCode === country.code 
                            ? "bg-[#2B7FFF] text-white" 
                            : "hover:bg-gray-50 text-gray-900"
                        )}
                        onClick={() => handleCountrySelect(country)}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <span className="text-base shrink-0">{country.flag}</span>
                          <div className="flex flex-col min-w-0 flex-1">
                            <span className="font-medium truncate">{country.name}</span>
                            <span className={cn(
                              "text-xs",
                              countryCode === country.code ? "text-white/70" : "text-gray-500"
                            )}>
                              {country.dialCode}
                            </span>
                          </div>
                        </div>
                        {countryCode === country.code && (
                          <Check className="h-4 w-4 shrink-0" />
                        )}
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Phone Number Input with Inline Dial Code */}
          <div className="flex-1 relative flex items-center">
            {/* Dial Code as inline text - visible prefix */}
            <span className="text-sm text-gray-600 font-medium pl-4 pr-1 pointer-events-none select-none">
              {selectedCountry.dialCode}
            </span>
            
            <input
              ref={phoneInputRef}
              type="tel"
              value={value}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder=""
              readOnly={readOnly}
              className={cn(
                "w-full bg-transparent py-3 pr-4 text-sm text-gray-900 transition-all duration-200 placeholder-transparent focus:outline-none rounded-r-lg",
                readOnly && "cursor-not-allowed"
              )}
            />
          </div>
        </div>
      </div>
    );
  }
);

FloatingPhoneInput.displayName = "FloatingPhoneInput";

export { FloatingPhoneInput };