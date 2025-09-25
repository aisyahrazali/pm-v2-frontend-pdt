import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Check, ChevronDown, X, Search, Filter, Globe } from 'lucide-react';

// Types
export interface Country {
  id: string;
  name: string;
}

export interface CountryMultiSelectProps {
  options: Country[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  maxDisplayTags?: number;
  disabled?: boolean;
  loading?: boolean;
  error?: string;
  allowSelectAll?: boolean;
  allowClear?: boolean;
  showCount?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filter' | 'compact';
  className?: string;
  onOpen?: () => void;
  onClose?: () => void;
  onSearch?: (searchTerm: string) => void;
}

export default function CountryMultiSelect({
  options,
  selectedIds,
  onChange,
  placeholder = "Select countries...",
  searchPlaceholder = "Search countries...",
  maxDisplayTags = 3,
  disabled = false,
  loading = false,
  error,
  allowSelectAll = true,
  allowClear = true,
  showCount = true,
  size = 'md',
  variant = 'default',
  className = '',
  onOpen,
  onClose,
  onSearch
}: CountryMultiSelectProps) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Memoized filtered options
  const filteredOptions = useMemo(() => {
    if (!search.trim()) return options;

    const searchLower = search.toLowerCase();
    return options.filter(country =>
      country.name.toLowerCase().includes(searchLower) ||
      country.id.toLowerCase().includes(searchLower)
    );
  }, [options, search]);

  // Selected countries data
  const selectedCountries = useMemo(() => {
    return selectedIds.map(id =>
      options.find(country => country.id === id)
    ).filter(Boolean) as Country[];
  }, [selectedIds, options]);

  // Size configurations
  const sizeConfig = {
    sm: {
      container: 'min-h-[32px] text-sm',
      tag: 'px-2 py-0.5 text-xs',
      dropdown: 'text-sm',
      icon: 'w-3 h-3'
    },
    md: {
      container: 'min-h-[40px] text-sm',
      tag: 'px-2 py-1 text-xs',
      dropdown: 'text-sm',
      icon: 'w-4 h-4'
    },
    lg: {
      container: 'min-h-[48px] text-base',
      tag: 'px-3 py-1 text-sm',
      dropdown: 'text-base',
      icon: 'w-5 h-5'
    }
  };

  const config = sizeConfig[size];

  // Variant configurations
  const variantConfig = {
    default: {
      container: 'border-gray-300 bg-white hover:border-gray-400 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200',
      tag: 'bg-blue-100 text-blue-800 border-blue-200',
      dropdown: 'border-gray-300 shadow-lg'
    },
    filter: {
      container: 'border-gray-300 bg-gray-50 hover:bg-white hover:border-gray-400 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200',
      tag: 'bg-blue-100 text-blue-800 border-blue-200',
      dropdown: 'border-gray-300 shadow-lg'
    },
    compact: {
      container: 'border-gray-300 bg-white hover:border-gray-400 focus-within:border-blue-500',
      tag: 'bg-gray-100 text-gray-700 border-gray-200',
      dropdown: 'border-gray-300 shadow-md'
    }
  };

  const variantStyle = variantConfig[variant];

