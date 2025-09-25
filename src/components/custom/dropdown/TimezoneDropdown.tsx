import React, { useState, useMemo, useCallback } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../ui/select";
import { Search } from 'lucide-react';

// Memoize the timezones array to prevent recreation on every render
const timezones = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'Eastern Time (US & Canada)' },
    { value: 'America/Chicago', label: 'Central Time (US & Canada)' },
    { value: 'America/Denver', label: 'Mountain Time (US & Canada)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (US & Canada)' },
    { value: 'America/Anchorage', label: 'Alaska Time' },
    { value: 'Pacific/Honolulu', label: 'Hawaii Time' },
    { value: 'Europe/London', label: 'Greenwich Mean Time (London)' },
    { value: 'Europe/Paris', label: 'Central European Time (Paris)' },
    { value: 'Europe/Berlin', label: 'Central European Time (Berlin)' },
    { value: 'Europe/Rome', label: 'Central European Time (Rome)' },
    { value: 'Europe/Madrid', label: 'Central European Time (Madrid)' },
    { value: 'Europe/Amsterdam', label: 'Central European Time (Amsterdam)' },
    { value: 'Europe/Stockholm', label: 'Central European Time (Stockholm)' },
    { value: 'Europe/Zurich', label: 'Central European Time (Zurich)' },
    { value: 'Europe/Vienna', label: 'Central European Time (Vienna)' },
    { value: 'Europe/Prague', label: 'Central European Time (Prague)' },
    { value: 'Europe/Warsaw', label: 'Central European Time (Warsaw)' },
    { value: 'Europe/Budapest', label: 'Central European Time (Budapest)' },
    { value: 'Europe/Athens', label: 'Eastern European Time (Athens)' },
    { value: 'Europe/Helsinki', label: 'Eastern European Time (Helsinki)' },
    { value: 'Europe/Istanbul', label: 'Turkey Time (Istanbul)' },
    { value: 'Europe/Moscow', label: 'Moscow Time' },
    { value: 'Asia/Dubai', label: 'Gulf Standard Time (Dubai)' },
    { value: 'Asia/Karachi', label: 'Pakistan Standard Time (Karachi)' },
    { value: 'Asia/Kolkata', label: 'India Standard Time (Kolkata)' },
    { value: 'Asia/Dhaka', label: 'Bangladesh Standard Time (Dhaka)' },
    { value: 'Asia/Bangkok', label: 'Indochina Time (Bangkok)' },
    { value: 'Asia/Jakarta', label: 'Western Indonesian Time (Jakarta)' },
    { value: 'Asia/Singapore', label: 'Singapore Standard Time' },
    { value: 'Asia/Manila', label: 'Philippine Time (Manila)' },
    { value: 'Asia/Hong_Kong', label: 'Hong Kong Time' },
    { value: 'Asia/Shanghai', label: 'China Standard Time (Shanghai)' },
    { value: 'Asia/Taipei', label: 'Taipei Time' },
    { value: 'Asia/Seoul', label: 'Korea Standard Time (Seoul)' },
    { value: 'Asia/Tokyo', label: 'Japan Standard Time (Tokyo)' },
    { value: 'Australia/Perth', label: 'Australian Western Time (Perth)' },
    { value: 'Australia/Adelaide', label: 'Australian Central Time (Adelaide)' },
    { value: 'Australia/Darwin', label: 'Australian Central Time (Darwin)' },
    { value: 'Australia/Brisbane', label: 'Australian Eastern Time (Brisbane)' },
    { value: 'Australia/Sydney', label: 'Australian Eastern Time (Sydney)' },
    { value: 'Australia/Melbourne', label: 'Australian Eastern Time (Melbourne)' },
    { value: 'Pacific/Auckland', label: 'New Zealand Time (Auckland)' },
    { value: 'Pacific/Fiji', label: 'Fiji Time' },
    { value: 'America/Sao_Paulo', label: 'Brasília Time' },
    { value: 'America/Argentina/Buenos_Aires', label: 'Argentina Time' },
    { value: 'America/Mexico_City', label: 'Central Standard Time (Mexico City)' },
    { value: 'America/Toronto', label: 'Eastern Time (Toronto)' },
    { value: 'America/Vancouver', label: 'Pacific Time (Vancouver)' },
    { value: 'Africa/Cairo', label: 'Eastern European Time (Cairo)' },
    { value: 'Africa/Johannesburg', label: 'South Africa Standard Time' },
    { value: 'Africa/Lagos', label: 'West Africa Time (Lagos)' },
    { value: 'Africa/Nairobi', label: 'East Africa Time (Nairobi)' },
];

interface TimezoneDropdownProps {
    onValueChange?: (value: string) => void;
    defaultValue?: string;
    placeholder?: string;
    className?: string;
    enableSearch?: boolean;
}

const TimezoneDropdown: React.FC<TimezoneDropdownProps> = ({
    onValueChange,
    defaultValue,
    placeholder = "Select a timezone",
    className = "",
    enableSearch = true
}) => {
    const [selectedTimezone, setSelectedTimezone] = useState<string>(defaultValue || '');
    const [searchQuery, setSearchQuery] = useState<string>('');

    // Memoize the filtering logic to prevent unnecessary recalculations
    const filteredTimezones = useMemo(() => {
        if (!enableSearch || !searchQuery.trim()) {
            return timezones;
        }
        const query = searchQuery.toLowerCase().trim();
        return timezones.filter(timezone =>
            timezone.label.toLowerCase().includes(query) ||
            timezone.value.toLowerCase().includes(query)
        );
    }, [searchQuery, enableSearch]);

    // Memoize the change handler
    const handleValueChange = useCallback((value: string) => {
        setSelectedTimezone(value);
        onValueChange?.(value);
    }, [onValueChange]);

    // Memoize the search input handler
    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    }, []);

    return (
        <Select value={selectedTimezone} onValueChange={handleValueChange}>
            <SelectTrigger className={`w-full transition-all duration-200 hover:shadow-sm focus:shadow-md ${className}`}>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent className="max-h-60 min-w-[350px]">
                {enableSearch && (
                    <div className="flex items-center border-b px-3 pb-2 mb-2 sticky top-0 bg-white z-10">
                        <Search className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Search timezones..."
                            value={searchQuery}
                            onChange={handleSearchChange}
                            className="flex-1 outline-none text-sm placeholder:text-gray-400 bg-transparent"
                            onClick={(e) => e.stopPropagation()}
                            autoComplete="off"
                        />
                    </div>
                )}
                <div className="max-h-48 overflow-y-auto">
                    {filteredTimezones.length === 0 ? (
                        <div className="px-3 py-4 text-sm text-gray-500 text-center">
                            No timezones found
                        </div>
                    ) : (
                        filteredTimezones.map((timezone) => (
                            <SelectItem key={timezone.value} value={timezone.value}>
                                <div className="flex items-center gap-2 w-full">
                                    <span className="text-xs font-mono text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded min-w-[100px] text-center flex-shrink-0">
                                        {timezone.value}
                                    </span>
                                    <span className="font-medium text-gray-800 truncate">{timezone.label}</span>
                                </div>
                            </SelectItem>
                        ))
                    )}
                </div>
            </SelectContent>
        </Select>
    );
};

export default TimezoneDropdown;
