import { cn } from "./utils";

// Input styling utility function for text inputs
export const getInputStyling = (hasValue: boolean, hasError: boolean, showClearIcon: boolean = false) => {
  return cn(
    "h-12 pt-6 pb-2 transition-colors relative border outline-none",
    // Adjust padding for clear icon
    showClearIcon && hasValue ? "pr-10" : "",
    // Background and border based on value state
    hasValue 
      ? "bg-white border-blue-500" 
      : "bg-input-background border-gray-200",
    // Error state styling
    hasError 
      ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-0 focus-visible:outline-none" 
      : "focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-0 focus-visible:outline-none"
  );
};

// Clear icon styling utility function
export const getClearIconStyling = () => {
  return "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors w-4 h-4";
};

// Select/dropdown styling utility function
export const getSelectStyling = (hasValue: boolean, hasError: boolean) => {
  return cn(
    "h-12 pt-6 pb-2 transition-colors relative border outline-none",
    // Background and border based on value state
    hasValue 
      ? "bg-white border-blue-500" 
      : "bg-input-background border-gray-200",
    // Error state styling
    hasError 
      ? "border-red-500 focus:border-red-500 focus:ring-0 focus:outline-none" 
      : "focus:border-blue-500 focus:bg-white focus:ring-0 focus:outline-none"
  );
};

// Textarea styling utility function
export const getTextareaStyling = (hasValue: boolean, hasError: boolean, showClearIcon: boolean = false) => {
  return cn(
    "min-h-20 pt-6 pb-2 transition-colors relative resize-none border outline-none",
    // Adjust padding for clear icon
    showClearIcon && hasValue ? "pr-10" : "",
    // Background and border based on value state
    hasValue 
      ? "bg-white border-blue-500" 
      : "bg-input-background border-gray-200",
    // Error state styling
    hasError 
      ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-0 focus-visible:outline-none" 
      : "focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-0 focus-visible:outline-none"
  );
};

// Label styling utility function  
export const getLabelStyling = (hasValue: boolean, isFocused: boolean, hasError: boolean) => {
  return cn(
    "absolute left-3 transition-all duration-200 pointer-events-none",
    // Position and size based on state
    (hasValue || isFocused)
      ? "top-1.5 text-xs" 
      : "top-1/2 -translate-y-1/2 text-base",
    // Color based on state
    hasError 
      ? "text-red-500" 
      : (hasValue || isFocused)
        ? "text-blue-500"
        : "text-muted-foreground"
  );
};

// Label styling for textarea (different top position)
export const getTextareaLabelStyling = (hasValue: boolean, isFocused: boolean, hasError: boolean) => {
  return cn(
    "absolute left-3 transition-all duration-200 pointer-events-none",
    // Position and size based on state
    (hasValue || isFocused)
      ? "top-1.5 text-xs" 
      : "top-4 text-base",
    // Color based on state
    hasError 
      ? "text-red-500" 
      : (hasValue || isFocused)
        ? "text-blue-500"
        : "text-muted-foreground"
  );
};