  // Handle toggle country selection
  const toggleCountry = useCallback((id: string) => {
    if (disabled) return;

    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter(selectedId => selectedId !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  }, [selectedIds, onChange, disabled]);

  // Handle select all
  const handleSelectAll = useCallback(() => {
    if (disabled) return;

    if (selectedIds.length === filteredOptions.length) {
      // Deselect all filtered options
      const filteredIds = filteredOptions.map(option => option.id);
      onChange(selectedIds.filter(id => !filteredIds.includes(id)));
    } else {
      // Select all filtered options
      const newIds = [...new Set([...selectedIds, ...filteredOptions.map(option => option.id)])];
      onChange(newIds);
    }
  }, [selectedIds, filteredOptions, onChange, disabled]);

  // Handle clear all
  const handleClearAll = useCallback(() => {
    if (disabled) return;
    onChange([]);
  }, [onChange, disabled]);

  // Handle remove single tag
  const removeTag = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    onChange(selectedIds.filter(selectedId => selectedId !== id));
  }, [selectedIds, onChange, disabled]);

  // Handle search change
  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setHighlightedIndex(-1);
    onSearch?.(value);
  }, [onSearch]);

  // Handle dropdown toggle
  const toggleDropdown = useCallback(() => {
    if (disabled) return;

    if (isOpen) {
      setIsOpen(false);
      onClose?.();
    } else {
      setIsOpen(true);
      onOpen?.();
      // Focus search input when opening
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  }, [isOpen, disabled, onOpen, onClose]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          onOpen?.();
        } else {
          setHighlightedIndex(prev =>
            prev < filteredOptions.length - 1 ? prev + 1 : 0
          );
        }
        break;

      case 'ArrowUp':
        e.preventDefault();
        if (isOpen) {
          setHighlightedIndex(prev =>
            prev > 0 ? prev - 1 : filteredOptions.length - 1
          );
        }
        break;

      case 'Enter':
        e.preventDefault();
        if (isOpen && highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
          toggleCountry(filteredOptions[highlightedIndex].id);
        } else if (!isOpen) {
          setIsOpen(true);
          onOpen?.();
        }
        break;

      case 'Escape':
        if (isOpen) {
          setIsOpen(false);
          onClose?.();
        }
        break;

      case 'Backspace':
        if (!search && selectedIds.length > 0) {
          onChange(selectedIds.slice(0, -1));
        }
        break;
    }
  }, [isOpen, highlightedIndex, filteredOptions, search, selectedIds, toggleCountry, onChange, disabled, onOpen, onClose]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        if (isOpen) {
          setIsOpen(false);
          onClose?.();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Reset search and highlighted index when dropdown closes
  useEffect(() => {
    if (!isOpen) {
      setSearch('');
      setHighlightedIndex(-1);
    }
  }, [isOpen]);

  // Check if all filtered options are selected
  const isAllSelected = filteredOptions.length > 0 &&
    filteredOptions.every(option => selectedIds.includes(option.id));

  // Render tags with overflow handling
  const renderTags = () => {
    const visibleTags = selectedCountries.slice(0, maxDisplayTags);
    const remainingCount = selectedCountries.length - maxDisplayTags;

    return (
      <div className="flex flex-wrap gap-1">
        {visibleTags.map((country) => (
          <span
            key={country.id}
            className={`inline-flex items-center gap-1 rounded-md border ${variantStyle.tag} ${config.tag}`}
          >
            <span className="truncate max-w-[100px]">{country.name}</span>
            {!disabled && (
              <button
                onClick={(e) => removeTag(country.id, e)}
                className="hover:bg-opacity-20 hover:bg-gray-800 rounded-sm p-0.5"
                type="button"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </span>
        ))}

        {remainingCount > 0 && (
          <span className={`inline-flex items-center rounded-md border bg-gray-100 text-gray-600 ${config.tag}`}>
            +{remainingCount} more
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      onKeyDown={handleKeyDown}
      tabIndex={disabled ? -1 : 0}
    >
      {/* Main Container */}
      <div
        onClick={toggleDropdown}
        className={`
          relative flex items-center gap-2 rounded-md border px-3 py-2 cursor-pointer transition-all duration-200
          ${config.container}
          ${variantStyle.container}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${error ? 'border-red-300 focus-within:border-red-500 focus-within:ring-red-200' : ''}
        `}
      >
        {/* Icon */}
        {variant === 'filter' && (
          <Filter className={`text-gray-400 ${config.icon}`} />
        )}

        {variant === 'default' && (
          <Globe className={`text-gray-400 ${config.icon}`} />
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          {selectedCountries.length > 0 ? (
            <div className="flex items-center gap-2">
              {renderTags()}
              {showCount && (
                <span className="text-xs text-gray-500 ml-1">
                  ({selectedCountries.length})
                </span>
              )}
            </div>
          ) : (
            <span className="text-gray-400 truncate">
              {loading ? 'Loading...' : placeholder}
            </span>
          )}
        </div>

        {/* Clear Button */}
        {allowClear && selectedIds.length > 0 && !disabled && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClearAll();
            }}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            type="button"
          >
            <X className={config.icon} />
          </button>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div className="animate-spin">
            <div className={`border-2 border-gray-300 border-t-blue-600 rounded-full ${config.icon}`}></div>
          </div>
        )}

        {/* Dropdown Arrow */}
        <ChevronDown
          className={`text-gray-400 transition-transform duration-200 ${config.icon} ${isOpen ? 'transform rotate-180' : ''}`}
        />
      </div>

      {/* Error Message */}
      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}

      {/* Dropdown */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className={`
            absolute z-50 mt-1 w-full bg-white border rounded-md overflow-hidden
            ${variantStyle.dropdown}
            ${config.dropdown}
          `}
        >
          {/* Search Input */}
          <div className="p-2 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                placeholder={searchPlaceholder}
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>

          {/* Options List */}
          <div className="max-h-60 overflow-y-auto">
            {/* Select All Option */}
            {allowSelectAll && filteredOptions.length > 0 && (
              <div
                className="flex items-center justify-between px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                onClick={handleSelectAll}
              >
                <span className="text-sm font-medium text-gray-700">
                  {isAllSelected ? 'Deselect All' : 'Select All'}
                </span>
                <span className="text-xs text-gray-500">
                  ({filteredOptions.length} items)
                </span>
              </div>
            )}

            {/* Country Options */}
            {filteredOptions.map((country, index) => {
              const isSelected = selectedIds.includes(country.id);
              const isHighlighted = index === highlightedIndex;

              return (
                <div
                  key={country.id}
                  className={`
                    flex items-center justify-between px-3 py-2 cursor-pointer transition-colors
                    ${isSelected ? 'bg-blue-50 text-blue-900' : 'text-gray-900'}
                    ${isHighlighted ? 'bg-gray-100' : 'hover:bg-gray-50'}
                  `}
                  onClick={() => toggleCountry(country.id)}
                >
                  <span className="flex-1 truncate">{country.name}</span>

                  {isSelected && (
                    <Check className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  )}
                </div>
              );
            })}

            {/* No Results */}
            {filteredOptions.length === 0 && (
              <div className="px-3 py-6 text-center text-gray-500">
                <Globe className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No countries found</p>
                {search && (
                  <p className="text-xs text-gray-400 mt-1">
                    Try adjusting your search
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          {selectedCountries.length > 0 && (
            <div className="px-3 py-2 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>{selectedCountries.length} countries selected</span>
                {allowClear && (
                  <button
                    onClick={handleClearAll}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                    type="button"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
