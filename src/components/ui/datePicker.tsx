import { Calendar, ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface DateRange {
    startDate: Date | null;
    endDate: Date | null;
}

interface DateRangePickerProps {
    value?: DateRange;
    onChange?: (range: DateRange) => void;
    placeholder?: string;
    minDate?: Date;
    maxDate?: Date;
    disabled?: boolean;
    className?: string;
    error?: string;
    showPresets?: boolean;
    numberOfMonths?: 1 | 2;
    allowSingleDateSelect?: boolean;
    compactMode?: boolean;
    displayFormat?: string;
    popoverWidth?: string;
}

type PresetOption = {
    label: string;
    getValue: () => DateRange;
};

const DateRangePicker: React.FC<DateRangePickerProps> = ({
    value = { startDate: null, endDate: null },
    onChange,
    placeholder = "Select date range",
    minDate,
    maxDate,
    disabled = false,
    className = "",
    error,
    showPresets = true,
    numberOfMonths = 2,
    allowSingleDateSelect = false,
    compactMode = false,
    displayFormat,
    popoverWidth
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [internalValue, setInternalValue] = useState<DateRange>(value);
    const [currentMonth, setCurrentMonth] = useState(() => {
        const date = value.startDate || new Date();
        return new Date(date.getFullYear(), date.getMonth(), 1);
    });
    const [hoverDate, setHoverDate] = useState<Date | null>(null);

    // Determine the initial selection state based on the current value
    const getInitialSelectionState = (): 'start' | 'end' | 'complete' => {
        if (value.startDate && value.endDate) {
            return 'complete';
        } else if (value.startDate) {
            return 'end'; // We have a start date but need an end date
        } else {
            return 'start'; // We need to start fresh
        }
    };

    const [selectionState, setSelectionState] = useState<'start' | 'end' | 'complete'>(getInitialSelectionState());

    const dropdownRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const presetOptions: PresetOption[] = [
        {
            label: "Today",
            getValue: () => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return { startDate: today, endDate: today };
            }
        },
        {
            label: "Yesterday",
            getValue: () => {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                yesterday.setHours(0, 0, 0, 0);
                return { startDate: yesterday, endDate: yesterday };
            }
        },
        {
            label: "Last 7 days",
            getValue: () => {
                const end = new Date();
                end.setHours(23, 59, 59, 999);
                const start = new Date();
                start.setDate(start.getDate() - 6);
                start.setHours(0, 0, 0, 0);
                return { startDate: start, endDate: end };
            }
        },
        {
            label: "Last 30 days",
            getValue: () => {
                const end = new Date();
                end.setHours(23, 59, 59, 999);
                const start = new Date();
                start.setDate(start.getDate() - 29);
                start.setHours(0, 0, 0, 0);
                return { startDate: start, endDate: end };
            }
        },
        {
            label: "This month",
            getValue: () => {
                const now = new Date();
                const start = new Date(now.getFullYear(), now.getMonth(), 1);
                const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
                end.setHours(23, 59, 59, 999);
                return { startDate: start, endDate: end };
            }
        },
        {
            label: "Last month",
            getValue: () => {
                const now = new Date();
                const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                const end = new Date(now.getFullYear(), now.getMonth(), 0);
                end.setHours(23, 59, 59, 999);
                return { startDate: start, endDate: end };
            }
        }
    ];

    useEffect(() => {
        // Create a new object with consistent time values (midnight)
        const normalizedValue = { ...value };

        if (normalizedValue.startDate) {
            const startCopy = new Date(normalizedValue.startDate);
            startCopy.setHours(0, 0, 0, 0);
            normalizedValue.startDate = startCopy;
        }

        if (normalizedValue.endDate) {
            const endCopy = new Date(normalizedValue.endDate);
            endCopy.setHours(0, 0, 0, 0);
            normalizedValue.endDate = endCopy;
        }

        setInternalValue(normalizedValue);

        // Update selection state when value changes externally
        if (value.startDate && value.endDate) {
            setSelectionState('complete');
        } else if (value.startDate) {
            setSelectionState('end'); // We have a start date but need an end date
        } else {
            setSelectionState('start'); // We need to start fresh
        }

        // Update the current month to show the month containing the start date
        if (value.startDate) {
            setCurrentMonth(new Date(value.startDate.getFullYear(), value.startDate.getMonth(), 1));
        }
    }, [value]);

    // We no longer need this since we're not using keyboard navigation
    // Removed: const [focusedDate, setFocusedDate] = useState<Date | null>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node) &&
                !triggerRef.current?.contains(event.target as Node)
            ) {
                setIsOpen(false);
                setHoverDate(null);
                // We don't reset the selection state when closing
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isOpen) {
                setIsOpen(false);
                setHoverDate(null);
                // We don't reset the selection state when closing
                triggerRef.current?.focus();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
            return () => {
                document.removeEventListener('mousedown', handleClickOutside);
                document.removeEventListener('keydown', handleEscape);
            };
        }
    }, [isOpen]);

    const formatDate = useCallback((date: Date | null, isHeader: boolean = false): string => {
        if (!date) return '';

        try {
            if (displayFormat) {
                // Custom format parsing for better control
                const options: Intl.DateTimeFormatOptions = {};
                if (displayFormat.includes('MMM') && !displayFormat.includes('MMMM')) options.month = 'short';
                if (displayFormat.includes('MMMM')) options.month = 'long';
                if (displayFormat.includes('dd')) options.day = '2-digit';
                else if (displayFormat.includes('d')) options.day = 'numeric';
                if (displayFormat.includes('yyyy')) options.year = 'numeric';
                else if (displayFormat.includes('yy')) options.year = '2-digit';

                // Determine if year should be included in the compact mode
                if (compactMode && !displayFormat.includes('y') && !isHeader) {
                    // For compact mode, we might want to omit the year
                    delete options.year;
                }

                return date.toLocaleDateString('en-US', options);
            }

            // For header display in compact mode - make it more descriptive
            if (isHeader && compactMode) {
                return date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                });
            }

            // Default format with conditional year display in compact mode
            return date.toLocaleDateString('en-US', {
                year: compactMode && !isHeader ? undefined : 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } catch (error) {
            // Fallback formatting in case of any issues
            return date.toLocaleDateString();
        }
    }, [displayFormat, compactMode]); const isDateInRange = useCallback((date: Date): boolean => {
        if (minDate && date < minDate) return false;
        if (maxDate && date > maxDate) return false;
        return true;
    }, [minDate, maxDate]);

    const isSameDay = useCallback((date1: Date, date2: Date): boolean => {
        return (
            date1.getFullYear() === date2.getFullYear() &&
            date1.getMonth() === date2.getMonth() &&
            date1.getDate() === date2.getDate()
        );
    }, []);

    const isDateInSelectedRange = useCallback((date: Date): boolean => {
        if (!internalValue.startDate || !internalValue.endDate) return false;
        return date >= internalValue.startDate && date <= internalValue.endDate;
    }, [internalValue]);

    const isDateInHoverRange = useCallback((date: Date): boolean => {
        // Only show hover range effect when we have a start date, a hover date,
        // and we're in the process of selecting an end date (selectionState === 'end')
        if (!internalValue.startDate || !hoverDate || selectionState !== 'end') return false;

        const start = internalValue.startDate;
        const end = hoverDate;

        // Create range between start date and hover date
        if (start.getTime() === end.getTime()) return false; // Don't show range for same date

        if (start <= end) {
            return date > start && date < end;
        } else {
            return date > end && date < start;
        }
    }, [internalValue.startDate, hoverDate, selectionState]);

    const isDateHoverStart = useCallback((date: Date): boolean => {
        if (!internalValue.startDate || !hoverDate || selectionState !== 'end') return false;

        const start = internalValue.startDate;
        const end = hoverDate;

        if (start <= end) {
            return isSameDay(date, start);
        } else {
            return isSameDay(date, end);
        }
    }, [internalValue.startDate, hoverDate, selectionState, isSameDay]);

    const isDateHoverEnd = useCallback((date: Date): boolean => {
        if (!internalValue.startDate || !hoverDate || selectionState !== 'end') return false;

        const start = internalValue.startDate;
        const end = hoverDate;

        if (start <= end) {
            return isSameDay(date, end);
        } else {
            return isSameDay(date, start);
        }
    }, [internalValue.startDate, hoverDate, selectionState, isSameDay]);

    const handleDateClick = useCallback((date: Date) => {
        if (!isDateInRange(date)) return;

        let newRange = { ...internalValue };
        let shouldClose = false;

        // First click - set start date 
        // This happens when:
        // 1. We're in 'start' state (either fresh or reopened with complete selection)
        // 2. We don't have any dates selected
        if (selectionState === 'start' || (!internalValue.startDate && !internalValue.endDate)) {
            // When selecting the first date, we only set the start date and clear any previous end date
            newRange = { startDate: date, endDate: null };
            setSelectionState('end');

            // Only close if single date selection is explicitly requested
            if (allowSingleDateSelect) {
                newRange.endDate = date;  // Set same date as end date for single select
                setSelectionState('complete');
                shouldClose = true;
            }
        }
        // Second click - set end date
        else if (selectionState === 'end' || internalValue.startDate) {
            // When the start date is already set
            if (date < internalValue.startDate!) {
                // If clicking an earlier date, swap them
                newRange = { startDate: date, endDate: internalValue.startDate };
            } else {
                // Normal case - second date is after first date
                newRange = { startDate: internalValue.startDate, endDate: date };
            }
            setSelectionState('complete');
            // Close dialog when range is complete
            shouldClose = true;
        }

        // Create deep copies of dates to ensure consistent time values (set to midnight)
        if (newRange.startDate) {
            const startCopy = new Date(newRange.startDate);
            startCopy.setHours(0, 0, 0, 0);
            newRange.startDate = startCopy;
        }

        if (newRange.endDate) {
            const endCopy = new Date(newRange.endDate);
            endCopy.setHours(0, 0, 0, 0);
            newRange.endDate = endCopy;
        }

        setInternalValue(newRange);
        onChange?.(newRange);
        setHoverDate(null);

        // Auto-close the picker when a complete selection is made
        if (shouldClose) {
            setIsOpen(false);
        }
    }, [internalValue, selectionState, isDateInRange, onChange, allowSingleDateSelect]); const handlePresetSelect = useCallback((preset: PresetOption) => {
        const newRange = preset.getValue();

        // Ensure consistent time values by standardizing dates to midnight
        if (newRange.startDate) {
            newRange.startDate.setHours(0, 0, 0, 0);
        }

        if (newRange.endDate) {
            newRange.endDate.setHours(0, 0, 0, 0);
        }

        setInternalValue(newRange);
        onChange?.(newRange);
        setSelectionState('complete');
        setIsOpen(false);
    }, [onChange]);

    const handleClear = useCallback(() => {
        const clearedRange = { startDate: null, endDate: null };
        setInternalValue(clearedRange);
        onChange?.(clearedRange);
        // When explicitly clearing, we do want to reset to 'start' state
        setSelectionState('start');
    }, [onChange]);

    const navigateMonth = useCallback((direction: 'prev' | 'next') => {
        setCurrentMonth(prev => {
            const newMonth = new Date(prev);
            if (direction === 'prev') {
                newMonth.setMonth(newMonth.getMonth() - 1);
            } else {
                newMonth.setMonth(newMonth.getMonth() + 1);
            }
            return newMonth;
        });
    }, []);

    const getCalendarDays = useCallback((monthDate: Date) => {
        const year = monthDate.getFullYear();
        const month = monthDate.getMonth();

        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);
        const firstDayOfWeek = firstDayOfMonth.getDay();

        const days: (Date | null)[] = [];

        // Empty cells for days before the first day of the month
        for (let i = 0; i < firstDayOfWeek; i++) {
            days.push(null);
        }

        // Current month's days only
        for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    }, []);

    const renderCalendar = useCallback((monthDate: Date, _isSecondMonth = false) => {
        const days = getCalendarDays(monthDate);
        const monthYear = monthDate.toLocaleDateString('en-US', {
            month: compactMode ? 'short' : 'long',
            year: 'numeric'
        });

        return (
            <div className={`${compactMode ? 'p-2' : 'p-4'}`}>
                <div className={`flex items-center justify-between ${compactMode ? 'mb-2' : 'mb-4'}`}>
                    <button
                        type="button"
                        onClick={() => navigateMonth('prev')}
                        className={`${compactMode ? 'p-1' : 'p-2'} transition-colors rounded-lg hover:bg-gray-100 border border-gray-200 shadow-sm`}
                        aria-label="Previous month"
                    >
                        <ChevronLeft className={`${compactMode ? 'w-3 h-3' : 'w-4 h-4'} text-blue-600`} />
                    </button>

                    <h3 className={`${compactMode ? 'text-sm' : 'font-semibold'} text-gray-900 flex-1 text-center`}>
                        {monthYear}
                    </h3>

                    <button
                        type="button"
                        onClick={() => navigateMonth('next')}
                        className={`${compactMode ? 'p-1' : 'p-2'} transition-colors rounded-lg hover:bg-gray-100 border border-gray-200 shadow-sm`}
                        aria-label="Next month"
                    >
                        <ChevronRight className={`${compactMode ? 'w-3 h-3' : 'w-4 h-4'} text-blue-600`} />
                    </button>
                </div>

                <div className={`grid grid-cols-7 ${compactMode ? 'gap-0' : 'gap-1'} mb-2`}>
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                        <div
                            key={day}
                            className={`flex items-center justify-center ${compactMode ? 'h-6 text-[10px]' : 'h-8 text-xs'} font-medium text-gray-500`}
                        >
                            {compactMode ? day.charAt(0) : day}
                        </div>
                    ))}
                </div>

                <div className={`grid grid-cols-7 ${compactMode ? 'gap-0' : 'gap-1'}`}>
                    {days.map((day, index) => {
                        if (!day) {
                            // Empty cell for days not in current month
                            return <div key={index} className={`${compactMode ? 'w-6 h-6' : 'w-8 h-8'}`} />;
                        }

                        const isToday = isSameDay(day, new Date());
                        const isSelected = (internalValue.startDate && isSameDay(day, internalValue.startDate)) ||
                            (internalValue.endDate && isSameDay(day, internalValue.endDate));
                        const isInRange = isDateInSelectedRange(day);
                        const isInHoverRange = isDateInHoverRange(day);
                        const isHoverStart = isDateHoverStart(day);
                        const isHoverEnd = isDateHoverEnd(day);
                        const isDisabled = !isDateInRange(day);
                        const isStartDate = internalValue.startDate && isSameDay(day, internalValue.startDate);
                        const isEndDate = internalValue.endDate && isSameDay(day, internalValue.endDate);

                        // Enhanced hover styling
                        const isHovering = isInHoverRange || isHoverStart || isHoverEnd;
                        const showHoverEffect = internalValue.startDate && !internalValue.endDate && hoverDate;

                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => handleDateClick(day)}
                                onMouseEnter={() => setHoverDate(day)}
                                onMouseLeave={() => setHoverDate(null)}
                                onFocus={() => setHoverDate(day)}
                                disabled={isDisabled}
                                className={`
                  ${compactMode ? 'h-6 w-6 text-xs rounded-md' : 'h-8 w-8 text-sm rounded-lg'} transition-all duration-150 relative
                  ${isDisabled
                                        ? 'text-gray-300 cursor-not-allowed'
                                        : 'text-gray-900 hover:bg-blue-50'
                                    }
                  ${isToday && !isSelected && !isHovering ? 'ring-1 ring-blue-500 font-semibold' : ''}
                  ${isSelected
                                        ? 'bg-blue-600 text-white hover:bg-blue-700 z-10 font-semibold'
                                        : isHovering && showHoverEffect
                                            ? isHoverStart || isHoverEnd
                                                ? 'bg-blue-500 text-white font-semibold'
                                                : 'bg-blue-200 text-blue-900'
                                            : isInRange
                                                ? 'bg-blue-100 text-blue-900'
                                                : ''
                                    }
                  ${(isStartDate && internalValue.endDate && internalValue.startDate && !isSameDay(internalValue.startDate, internalValue.endDate)) ||
                                        (isHoverStart && showHoverEffect)
                                        ? 'rounded-r-none'
                                        : ''
                                    }
                  ${(isEndDate && internalValue.startDate && internalValue.endDate && !isSameDay(internalValue.startDate, internalValue.endDate)) ||
                                        (isHoverEnd && showHoverEffect)
                                        ? 'rounded-l-none'
                                        : ''
                                    }
                  ${((isInRange && !isSelected && !isStartDate && !isEndDate) ||
                                        (isInHoverRange && showHoverEffect))
                                        ? 'rounded-none'
                                        : ''
                                    }
                `}
                                aria-label={`Select ${day.toLocaleDateString()}`}
                            >
                                {isToday && !isSelected && !isInRange && !isHovering ?
                                    <span className="inline-flex items-center justify-center w-full h-full rounded-full bg-blue-50">{day.getDate()}</span> :
                                    day.getDate()}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }, [
        getCalendarDays,
        navigateMonth,
        handleDateClick,
        internalValue,
        isDateInSelectedRange,
        isDateInHoverRange,
        isDateHoverStart,
        isDateHoverEnd,
        isDateInRange,
        isSameDay,
        numberOfMonths,
        hoverDate
    ]);

    const getDisplayText = (): string => {
        if (!internalValue.startDate && !internalValue.endDate) {
            return placeholder;
        }

        if (compactMode) {
            if (internalValue.startDate && internalValue.endDate) {
                if (isSameDay(internalValue.startDate, internalValue.endDate)) {
                    return formatDate(internalValue.startDate);
                }
                // Format for compact mode with better readability
                const startFormatted = formatDate(internalValue.startDate);
                const endFormatted = formatDate(internalValue.endDate);

                // Calculate days between for display - adding 1 to include both start and end dates
                // Create copies of dates and set them to start/end of day to ensure accurate calculation
                const start = new Date(internalValue.startDate);
                start.setHours(0, 0, 0, 0);
                const end = new Date(internalValue.endDate);
                end.setHours(23, 59, 59, 999);

                // Calculate the difference in days and add 1 to include both start and end dates
                const daysBetween = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                if (daysBetween <= 31) {
                    return `${startFormatted} - ${endFormatted} (${daysBetween} days)`;
                }
                return `${startFormatted} - ${endFormatted}`;
            }
            if (internalValue.startDate) {
                return selectionState === 'end'
                    ? `From ${formatDate(internalValue.startDate)}... Select end date`
                    : `From: ${formatDate(internalValue.startDate)}`;
            }
            return `Until: ${formatDate(internalValue.endDate)}`;
        } else {
            if (internalValue.startDate && internalValue.endDate) {
                if (isSameDay(internalValue.startDate, internalValue.endDate)) {
                    return formatDate(internalValue.startDate);
                }
                // Calculate days between for display - using same calculation method as in compact mode
                const start = new Date(internalValue.startDate);
                start.setHours(0, 0, 0, 0);
                const end = new Date(internalValue.endDate);
                end.setHours(23, 59, 59, 999);

                // Calculate the difference in days and add 1 to include both start and end dates
                const daysBetween = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                if (daysBetween <= 31) {
                    return `${formatDate(internalValue.startDate)} - ${formatDate(internalValue.endDate)} (${daysBetween} days)`;
                }
                return `${formatDate(internalValue.startDate)} - ${formatDate(internalValue.endDate)}`;
            }
            if (internalValue.startDate) {
                return selectionState === 'end'
                    ? `From ${formatDate(internalValue.startDate)}... Select end date`
                    : `From ${formatDate(internalValue.startDate)}`;
            }
            return `Until ${formatDate(internalValue.endDate)}`;
        }
    };

    const hasValue = internalValue.startDate || internalValue.endDate;
    const secondMonth = useMemo(() => {
        if (numberOfMonths === 1 && !compactMode) return null;
        const nextMonth = new Date(currentMonth);
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        return nextMonth;
    }, [currentMonth, numberOfMonths, compactMode]);

    return (
        <div className={`relative ${className}`}>
            <button
                ref={triggerRef}
                type="button"
                onClick={() => {
                    if (!disabled) {
                        // When opening the picker, if we already have a complete date range,
                        // reset to select a new start date for easier re-selection
                        if (!isOpen && internalValue.startDate && internalValue.endDate) {
                            setSelectionState('start');
                        }
                        setIsOpen(!isOpen);
                    }
                }}
                disabled={disabled}
                className={`
          w-full flex items-center justify-between bg-white border rounded-md
          text-left transition-all duration-200 h-9 px-3 py-2
          ${disabled
                        ? 'bg-gray-50 text-gray-400 cursor-not-allowed border-gray-200'
                        : 'hover:bg-gray-50 border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500'
                    }
          ${error
                        ? 'border-red-300 focus:ring-red-500'
                        : ''
                    }
          ${isOpen && !disabled ? 'border-blue-500 ring-1 ring-blue-500' : ''}
          ${className}
        `}
                aria-expanded={isOpen}
                aria-haspopup="true"
                aria-label="Date range picker"
            >
                <div className="flex items-center flex-1 min-w-0">
                    {!compactMode && <Calendar className="flex-shrink-0 w-4 h-4 mr-2 text-gray-500" />}
                    <span className={`truncate text-sm ${hasValue ? 'text-gray-900' : 'text-gray-500'}`}>
                        {getDisplayText()}
                    </span>
                </div>
                <div className="flex items-center">
                    {hasValue && !disabled && (
                        <div
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClear();
                            }}
                            className="p-1 mr-1 transition-colors rounded-full cursor-pointer hover:bg-gray-100"
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleClear();
                                }
                            }}
                            aria-label="Clear date range"
                        >
                            <X className="w-3 h-3 text-gray-500" />
                        </div>
                    )}
                    <ChevronDown
                        className={`w-4 h-4 text-gray-500 opacity-70 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                            }`}
                    />
                </div>
            </button>

            {error && (
                <p className="mt-1 text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}

            {isOpen && (
                <div
                    ref={dropdownRef}
                    className={`
            absolute z-50 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl
            ${popoverWidth ? popoverWidth : compactMode ? 'w-full' : numberOfMonths === 2 ? 'w-auto' : 'w-full min-w-[320px]'}
          `}
                    role="dialog"
                    aria-label="Date range picker calendar"
                >
                    {compactMode ? (
                        // Compact mode layout - three partitions horizontally
                        <div className="flex">
                            {/* Left partition - Quick select */}
                            {showPresets && (
                                <div className="w-1/4 p-3 border-r border-gray-200">
                                    <h3 className="mb-2 text-xs font-medium text-gray-900">Quick Select</h3>
                                    <div className="space-y-1">
                                        {presetOptions.map((preset) => (
                                            <button
                                                key={preset.label}
                                                type="button"
                                                onClick={() => handlePresetSelect(preset)}
                                                className="w-full px-2 py-1 text-xs text-left text-gray-700 transition-colors rounded-md hover:bg-gray-100"
                                            >
                                                {preset.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Middle partition - Start date */}
                            <div className="w-[37.5%] border-r border-gray-200">
                                <div className={`p-2 border-b border-gray-200 ${selectionState === 'start' ? 'bg-blue-50' : ''}`}>
                                    <h3 className="text-xs font-medium text-center text-gray-900">
                                        {selectionState === 'start' && <span className="text-blue-600">Select → </span>}
                                        {internalValue.startDate
                                            ? formatDate(internalValue.startDate, true)
                                            : 'Start Date'}
                                    </h3>
                                </div>
                                {renderCalendar(currentMonth)}
                            </div>

                            {/* Right partition - End date */}
                            <div className="w-[37.5%]">
                                <div className={`p-2 border-b border-gray-200 ${selectionState === 'end' ? 'bg-blue-50' : ''}`}>
                                    <h3 className="text-xs font-medium text-center text-gray-900">
                                        {selectionState === 'end' && <span className="text-blue-600">Select → </span>}
                                        {internalValue.endDate
                                            ? formatDate(internalValue.endDate, true)
                                            : 'End Date'}
                                    </h3>
                                </div>
                                {renderCalendar(secondMonth || new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1), true)}
                            </div>
                        </div>
                    ) : (
                        // Standard layout
                        <div className={`flex ${numberOfMonths === 2 ? '' : 'flex-col'}`}>
                            {showPresets && (
                                <div className={`p-4 border-r border-gray-200 ${numberOfMonths === 2 ? 'w-48' : 'border-r-0 border-b'}`}>
                                    <h3 className="mb-3 text-sm font-medium text-gray-900">Quick Select</h3>
                                    <div className="space-y-1">
                                        {presetOptions.map((preset) => (
                                            <button
                                                key={preset.label}
                                                type="button"
                                                onClick={() => handlePresetSelect(preset)}
                                                className="w-full px-3 py-2 text-sm text-left text-gray-700 transition-colors rounded-md hover:bg-gray-100"
                                            >
                                                {preset.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className={`flex ${numberOfMonths === 2 ? '' : 'flex-col'}`}>
                                {renderCalendar(currentMonth)}
                                {secondMonth && renderCalendar(secondMonth, true)}
                            </div>
                        </div>
                    )}

                    <div className={`flex items-center justify-center ${compactMode ? 'px-3 py-2' : 'px-4 py-3'} border-t rounded-b-lg bg-gray-50`}>
                        <div className="flex items-center gap-2">
                            {hasValue && (
                                <button
                                    type="button"
                                    onClick={handleClear}
                                    className={`${compactMode ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-xs'} text-red-600 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 transition-colors`}
                                >
                                    Clear
                                </button>
                            )}
                            <div className={`${compactMode ? 'text-xs' : 'text-sm'} text-gray-600`}>
                                {selectionState === 'start'
                                    ? internalValue.startDate && internalValue.endDate
                                        ? <span className="font-medium text-blue-600">Select new start date</span>
                                        : 'Select start date'
                                    : selectionState === 'end'
                                        ? <span className="font-medium text-blue-600">Now select end date</span>
                                        : hasValue
                                            ? `${internalValue.startDate && internalValue.endDate && !isSameDay(internalValue.startDate, internalValue.endDate)
                                                ? Math.ceil((internalValue.endDate.getTime() - internalValue.startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1
                                                : 1
                                            } day${internalValue.startDate && internalValue.endDate && !isSameDay(internalValue.startDate, internalValue.endDate) ? 's' : ''} selected`
                                            : 'No dates selected'
                                }
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};



export { DateRangePicker };
export default DateRangePicker;