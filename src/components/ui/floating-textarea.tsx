import React, { useState, forwardRef } from "react";
import { X } from "lucide-react";
import { cn } from "./utils";

export interface FloatingTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  required?: boolean;
  error?: boolean;
}

const FloatingTextarea = forwardRef<HTMLTextAreaElement, FloatingTextareaProps>(
  ({ className, label, value, onChange, onFocus, onBlur, required = false, error = false, disabled, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);
    const [isTouched, setIsTouched] = useState(false);

    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false);
      setIsTouched(true);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setHasValue(!!e.target.value);
      onChange?.(e);
    };

    const handleClear = () => {
      if (disabled) return;
      
      const syntheticEvent = {
        target: { value: "" },
        currentTarget: { value: "" }
      } as React.ChangeEvent<HTMLTextAreaElement>;
      
      setHasValue(false);
      onChange?.(syntheticEvent);
    };

    // Check if we have a placeholder to show
    const hasPlaceholder = props.placeholder && props.placeholder !== " ";
    
    // Label should float when focused, has value, OR when we want to show placeholder
    const shouldFloat = isFocused || hasValue || !!value || (hasPlaceholder && !isFocused && !hasValue && !value);
    const shouldShowError = error && isTouched && !isFocused;
    const showClearButton = hasValue && !!value && !disabled;
    
    // Show the actual placeholder when field is empty and not focused
    const actualPlaceholder = !isFocused && !hasValue && !value && hasPlaceholder ? props.placeholder : " ";

    return (
      <div className="relative">
        <textarea
          className={cn(
            "peer w-full rounded-lg border bg-white px-4 py-3 text-sm text-gray-900 transition-all duration-200 focus:outline-none resize-none",
            "text-selection-enabled", // Add specific class for text selection
            // Use placeholder-transparent when focused or when we want to hide placeholder
            isFocused || hasValue || !!value ? "placeholder-transparent" : "placeholder-gray-400",
            showClearButton ? "pr-10" : "pr-4", // Add padding for clear button
            shouldShowError 
              ? "border-red-500 focus:border-[#2B7FFF] focus:ring-2 focus:ring-[#2B7FFF]/20" 
              : "border-gray-200 focus:border-[#2B7FFF] focus:ring-2 focus:ring-[#2B7FFF]/20",
            disabled && "bg-gray-50 cursor-not-allowed border-gray-200 text-gray-400",
            className
          )}
          ref={ref}
          value={value}
          disabled={disabled}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={actualPlaceholder}

          {...props}
        />
        
        <label
          className={cn(
            "absolute left-3 px-1 transition-all duration-200 pointer-events-none bg-white z-10",
            shouldFloat
              ? "-top-2 text-sm font-medium"
              : "top-3 text-sm bg-transparent",
            shouldShowError 
              ? (shouldFloat ? "text-red-500" : "text-gray-500")
              : (shouldFloat ? "text-[#2B7FFF]" : "text-gray-500"),
            disabled && "text-gray-400"
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        {/* Clear button - only show when there's content */}
        {showClearButton && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-3 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
            tabIndex={-1}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }
);

FloatingTextarea.displayName = "FloatingTextarea";

export { FloatingTextarea };