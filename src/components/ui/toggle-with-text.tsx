import * as React from "react";
import { cn } from "./utils";

interface ToggleWithTextProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  checkedText?: string;
  uncheckedText?: string;
  className?: string;
  disabled?: boolean;
}

export const ToggleWithText = React.forwardRef<
  HTMLButtonElement,
  ToggleWithTextProps
>(
  (
    {
      checked,
      onCheckedChange,
      checkedText = "On",
      uncheckedText = "Off",
      className,
      disabled = false,
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "relative inline-flex h-8 items-center rounded-full transition-all duration-200 outline-none border",
          checked
            ? "bg-blue-500 border-blue-500 w-[5rem]"
            : "bg-gray-200 border-gray-200 w-[5.5rem]",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
      >
        {/* Text labels - positioned with spacing from toggle edge and vertically centered */}
        <span
          className={cn(
            "absolute left-[8px] top-1/2 -translate-y-1/2 transition-opacity duration-200 select-none pointer-events-none text-[11px] font-medium",
            checked
              ? "opacity-100 text-white"
              : "opacity-0"
          )}
        >
          {checkedText}
        </span>
        <span
          className={cn(
            "absolute right-[8px] top-1/2 -translate-y-1/2 transition-opacity duration-200 select-none pointer-events-none text-[11px] font-medium",
            !checked
              ? "opacity-100 text-gray-600"
              : "opacity-0"
          )}
        >
          {uncheckedText}
        </span>

        {/* Toggle circle */}
        <span
          className={cn(
            "inline-block h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-200",
            checked ? "translate-x-[3.25rem]" : "translate-x-[3px]"
          )}
        />
      </button>
    );
  }
);

ToggleWithText.displayName = "ToggleWithText";
