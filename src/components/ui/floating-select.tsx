import { Check, ChevronDown, Search, X } from "lucide-react";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { cn } from "./utils";

export interface FloatingSelectOption {
  value: string;
  label: string;
}

export interface FloatingSelectProps {
  label: string;
  options: FloatingSelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  onValueChange?: (value: string) => void; // Add this alternative prop name
  placeholder?: string;
  className?: string;
  searchPlaceholder?: string;
  required?: boolean;
  error?: boolean;
}

const FloatingSelect = forwardRef<HTMLDivElement, FloatingSelectProps>(
  ({
    className,
    label,
    options,
    value,
    onChange,
    onValueChange,
    placeholder,
    searchPlaceholder = "Search...",
    required = false,
    error = false,
  }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [isTouched, setIsTouched] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const selectedOption = options.find(option => option.value === value);
    const hasValue = !!value;
    const hasSearchTerm = !!searchTerm;

    const filteredOptions = options.filter(option =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Label should float when focused, has value, or dropdown is open
    const shouldFloat = isFocused || hasValue || isOpen;
    const shouldShowError = error && isTouched && !isOpen;

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setIsOpen(false);
          setIsFocused(false);
          setIsTouched(true);
          setSearchTerm("");
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
      if (isOpen && searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, [isOpen]);

    const handleToggle = () => {
      setIsOpen(!isOpen);
      setIsFocused(!isOpen);
      if (!isOpen) {
        setSearchTerm("");
      }
    };

    const handleSelect = (selectedValue: string) => {
      // Use onChange first, then fallback to onValueChange if onChange is not provided
      const callback = onChange || onValueChange;
      callback?.(selectedValue);
      setIsOpen(false);
      setIsFocused(false);
      setIsTouched(true);
      setSearchTerm("");
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
    };

    const handleClearSearch = () => {
      setSearchTerm("");
      searchInputRef.current?.focus();
    };

    return (
      <div className="relative" ref={ref}>
        <div
          className={cn(
            "relative w-full h-11 rounded-lg border bg-white transition-all duration-200 cursor-pointer",
            shouldShowError
              ? (isOpen ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-red-500 hover:border-red-600")
              : (isOpen ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-gray-200 hover:border-gray-300"),
            className
          )}
          onClick={handleToggle}
        >
          <div className={cn(
            "flex items-center justify-between px-4 h-full transition-all duration-200"
          )}>
            <span className={cn(
              "text-sm transition-colors duration-200 truncate",
              hasValue ? "text-gray-900" : "text-gray-400"
            )}>
              {selectedOption?.label || placeholder || ""}
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ml-2",
                isOpen && "rotate-180"
              )}
            />
          </div>
        </div>

        <label
          className={cn(
            "absolute left-3 px-1 transition-all duration-200 pointer-events-none bg-white",
            shouldFloat
              ? "-top-2 text-sm font-medium"
              : "top-1/2 -translate-y-1/2 text-sm bg-transparent",
            shouldShowError
              ? (shouldFloat ? "text-red-500" : "text-gray-500")
              : (shouldFloat ? "text-[#2B7FFF]" : "text-gray-500")
          )}
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>

        {isOpen && (
          <div className="absolute left-0 right-0 z-50 mt-1 overflow-hidden bg-white border border-gray-200 rounded-lg shadow-lg top-full max-h-64">
            {/* Search Input */}
            <div className="p-3 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className={cn(
                    "w-full pl-10 py-2 text-sm border border-gray-200 rounded-md focus:border-[#2B7FFF] focus:outline-none focus:ring-2 focus:ring-[#2B7FFF]/20",
                    hasSearchTerm ? "pr-10" : "pr-4" // Add padding for clear button when there's search term
                  )}
                />
                {/* Clear button for search input */}
                {hasSearchTerm && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="absolute z-10 p-1 text-gray-400 transition-colors duration-200 -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                    tabIndex={-1}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Options List */}
            <div className="overflow-y-auto max-h-48">
              {filteredOptions.length === 0 ? (
                <div className="px-4 py-3 text-sm text-center text-gray-500">
                  No options found
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <div
                    key={option.value}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 text-sm cursor-pointer transition-colors duration-150",
                      value === option.value
                        ? "bg-[#2B7FFF] text-white"
                        : "hover:bg-gray-50 text-gray-900"
                    )}
                    onClick={() => handleSelect(option.value)}
                  >
                    <span>{option.label}</span>
                    {value === option.value && (
                      <Check className="w-4 h-4" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

FloatingSelect.displayName = "FloatingSelect";

export { FloatingSelect };
