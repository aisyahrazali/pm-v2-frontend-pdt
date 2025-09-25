import React, { useState, forwardRef, useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "./utils";

export interface FloatingCombinedInputProps {
  label: string;
  rightLabel: string;
  error?: boolean;
  disabled?: boolean;
  value?: string;
  rightValue?: string;
  onChange?: (value: string) => void;
  onRightChange?: (value: string) => void;
  className?: string;
  required?: boolean;
  rightMaxLength?: number;
  placeholder?: string;
  rightPlaceholder?: string;
}

const FloatingCombinedInput = forwardRef<HTMLInputElement, FloatingCombinedInputProps>(
  ({ 
    className, 
    label, 
    rightLabel,
    error, 
    disabled, 
    value, 
    rightValue,
    onChange, 
    onRightChange,
    required = false, 
    rightMaxLength,
    placeholder,
    rightPlaceholder,
    ...props 
  }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [rightIsFocused, setRightIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);
    const [hasRightValue, setHasRightValue] = useState(!!rightValue);
    const [isTouched, setIsTouched] = useState(false);

    useEffect(() => {
      setHasValue(!!value);
    }, [value]);

    useEffect(() => {
      setHasRightValue(!!rightValue);
    }, [rightValue]);

    const handleFocus = () => {
      if (!disabled) {
        setIsFocused(true);
      }
    };

    const handleBlur = () => {
      setIsFocused(false);
      setIsTouched(true);
    };

    const handleRightFocus = () => {
      if (!disabled) {
        setRightIsFocused(true);
      }
    };

    const handleRightBlur = () => {
      setRightIsFocused(false);
      setIsTouched(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.value);
      setHasValue(!!e.target.value);
    };

    const handleRightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (rightMaxLength && newValue.length > rightMaxLength) {
        return; // Prevent typing more characters
      }
      onRightChange?.(newValue);
      setHasRightValue(!!newValue);
    };

    const handleClearLeft = () => {
      if (disabled) return;
      onChange?.("");
      onRightChange?.(""); // Also clear the abbreviation when site name is cleared
      setHasValue(false);
      setHasRightValue(false);
    };

    const handleClearRight = () => {
      if (disabled) return;
      onRightChange?.("");
      setHasRightValue(false);
    };

    const shouldFloat = isFocused || hasValue;
    const shouldShowError = error && isTouched && !isFocused && !rightIsFocused;
    const showLeftClearButton = hasValue && !!value && !disabled;
    const showRightClearButton = hasRightValue && !!rightValue && !disabled;

    return (
      <div className="relative">
        <div
          className={cn(
            "flex w-full h-11 rounded-lg border bg-white transition-all duration-200",
            shouldShowError 
              ? (isFocused || rightIsFocused ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-red-500 hover:border-red-600")
              : (isFocused || rightIsFocused ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-gray-200 hover:border-gray-300"),
            disabled && "bg-gray-50 cursor-not-allowed border-gray-200",
            className
          )}
        >
          {/* Left Input - Site Name */}
          <div className="flex-1 relative">
            <input
              ref={ref}
              type="text"
              disabled={disabled}
              value={value || ""}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder={shouldFloat ? placeholder : ""}
              className={cn(
                "w-full h-full px-4 bg-transparent text-sm border-0 outline-none focus:ring-0",
                showLeftClearButton ? "pr-8" : "pr-4", // Add padding for clear button
                disabled && "cursor-not-allowed text-gray-400",
                !disabled && "text-gray-900"
              )}
              {...props}
            />
            
            <label
              className={cn(
                "absolute left-3 px-1 transition-all duration-200 pointer-events-none bg-white z-10",
                shouldFloat
                  ? "-top-2 text-sm font-medium"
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

            {/* Clear button for left input */}
            {showLeftClearButton && (
              <button
                type="button"
                onClick={handleClearLeft}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
                tabIndex={-1}
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Separator Line */}
          <div className="w-px bg-gray-200 mx-1 my-2" />

          {/* Right Input - Abbreviation (No Label) */}
          <div className="w-32 relative">
            <input
              type="text"
              disabled={disabled}
              value={rightValue || ""}
              onChange={handleRightChange}
              onFocus={handleRightFocus}
              onBlur={handleRightBlur}
              placeholder={rightPlaceholder}
              maxLength={rightMaxLength}
              className={cn(
                "w-full h-full px-3 bg-transparent text-sm border-0 outline-none focus:ring-0",
                showRightClearButton ? "pr-8" : "pr-3", // Add padding for clear button
                disabled && "cursor-not-allowed text-gray-400",
                !disabled && "text-gray-900"
              )}
            />

            {/* Clear button for right input */}
            {showRightClearButton && (
              <button
                type="button"
                onClick={handleClearRight}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
                tabIndex={-1}
              >
                <X className="w-3 h-3" />
              </button>
            )}

            {/* Character count indicator */}
            {rightMaxLength && (rightIsFocused || hasRightValue) && (
              <div className="absolute -bottom-5 right-0 text-xs text-gray-400">
                {(rightValue || "").length}/{rightMaxLength}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

FloatingCombinedInput.displayName = "FloatingCombinedInput";

export { FloatingCombinedInput };