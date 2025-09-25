import React, { useState, forwardRef } from "react";
import { X } from "lucide-react";
import { cn } from "./utils";

export interface FloatingInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
  error?: boolean;
  'data-no-clear'?: string;
}

const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ className, label, value, onChange, onFocus, onBlur, required = false, error = false, type, disabled, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);
    const [isTouched, setIsTouched] = useState(false);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      setIsTouched(true);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(!!e.target.value);
      onChange?.(e);
    };

    const handleClear = () => {
      if (disabled) return;
      
      const syntheticEvent = {
        target: { value: "" },
        currentTarget: { value: "" }
      } as React.ChangeEvent<HTMLInputElement>;
      
      setHasValue(false);
      onChange?.(syntheticEvent);
    };

    const shouldFloat = isFocused || hasValue || !!value;
    const shouldShowError = error && isTouched && !isFocused;
    const isDateInput = type === 'date';
    const noClear = props['data-no-clear'] === 'true';
    const showClearButton = hasValue && !!value && !disabled && !isDateInput && !noClear;

    return (
      <div className="relative">
        <input
          className={cn(
            "peer w-full h-11 rounded-lg border px-4 text-sm text-gray-900 transition-all duration-200 placeholder-transparent focus:outline-none",
            "text-selection-enabled", // Add specific class for text selection
            showClearButton ? "pr-10" : "pr-4", // Add padding for clear button
            shouldShowError 
              ? "border-red-500 focus:border-[#2B7FFF] focus:ring-2 focus:ring-[#2B7FFF]/20" 
              : "border-gray-200 focus:border-[#2B7FFF] focus:ring-2 focus:ring-[#2B7FFF]/20",
            disabled && "bg-gray-50 cursor-not-allowed border-gray-200 text-gray-400",
            // Remove default date input styling
            isDateInput && [
              "[&::-webkit-calendar-picker-indicator]:opacity-0",
              "[&::-webkit-calendar-picker-indicator]:absolute",
              "[&::-webkit-calendar-picker-indicator]:right-3",
              "[&::-webkit-calendar-picker-indicator]:w-5",
              "[&::-webkit-calendar-picker-indicator]:h-5",
              "[&::-webkit-calendar-picker-indicator]:cursor-pointer",
              "[&::-webkit-inner-spin-button]:appearance-none",
              "[&::-webkit-outer-spin-button]:appearance-none",
              // Position the actual calendar picker to cover the right side
              "relative",
              "after:content-['📅']",
              "after:absolute",
              "after:right-3",
              "after:top-1/2",
              "after:-translate-y-1/2",
              "after:pointer-events-none",
              "after:text-gray-400",
              "after:text-sm"
            ],
            className
          )}
          ref={ref}
          type={type}
          value={value}
          disabled={disabled}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder=" "

          {...props}
          // Remove any default placeholders for date inputs
          {...(isDateInput && { placeholder: "" })}
        />
        
        <label
          className={cn(
            "absolute left-3 px-1 transition-all duration-200 pointer-events-none z-10",
            shouldFloat
              ? "-top-2 text-sm font-medium bg-white"
              : "top-1/2 -translate-y-1/2 text-sm bg-transparent",
            shouldShowError 
              ? (shouldFloat ? "text-red-500" : "text-gray-500")
              : (shouldFloat ? "text-[#2B7FFF]" : "text-gray-500"),
            disabled && "text-gray-400"
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        {/* Clear button - only show for regular inputs with content */}
        {showClearButton && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
            tabIndex={-1}
          >
            <X className="w-4 h-4" />
          </button>
        )}
        
        {/* Custom calendar icon overlay for date inputs */}
        {isDateInput && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>
    );
  }
);

FloatingInput.displayName = "FloatingInput";

export { FloatingInput };