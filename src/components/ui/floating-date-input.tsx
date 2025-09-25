import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { forwardRef, useEffect, useRef, useState } from "react";
import { cn } from "./utils";

export interface FloatingDateInputProps {
  label: string;
  error?: boolean;
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  max?: string;
  min?: string;
  className?: string;
  required?: boolean;
}

const FloatingDateInput = forwardRef<HTMLDivElement, FloatingDateInputProps>(
  ({ className, label, error, disabled, value, onChange, max, min, required = false, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);
    const [isTouched, setIsTouched] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [showMonthPicker, setShowMonthPicker] = useState(false);
    const [showYearPicker, setShowYearPicker] = useState(false);

    const inputRef = useRef<HTMLDivElement>(null);
    const calendarRef = useRef<HTMLDivElement>(null);

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

    useEffect(() => {
      setHasValue(!!value);
      if (value) {
        const date = new Date(value);
        setSelectedDate(date);
        setCurrentMonth(date.getMonth());
        setCurrentYear(date.getFullYear());
      }
    }, [value]);

    // Handle clicks outside calendar to close
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (calendarRef.current && !calendarRef.current.contains(event.target as Node) &&
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        const timeoutId = setTimeout(() => {
          document.addEventListener('mousedown', handleClickOutside);
        }, 100);

        return () => {
          clearTimeout(timeoutId);
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }
    }, [isOpen]);

    const navigateMonth = (direction: 'prev' | 'next') => {
      if (direction === 'prev') {
        if (currentMonth === 0) {
          setCurrentMonth(11);
          setCurrentYear(currentYear - 1);
        } else {
          setCurrentMonth(currentMonth - 1);
        }
      } else {
        if (currentMonth === 11) {
          setCurrentMonth(0);
          setCurrentYear(currentYear + 1);
        } else {
          setCurrentMonth(currentMonth + 1);
        }
      }
      setShowMonthPicker(false);
      setShowYearPicker(false);
    };

    const handleMonthSelect = (monthIndex: number) => {
      setCurrentMonth(monthIndex);
      setShowMonthPicker(false);
    };

    const handleYearSelect = (year: number) => {
      setCurrentYear(year);
      setShowYearPicker(false);
    };

    const handleDateClick = (date: Date) => {
      setSelectedDate(date);
      const dateString = date.toISOString().split('T')[0];
      onChange?.(dateString);
      setHasValue(true);
      setIsOpen(false);
      setIsTouched(true);
    };

    const handleClick = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
        if (!isOpen) {
          setIsFocused(true);
        }
      }
    };

    const isDateDisabled = (date: Date) => {
      const maxDate = max ? new Date(max) : null;
      const minDate = min ? new Date(min) : null;

      if (maxDate && date > maxDate) return true;
      if (minDate && date < minDate) return true;
      return false;
    };

    const renderCalendar = () => {
      const firstDay = new Date(currentYear, currentMonth, 1);
      // @ts-ignore
      const lastDay = new Date(currentYear, currentMonth + 1, 0);
      const startDate = new Date(firstDay);
      startDate.setDate(startDate.getDate() - firstDay.getDay());

      const days = [];
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);

        const isCurrentMonth = date.getMonth() === currentMonth;
        const isToday = date.getTime() === today.getTime();
        const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
        const isDisabled = isDateDisabled(date);

        days.push(
          <button
            key={i}
            onClick={() => !isDisabled && handleDateClick(date)}
            disabled={isDisabled}
            className={cn(
              "w-8 h-8 text-sm rounded-lg transition-colors",
              !isCurrentMonth && "text-gray-300",
              isCurrentMonth && !isSelected && !isToday && "text-gray-700 hover:bg-gray-100",
              isToday && !isSelected && "bg-blue-100 text-blue-700 font-medium",
              isSelected && "bg-blue-500 text-white font-medium",
              isDisabled && "opacity-50 cursor-not-allowed",
              !isDisabled && "cursor-pointer"
            )}
          >
            {date.getDate()}
          </button>
        );
      }

      return days;
    };

    const shouldFloat = isFocused || hasValue || isOpen;
    const shouldShowError = error && isTouched && !isOpen;

    // Format date for display (DD/MM/YYYY format as specified in guidelines)
    const getDisplayValue = () => {
      if (!value) return "";
      const date = new Date(value);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
    };

    return (
      <div className="relative" ref={ref}>
        <div ref={inputRef}>
          <button
            type="button"
            disabled={disabled}
            onClick={handleClick}
            className={cn(
              // Match FloatingInput height exactly: py-3 + border + text-sm = 44px total
              "w-full flex items-center justify-between px-4 py-3 h-11 text-sm text-left font-normal border rounded-lg bg-white transition-all duration-200",
              shouldShowError
                ? (isOpen ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-red-500 hover:border-red-600")
                : (isOpen ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-gray-200 hover:border-gray-300"),
              !hasValue && "text-gray-400",
              hasValue && "text-gray-900",
              disabled && "bg-gray-50 cursor-not-allowed border-gray-200 text-gray-400",
              !disabled && "cursor-pointer hover:border-gray-300",
              className
            )}
            {...props}
          >
            <span className="flex-1 text-left truncate">
              {hasValue ? getDisplayValue() : ""}
            </span>
            <Calendar className="flex-shrink-0 w-4 h-4 ml-2 text-gray-400" />
          </button>
        </div>

        {/* Custom Calendar Picker */}
        {isOpen && (
          <div
            ref={calendarRef}
            className="absolute left-0 z-50 w-full max-w-sm p-6 mt-2 bg-white border shadow-xl top-full rounded-2xl"
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 transition-colors rounded-full hover:bg-gray-100"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setShowMonthPicker(!showMonthPicker);
                    setShowYearPicker(false); // Close year picker when opening month picker
                  }}
                  className="font-medium text-gray-900 transition-colors hover:text-blue-600"
                >
                  {monthNames[currentMonth]}
                </button>

                <button
                  onClick={() => {
                    setShowYearPicker(!showYearPicker);
                    setShowMonthPicker(false); // Close month picker when opening year picker
                  }}
                  className="font-medium text-gray-900 transition-colors hover:text-blue-600"
                >
                  {currentYear}
                </button>
              </div>

              <button
                onClick={() => navigateMonth('next')}
                className="p-2 transition-colors rounded-full hover:bg-gray-100"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Month Picker */}
            {showMonthPicker && (
              <div className="p-4 mb-4 rounded-lg bg-gray-50">
                <div className="grid grid-cols-3 gap-2">
                  {monthNames.map((month, index) => (
                    <button
                      key={index}
                      onClick={() => handleMonthSelect(index)}
                      className={`p-2 text-sm rounded transition-colors ${index === currentMonth
                        ? 'bg-blue-500 text-white'
                        : 'hover:bg-gray-200 text-gray-700'
                        }`}
                    >
                      {month}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Year Picker */}
            {showYearPicker && (
              <div className="p-4 mb-4 overflow-y-auto rounded-lg bg-gray-50 max-h-48 scrollbar-hide">
                <div className="grid grid-cols-4 gap-2">
                  {Array.from({ length: 20 }, (_, i) => currentYear - 10 + i).map(year => (
                    <button
                      key={year}
                      onClick={() => handleYearSelect(year)}
                      className={`p-2 text-sm rounded transition-colors ${year === currentYear
                        ? 'bg-blue-500 text-white'
                        : 'hover:bg-gray-200 text-gray-700'
                        }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Week Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {dayNames.map((day, index) => (
                <div key={index} className="py-2 text-sm font-medium text-center text-gray-500">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {renderCalendar()}
            </div>
          </div>
        )}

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
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      </div>
    );
  }
);

FloatingDateInput.displayName = "FloatingDateInput";

export { FloatingDateInput };
