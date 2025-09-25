import { Clock, Plus, Trash2 } from 'lucide-react';
import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { Switch } from './switch';
import { cn } from './utils';

interface Timeslot {
  id: string;
  startTime: string;
  endTime: string;
}

interface DayHours {
  isOpen: boolean;
  timeslots: Timeslot[];
}

interface BreakHours {
  isEnabled: boolean;
  startTime: string;
  endTime: string;
}

interface WeeklyHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
  breakHours: BreakHours;
}

interface WeeklyHoursInputProps {
  value: WeeklyHours;
  onChange: (hours: WeeklyHours) => void;
  className?: string;
}

const dayLabels = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday'
};

const allDays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;

// Custom Time Picker Component with Blue Styling
interface CustomTimePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onTimeSelect: (time: string) => void;
  initialTime?: string;
  inputRef: React.RefObject<HTMLDivElement | null>;
}

const CustomTimePicker: React.FC<CustomTimePickerProps> = ({
  isOpen,
  onClose,
  onTimeSelect,
  initialTime = "09:00",
  inputRef
}) => {
  const [selectedHour, setSelectedHour] = useState(9);
  const [selectedMinute, setSelectedMinute] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>('AM');

  const hourScrollRef = useRef<HTMLDivElement>(null);
  const minuteScrollRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Generate hours (1-12) and minutes (00-59)
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  // This effect was previously used to calculate position when opened
  // The positioning is now handled directly in the inline styles
  useEffect(() => {
    // Removed position calculation as it's not being used
  }, [isOpen, inputRef]);

  // Set initial values from initialTime
  useEffect(() => {
    if (initialTime) {
      const [hours, mins] = initialTime.split(':').map(Number);
      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      const period = hours >= 12 ? 'PM' : 'AM';

      setSelectedHour(hour12);
      setSelectedMinute(mins);
      setSelectedPeriod(period);
    }
  }, [initialTime]);

  const scrollToSelectedItem = (containerRef: React.RefObject<HTMLDivElement | null>, itemIndex: number) => {
    if (containerRef.current) {
      const itemHeight = 32; // Height of each item
      const containerHeight = containerRef.current.clientHeight;
      const scrollTop = itemIndex * itemHeight - (containerHeight / 2) + (itemHeight / 2);
      containerRef.current.scrollTop = Math.max(0, scrollTop);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        scrollToSelectedItem(hourScrollRef, selectedHour - 1);
        scrollToSelectedItem(minuteScrollRef, selectedMinute);
      }, 50);
    }
  }, [isOpen, selectedHour, selectedMinute]);

  // Handle clicks outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node) &&
        inputRef.current && !inputRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      // Add a small delay to prevent immediate closing when opening
      const timeoutId = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
      }, 100);

      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen, onClose, inputRef]);

  const handleAutoApply = (hour: number, minute: number, period: 'AM' | 'PM') => {
    const hour24 = period === 'AM'
      ? (hour === 12 ? 0 : hour)
      : (hour === 12 ? 12 : hour + 12);

    const timeString = `${hour24.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    onTimeSelect(timeString);
  };

  if (!isOpen) return null;

  return (
    <div className="relative">
      <div
        ref={pickerRef}
        className="absolute z-50 p-4 bg-white border border-gray-200 shadow-2xl rounded-2xl"
        style={{
          top: 4,
          left: 0,
          right: 0,
          width: '100%'
        }}
      >
        {/* Header */}
        <div className="mb-4 text-center">
          <h3 className="text-sm font-medium text-gray-600">Select Time</h3>
        </div>

        {/* Time Selection */}
        <div className="space-y-4">
          {/* Hour and Minute Selectors */}
          <div className="flex items-center justify-center space-x-4">
            {/* Hour Selector */}
            <div className="flex flex-col items-center">
              <div className="mb-2 text-xs text-gray-500">Hour</div>
              <div
                ref={hourScrollRef}
                className="w-16 h-32 overflow-y-auto border rounded-lg scrollbar-hide bg-gray-50"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="py-12">
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      className={cn(
                        "h-8 flex items-center justify-center cursor-pointer text-sm transition-all duration-200",
                        selectedHour === hour
                          ? "bg-blue-500 text-white font-medium"
                          : "text-gray-700 hover:bg-blue-50"
                      )}
                      onClick={() => {
                        setSelectedHour(hour);
                        handleAutoApply(hour, selectedMinute, selectedPeriod);
                      }}
                    >
                      {hour.toString().padStart(2, '0')}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="mt-6 text-2xl font-semibold text-gray-400">:</div>

            {/* Minute Selector */}
            <div className="flex flex-col items-center">
              <div className="mb-2 text-xs text-gray-500">Min</div>
              <div
                ref={minuteScrollRef}
                className="w-16 h-32 overflow-y-auto border rounded-lg scrollbar-hide bg-gray-50"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="py-12">
                  {minutes.map((minute) => (
                    <div
                      key={minute}
                      className={cn(
                        "h-8 flex items-center justify-center cursor-pointer text-sm transition-all duration-200",
                        selectedMinute === minute
                          ? "bg-blue-500 text-white font-medium"
                          : "text-gray-700 hover:bg-blue-50"
                      )}
                      onClick={() => {
                        setSelectedMinute(minute);
                        handleAutoApply(selectedHour, minute, selectedPeriod);
                      }}
                    >
                      {minute.toString().padStart(2, '0')}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AM/PM Selector - Horizontal Layout Below */}
          <div className="flex flex-col items-center">
            <div className="mb-2 text-xs text-gray-500">Period</div>
            <div className="flex space-x-2">
              <button
                className={cn(
                  "w-12 h-8 rounded-md text-xs font-medium transition-all duration-200",
                  selectedPeriod === 'AM'
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-blue-50"
                )}
                onClick={() => {
                  setSelectedPeriod('AM');
                  handleAutoApply(selectedHour, selectedMinute, 'AM');
                }}
              >
                AM
              </button>
              <button
                className={cn(
                  "w-12 h-8 rounded-md text-xs font-medium transition-all duration-200",
                  selectedPeriod === 'PM'
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-blue-50"
                )}
                onClick={() => {
                  setSelectedPeriod('PM');
                  handleAutoApply(selectedHour, selectedMinute, 'PM');
                }}
              >
                PM
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Modern Time Picker Input Component
interface TimePickerInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const TimePickerInput = forwardRef<HTMLInputElement, TimePickerInputProps>(
  ({ label, value, onChange, className }, _ref) => {
    const [isFocused] = useState(false); // Keep for shouldFloat calculation but we don't need the setter
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);
    const inputContainerRef = useRef<HTMLDivElement>(null);

    const handleInputClick = () => {
      setShowTimePicker(true);
    };

    const handleTimeSelect = (timeValue: string) => {
      setHasValue(!!timeValue);
      onChange(timeValue);
    };

    const shouldFloat = isFocused || hasValue || !!value;

    const formatTimeDisplay = (timeValue: string) => {
      if (!timeValue) return '';
      const [hours, minutes] = timeValue.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
      return `${displayHour}:${minutes} ${ampm}`;
    };

    return (
      <div className="relative">
        <div className="relative" ref={inputContainerRef}>
          <div
            className={cn(
              "peer w-full h-11 rounded-lg border bg-white px-4 text-sm text-gray-900 transition-all duration-200 focus:outline-none cursor-pointer flex items-center justify-between",
              "border-gray-200 hover:border-blue-500 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20",
              showTimePicker && "border-blue-500 ring-2 ring-blue-500/20",
              className
            )}
            onClick={handleInputClick}
          >
            <span className={value ? "text-gray-900" : "text-transparent"}>
              {value ? formatTimeDisplay(value) : "placeholder"}
            </span>

            {/* Clock Icon with 50% opacity */}
            <Clock className="w-4 h-4 text-gray-400 opacity-50" />
          </div>

          <label
            className={cn(
              "absolute left-3 px-1 transition-all duration-200 pointer-events-none bg-white z-20",
              shouldFloat || showTimePicker
                ? "-top-2 text-sm font-medium text-blue-500"
                : "top-1/2 -translate-y-1/2 text-sm bg-transparent text-gray-500"
            )}
          >
            {label}
          </label>
        </div>

        {/* Custom Time Picker Dropdown */}
        <CustomTimePicker
          isOpen={showTimePicker}
          onClose={() => setShowTimePicker(false)}
          onTimeSelect={handleTimeSelect}
          initialTime={value}
          inputRef={inputContainerRef}
        />
      </div>
    );
  }
);

TimePickerInput.displayName = "TimePickerInput";

export function WeeklyHoursInput({ value, onChange, className = "" }: WeeklyHoursInputProps) {

  // Find the most recently configured day (enabled with custom times)
  const getMostRecentlyConfiguredDay = (): DayHours | null => {
    // Check days in order to find the last one that's enabled and potentially configured
    for (let i = allDays.length - 1; i >= 0; i--) {
      const day = allDays[i];
      const dayData = value[day];
      if (dayData.isOpen && dayData.timeslots.length > 0) {
        return dayData;
      }
    }
    return null;
  };

  // Generate unique ID for timeslots
  const generateTimeslotId = () => {
    return `timeslot_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const handleDayToggle = (day: keyof WeeklyHours, isOpen: boolean) => {
    // Don't process breakHours through this function
    if (day === 'breakHours') return;

    let updatedDayData: DayHours;

    if (isOpen && !value[day].isOpen) {
      const mostRecentDay = getMostRecentlyConfiguredDay();

      if (mostRecentDay && mostRecentDay.timeslots.length > 0) {
        // Copy timeslots from the most recently configured day
        updatedDayData = {
          isOpen: true,
          timeslots: mostRecentDay.timeslots.map(slot => ({
            id: generateTimeslotId(),
            startTime: slot.startTime,
            endTime: slot.endTime
          }))
        };
      } else {
        // First day being enabled - use default times (9AM-5PM)
        updatedDayData = {
          isOpen: true,
          timeslots: [{
            id: generateTimeslotId(),
            startTime: '09:00',
            endTime: '17:00'
          }]
        };
      }
    } else {
      // Just toggle the isOpen status, preserve existing timeslots
      updatedDayData = {
        ...value[day],
        isOpen: isOpen
      };
    }

    onChange({
      ...value,
      [day]: updatedDayData
    });
  };

  const handleTimeslotChange = (day: keyof WeeklyHours, timeslotId: string, field: 'startTime' | 'endTime', newValue: string) => {
    if (day === 'breakHours') return;

    const updatedTimeslots = value[day].timeslots.map(slot =>
      slot.id === timeslotId
        ? { ...slot, [field]: newValue }
        : slot
    );

    onChange({
      ...value,
      [day]: {
        ...value[day],
        timeslots: updatedTimeslots
      }
    });
  };

  const addTimeslot = (day: keyof WeeklyHours) => {
    if (day === 'breakHours') return;

    const existingTimeslots = value[day].timeslots;
    const newTimeslot: Timeslot = {
      id: generateTimeslotId(),
      startTime: '09:00',
      endTime: '17:00'
    };

    // If there are existing timeslots, try to set smart default times
    if (existingTimeslots.length > 0) {
      const lastTimeslot = existingTimeslots[existingTimeslots.length - 1];
      // Start the new timeslot 1 hour after the last one ends
      const [endHour, endMinute] = lastTimeslot.endTime.split(':').map(Number);
      let newStartHour = endHour + 1;

      // Handle day overflow
      if (newStartHour >= 24) {
        newStartHour = 8; // Reset to 8 AM next day
      }

      const newEndHour = Math.min(newStartHour + 8, 23); // Default 8-hour shift, max 11 PM

      newTimeslot.startTime = `${newStartHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`;
      newTimeslot.endTime = `${newEndHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`;
    }

    onChange({
      ...value,
      [day]: {
        ...value[day],
        timeslots: [...existingTimeslots, newTimeslot]
      }
    });
  };

  const removeTimeslot = (day: keyof WeeklyHours, timeslotId: string) => {
    if (day === 'breakHours') return;

    const updatedTimeslots = value[day].timeslots.filter(slot => slot.id !== timeslotId);

    onChange({
      ...value,
      [day]: {
        ...value[day],
        timeslots: updatedTimeslots
      }
    });
  };

  const handleBreakChange = (field: keyof BreakHours, newValue: boolean | string) => {
    let updatedBreak = {
      ...value.breakHours,
      [field]: newValue
    };

    // If enabling breaks for the first time, set default break time (12PM-1PM)
    if (field === 'isEnabled' && newValue === true && !value.breakHours.isEnabled) {
      updatedBreak = {
        isEnabled: true,
        startTime: '12:00',
        endTime: '13:00'
      };
    }

    onChange({
      ...value,
      breakHours: updatedBreak
    });
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {allDays.map(day => {
        const dayData = value[day];
        return (
          <div key={day} className="p-3 space-y-3 bg-white border rounded-lg">
            {/* Day Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Day Label */}
                <div className="flex-shrink-0 w-24">
                  <span className="text-sm font-medium text-gray-700">
                    {dayLabels[day]}
                  </span>
                </div>

                {/* Open/Closed Toggle */}
                <div className="flex items-center flex-shrink-0 space-x-2">
                  <span className="text-xs text-gray-500">
                    {dayData.isOpen ? 'Open' : 'Closed'}
                  </span>
                  <Switch
                    checked={dayData.isOpen}
                    onCheckedChange={(checked) => handleDayToggle(day, checked)}
                  />
                </div>
              </div>

              {/* Add Timeslot Button - Only shown when open */}
              {dayData.isOpen && (
                <button
                  onClick={() => addTimeslot(day)}
                  className="flex items-center px-2 py-1 space-x-1 text-xs text-blue-600 transition-colors rounded-md hover:text-blue-700 hover:bg-blue-50"
                  title="Add another time slot"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Slot</span>
                </button>
              )}
            </div>

            {/* Timeslots - Only shown when open */}
            {dayData.isOpen && (
              <div className="space-y-2 pl-28">
                {dayData.timeslots.map((timeslot) => (
                  <div key={timeslot.id} className="flex items-center space-x-3">
                    <div className="flex items-center flex-1 space-x-3">
                      <div className="flex-1">
                        <TimePickerInput
                          label="Start Time"
                          value={timeslot.startTime}
                          onChange={(value) => handleTimeslotChange(day, timeslot.id, 'startTime', value)}
                          className="w-full text-sm"
                        />
                      </div>
                      <span className="text-sm text-gray-400">to</span>
                      <div className="flex-1">
                        <TimePickerInput
                          label="End Time"
                          value={timeslot.endTime}
                          onChange={(value) => handleTimeslotChange(day, timeslot.id, 'endTime', value)}
                          className="w-full text-sm"
                        />
                      </div>
                    </div>

                    {/* Remove Timeslot Button - Only show if more than 1 timeslot */}
                    {dayData.timeslots.length > 1 && (
                      <button
                        onClick={() => removeTimeslot(day, timeslot.id)}
                        className="p-1 text-gray-400 transition-colors rounded hover:text-red-500 hover:bg-red-50"
                        title="Remove this time slot"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Closed indicator */}
            {!dayData.isOpen && (
              <div className="pl-28">
                <span className="text-sm italic text-gray-400">Closed all day</span>
              </div>
            )}
          </div>
        );
      })}

      {/* Time Break Configuration Card */}
      <div className="flex items-center p-3 space-x-4 bg-white border rounded-lg">
        {/* Break Label */}
        <div className="flex-shrink-0 w-24">
          <span className="text-sm font-medium text-gray-700">
            Time Break
          </span>
        </div>

        {/* Enabled/Disabled Toggle */}
        <div className="flex items-center flex-shrink-0 space-x-2">
          <span className="text-xs text-gray-500">
            {value.breakHours?.isEnabled ? 'Enabled' : 'Disabled'}
          </span>
          <Switch
            checked={value.breakHours?.isEnabled || false}
            onCheckedChange={(checked) => handleBreakChange('isEnabled', checked)}
          />
        </div>

        {/* Time Break Inputs - Only shown when enabled */}
        {value.breakHours?.isEnabled && (
          <div className="flex items-center flex-1 space-x-3">
            <div className="flex-1">
              <TimePickerInput
                label="Break Start"
                value={value.breakHours.startTime}
                onChange={(value) => handleBreakChange('startTime', value)}
                className="w-full text-sm"
              />
            </div>
            <span className="text-sm text-gray-400">to</span>
            <div className="flex-1">
              <TimePickerInput
                label="Break End"
                value={value.breakHours.endTime}
                onChange={(value) => handleBreakChange('endTime', value)}
                className="w-full text-sm"
              />
            </div>
          </div>
        )}

        {/* Disabled indicator */}
        {!value.breakHours?.isEnabled && (
          <div className="flex items-center flex-1">
            <span className="text-sm italic text-gray-400">No break time</span>
          </div>
        )}
      </div>
    </div>
  );
}

export type { BreakHours, DayHours, Timeslot, WeeklyHours };
