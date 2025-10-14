import React, { useState, forwardRef, useRef, useEffect } from "react";
import { cn } from "./utils";
import { ChevronDown, Search, Check, X, CheckSquare, Square, ChevronRight, User, MapPin, Building, Home, Layers, Grid} from "lucide-react";

export interface FloatingMultipleSelectOption {
  value: string;
  label: string;
  group?: string;
  type?: 'division' | 'person' | 'site' | 'zone' | 'property' | 'level' | 'area' | 'unit';
  division?: string;
  avatar?: string;
  role?: string;
  children?: FloatingMultipleSelectOption[];
}

export interface FloatingMultipleSelectProps {
  label: string;
  options: FloatingMultipleSelectOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  searchPlaceholder?: string;
  required?: boolean;
  error?: boolean;
  maxDisplayItems?: number;
  showSelectAll?: boolean;
  groupByProperty?: boolean;
  allowExpansion?: boolean;
  maxDepth?: number;
}

const FloatingMultipleSelect = forwardRef<HTMLDivElement, FloatingMultipleSelectProps>(
  ({
    className,
    label,
    options,
    value = [],
    onChange,
    placeholder,
    searchPlaceholder = "Search...",
    required = false,
    error = false,
    maxDisplayItems = 2,
    showSelectAll = true,
    groupByProperty = false,
    allowExpansion = true,
    maxDepth = 999,
    ...props
  }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [isTouched, setIsTouched] = useState(false);
    const [expandedDivisions, setExpandedDivisions] = useState<string[]>([]);
    const [searchExpandedItems, setSearchExpandedItems] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState<string>('units');
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const hasValue = value.length > 0;
    const hasSearchTerm = !!searchTerm;

    // Enhanced search that works with deep hierarchies and builds filtered tree
    const buildFilteredTree = (options: FloatingMultipleSelectOption[], parentPath: string[] = [], currentDepth: number = 0): FloatingMultipleSelectOption[] => {
      if (!searchTerm.trim()) return options;
      
      const filtered: FloatingMultipleSelectOption[] = [];
      
      options.forEach(option => {
        const currentPath = [...parentPath, option.label];
        const fullPath = currentPath.join(' > ');
        const searchLower = searchTerm.toLowerCase();
        
        // Check if this item matches
        const itemMatches = option.label.toLowerCase().includes(searchLower) ||
          (option.role && option.role.toLowerCase().includes(searchLower)) ||
          fullPath.toLowerCase().includes(searchLower);
        
        // Check children recursively only if we haven't exceeded maxDepth
        const filteredChildren = (option.children && currentDepth < maxDepth) ? 
          buildFilteredTree(option.children, currentPath, currentDepth + 1) : [];
        const hasMatchingChildren = filteredChildren.length > 0;
        
        // Include this item if it matches or has matching children
        if (itemMatches || hasMatchingChildren) {
          filtered.push({
            ...option,
            children: filteredChildren.length > 0 ? filteredChildren : 
              (currentDepth < maxDepth ? option.children : undefined) // Hide children if beyond maxDepth
          });
        }
      });
      
      return filtered;
    };

    // Use filtered options based on search
    const filteredOptions = buildFilteredTree(options);

    // Auto-expand matching branches when searching
    React.useEffect(() => {
      if (searchTerm.trim()) {
        const itemsToExpand: string[] = [];
        
        // Expand parent items that contain matches
        const expandParents = (opts: FloatingMultipleSelectOption[], currentPath: string[] = [], currentDepth: number = 0) => {
          opts.forEach(option => {
            if (option.children && currentDepth < maxDepth) {
              const hasMatchingDescendant = buildFilteredTree(option.children, [...currentPath, option.label], currentDepth + 1).length > 0;
              if (hasMatchingDescendant) {
                itemsToExpand.push(option.value);
              }
              expandParents(option.children, [...currentPath, option.label], currentDepth + 1);
            }
          });
        };
        
        expandParents(options);
        setSearchExpandedItems(itemsToExpand);
      } else {
        setSearchExpandedItems([]);
      }
    }, [searchTerm, options, maxDepth]);

    // Group options by their group property if groupByProperty is true (only for hierarchical view)
    const groupedOptions = groupByProperty && filteredOptions.some(opt => opt.group) && !searchTerm.trim()
      ? filteredOptions.reduce((groups, option) => {
          const group = option.group || 'Other';
          if (!groups[group]) groups[group] = [];
          groups[group].push(option);
          return groups;
        }, {} as Record<string, FloatingMultipleSelectOption[]>)
      : null;

    // Label should float when focused, has value, or dropdown is open
    const shouldFloat = isFocused || hasValue || isOpen;
    const shouldShowError = error && isTouched && !isOpen;

    // Store reference to the field container
    const fieldRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as Node;
        
        // Don't close if clicking inside the dropdown
        if (dropdownRef.current && dropdownRef.current.contains(target)) {
          return;
        }
        
        // Don't close if clicking inside the field itself (let the onClick handle it)
        if (fieldRef.current && fieldRef.current.contains(target)) {
          return;
        }
        
        // Close if clicking completely outside
        setIsOpen(false);
        setIsFocused(false);
        setIsTouched(true);
        setSearchTerm("");
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
      if (isOpen && searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, [isOpen]);

    const handleToggle = () => {
      const newIsOpen = !isOpen;
      setIsOpen(newIsOpen);
      setIsFocused(newIsOpen);
      setIsTouched(true);
      
      // Clear search when closing
      if (!newIsOpen) {
        setSearchTerm("");
      }
    };

    const handleSelect = (selectedValue: string) => {
      // Find the option to check if it's selectable (has no children)
      const findOption = (options: FloatingMultipleSelectOption[]): FloatingMultipleSelectOption | null => {
        for (const option of options) {
          if (option.value === selectedValue) return option;
          if (option.children) {
            const found = findOption(option.children);
            if (found) return found;
          }
        }
        return null;
      };
      
      const selectedOption = findOption(options);
      
      // Only allow selection if the option has no children (is a unit)
      if (selectedOption && !selectedOption.children) {
        const newValue = value.includes(selectedValue)
          ? value.filter(v => v !== selectedValue)
          : [...value, selectedValue];
        onChange?.(newValue);
      }
    };

    const handleSelectAll = () => {
      let unitValues: string[] = [];

      // Only collect values from units (items without children)
      const collectUnitValues = (options: FloatingMultipleSelectOption[], currentDepth: number = 0) => {
        options.forEach(option => {
          if (!option.children || option.children.length === 0) {
            // This is a unit (no children), add it to selectable values
            unitValues.push(option.value);
          } else if (option.children && currentDepth < maxDepth) {
            // This has children, recurse into them
            collectUnitValues(option.children, currentDepth + 1);
          }
        });
      };

      // Only collect from active tab
      const activeTabOption = filteredOptions.find(opt => opt.value === activeTab);
      if (activeTabOption?.children) {
        collectUnitValues(activeTabOption.children);
      }

      const uniqueUnitValues = [...new Set(unitValues)];
      const allSelected = uniqueUnitValues.every(val => value.includes(val));

      if (allSelected) {
        // Deselect all filtered units
        const newValue = value.filter(v => !uniqueUnitValues.includes(v));
        onChange?.(newValue);
      } else {
        // Select all filtered units
        const newValue = [...new Set([...value, ...uniqueUnitValues])];
        onChange?.(newValue);
      }
    };

    const handleClearAll = () => {
      onChange?.([]);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
    };

    const handleClearSearch = () => {
      setSearchTerm("");
      searchInputRef.current?.focus();
    };

    // Highlight matching text in labels
    const highlightMatch = (text: string, searchTerm: string) => {
      if (!searchTerm.trim()) return text;
      
      const searchLower = searchTerm.toLowerCase();
      const textLower = text.toLowerCase();
      const index = textLower.indexOf(searchLower);
      
      if (index === -1) return text;
      
      const before = text.slice(0, index);
      const match = text.slice(index, index + searchTerm.length);
      const after = text.slice(index + searchTerm.length);
      
      return (
        <>
          {before}
          <span className="bg-yellow-200 text-yellow-800 font-semibold">{match}</span>
          {after}
        </>
      );
    };

    const toggleDivisionExpansion = (divisionValue: string) => {
      setExpandedDivisions(prev => 
        prev.includes(divisionValue) 
          ? prev.filter(d => d !== divisionValue)
          : [...prev, divisionValue]
      );
    };

    /* const getTypeIcon = (type?: string) => {
      switch (type) {
        case 'site': return MapPin;
        case 'zone': return Grid;
        case 'property': return Building;
        case 'level': return Layers;
        case 'area': return Grid;
        case 'unit': return Home;
        case 'person': return User;
        case 'division': return Building;
        default: return Building;
      }
    }; */

    const getAllChildrenValues = (option: FloatingMultipleSelectOption, currentDepth: number = 0): string[] => {
      if (!option.children || currentDepth >= maxDepth) return [];
      const childValues: string[] = [];
      option.children.forEach(child => {
        childValues.push(child.value);
        if (child.children && currentDepth + 1 < maxDepth) {
          childValues.push(...getAllChildrenValues(child, currentDepth + 1));
        }
      });
      return childValues;
    };

    // Enhanced recursive rendering for deep hierarchies with search highlighting and path display
    const renderHierarchicalOptions = (items: FloatingMultipleSelectOption[], depth = 0, parentPath: string[] = []) => {
      return items.map((item) => {
        const isManuallyExpanded = expandedDivisions.includes(item.value);
        const isSearchExpanded = searchExpandedItems.includes(item.value);
        const isExpanded = isManuallyExpanded || isSearchExpanded;
        const hasChildren = item.children && item.children.length > 0 && depth < maxDepth; // Respect maxDepth
        const indentSize = depth * 16; // 16px per level
        const currentPath = [...parentPath, item.label];
        const fullPath = currentPath.join(' > ');
        
        // Check if this item matches the search
        const searchLower = searchTerm.toLowerCase();
        const itemMatches = searchTerm.trim() && (
          item.label.toLowerCase().includes(searchLower) ||
          (item.role && item.role.toLowerCase().includes(searchLower)) ||
          fullPath.toLowerCase().includes(searchLower)
        );
        
        // Determine if this is a selectable unit (only show checkbox for units at the deepest level)
        const isSelectableUnit = !hasChildren; // Only items without children are selectable units
        
        return (
          <div key={item.value}>
            {/* Item - Clickable behavior depends on whether it's selectable or expandable */}
            <div
              className={cn(
                "flex items-center justify-between py-2 text-sm transition-colors duration-150 border-l-2",
                isSelectableUnit ? "cursor-pointer" : hasChildren ? "cursor-pointer" : "cursor-default",
                isSelectableUnit && value.includes(item.value) 
                  ? "bg-blue-50 text-blue-900 border-l-blue-500" 
                  : itemMatches
                    ? "bg-yellow-50 hover:bg-yellow-100 text-gray-900 border-l-yellow-400"
                    : isSelectableUnit 
                      ? "hover:bg-gray-50 text-gray-900 border-l-transparent"
                      : hasChildren
                        ? "hover:bg-gray-50 text-gray-900 border-l-transparent"
                        : "text-gray-900 border-l-transparent"
              )}
              style={{ paddingLeft: `${16 + indentSize}px` }}
              onClick={
                isSelectableUnit 
                  ? () => handleSelect(item.value) // Units: selection behavior
                  : hasChildren 
                    ? () => toggleDivisionExpansion(item.value) // Parent categories: expansion behavior
                    : undefined // No children and not selectable: no click behavior
              }
            >
              <div className="flex items-center space-x-3 flex-1">
                {/* Only show checkbox for selectable units */}
                {isSelectableUnit && (
                  <div
                    className={cn(
                      "border-2 rounded flex items-center justify-center transition-colors",
                      item.type === 'person' ? "w-3 h-3" : "w-4 h-4",
                      value.includes(item.value)
                        ? "bg-blue-600 border-blue-600"
                        : "border-gray-300 hover:border-blue-400"
                    )}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent row click from triggering
                      handleSelect(item.value);
                    }}
                  >
                    {value.includes(item.value) && (
                      <Check className={cn("text-white", item.type === 'person' ? "h-2 w-2" : "h-3 w-3")} />
                    )}
                  </div>
                )}

                <div className="flex flex-col flex-1 min-w-0">
                  <span className={cn(
                    "truncate",
                    hasChildren ? "font-semibold" : "font-medium" // Make parent categories more prominent
                  )}>
                    {highlightMatch(item.label, searchTerm)}
                  </span>
                  {item.role && (
                    <span className="text-xs text-gray-500 truncate">
                      {highlightMatch(item.role, searchTerm)}
                    </span>
                  )}
                  {/* Show full path when searching and item matches */}
                  {searchTerm.trim() && itemMatches && depth > 0 && (
                    <span className="text-xs text-blue-600 mt-0.5 truncate" title={fullPath}>
                      {highlightMatch(fullPath, searchTerm)}
                    </span>
                  )}
                </div>
              </div>
              
              {hasChildren && (
                <div className="ml-2 p-1">
                  <ChevronRight 
                    className={cn(
                      "h-4 w-4 text-gray-400 transition-transform duration-200 pointer-events-none",
                      isExpanded && "rotate-90"
                    )} 
                  />
                </div>
              )}
            </div>

            {/* Expanded Children - Only render if within maxDepth */}
            {hasChildren && isExpanded && depth < maxDepth && (
              <div className={cn(
                "bg-gray-50/50 border-l-2",
                depth === 0 ? "border-l-blue-200" : "border-l-gray-200"
              )}>
                {renderHierarchicalOptions(item.children!, depth + 1, currentPath)}
              </div>
            )}
          </div>
        );
      });
    };

    const getDisplayText = () => {
      if (!hasValue) {
        return null; // Return null instead of empty string to show placeholder
      }

      // Get only selected units (items without children)
      const selectedUnits: { label: string; type?: string }[] = [];
      
      // Flatten all options including all nested children (respecting maxDepth)
      const flattenAllOptions = (options: FloatingMultipleSelectOption[], currentDepth: number = 0): FloatingMultipleSelectOption[] => {
        const flattened: FloatingMultipleSelectOption[] = [];
        options.forEach(option => {
          flattened.push(option);
          if (option.children && currentDepth < maxDepth) {
            flattened.push(...flattenAllOptions(option.children, currentDepth + 1));
          }
        });
        return flattened;
      };
      
      const flattenedOptions = flattenAllOptions(options);
      
      // Find selected items that are units (no children)
      value.forEach(val => {
        const foundOption = flattenedOptions.find(opt => opt.value === val);
        if (foundOption && (!foundOption.children || foundOption.children.length === 0)) {
          selectedUnits.push({
            label: foundOption.label,
            type: foundOption.type
          });
        }
      });

      if (selectedUnits.length === 0) {
        return null;
      }
      
      if (selectedUnits.length <= maxDisplayItems) {
        return selectedUnits.map(item => item.label).join(", ");
      }

      const displayItems = selectedUnits.slice(0, maxDisplayItems);
      const remainingCount = selectedUnits.length - maxDisplayItems;
      return `${displayItems.map(item => item.label).join(", ")} +${remainingCount}`;
    };

    const renderGroupedOptions = () => {
      if (!groupedOptions) return null;

      return Object.entries(groupedOptions).map(([groupName, groupOptions]) => {
        // Check if all units in this group are selected (only collect units, not parent categories)
        const allGroupUnitValues: string[] = [];
        const collectGroupUnitValues = (options: FloatingMultipleSelectOption[], currentDepth: number = 0) => {
          options.forEach(option => {
            if (!option.children || option.children.length === 0) {
              // This is a unit (no children), add it to selectable values
              allGroupUnitValues.push(option.value);
            } else if (option.children && currentDepth < maxDepth) {
              // This has children, recurse into them
              collectGroupUnitValues(option.children, currentDepth + 1);
            }
          });
        };
        
        collectGroupUnitValues(groupOptions);
        const uniqueGroupUnitValues = [...new Set(allGroupUnitValues)];
        
        const allGroupSelected = uniqueGroupUnitValues.every(val => value.includes(val));
        const someGroupSelected = uniqueGroupUnitValues.some(val => value.includes(val));

        const handleSelectGroup = (groupOptions: FloatingMultipleSelectOption[]) => {
          // Get all unit values in this group (only units, not parent categories)
          const groupUnitValues: string[] = [];
          collectGroupUnitValues(groupOptions);
          
          const uniqueValues = [...new Set(groupUnitValues)];
          const allSelected = uniqueValues.every(val => value.includes(val));
          
          if (allSelected) {
            // Deselect all units in this group
            const newValue = value.filter(v => !uniqueValues.includes(v));
            onChange?.(newValue);
          } else {
            // Select all units in this group
            const newValue = [...new Set([...value, ...uniqueValues])];
            onChange?.(newValue);
          }
        };

        return (
          <div key={groupName}>
            {/* Group Header */}
            <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-700 uppercase tracking-wider">
                  {groupName}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectGroup(groupOptions);
                  }}
                  className="flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-700 transition-colors"
                >
                  {allGroupSelected ? (
                    <CheckSquare className="h-3 w-3" />
                  ) : someGroupSelected ? (
                    <div className="h-3 w-3 bg-blue-600 border border-blue-600 rounded-sm flex items-center justify-center">
                      <div className="h-1.5 w-1.5 bg-white rounded-xs"></div>
                    </div>
                  ) : (
                    <Square className="h-3 w-3" />
                  )}
                  <span>{allGroupSelected ? 'Deselect All Units' : 'Select All Units'}</span>
                </button>
              </div>
            </div>

            {/* Group Options - Use hierarchical rendering */}
            {renderHierarchicalOptions(groupOptions, 0, [])}
          </div>
        );
      });
    };

    return (
      <div className="relative" ref={ref} {...props}>
        <div
          ref={fieldRef}
          className={cn(
            "relative w-full h-11 rounded-lg border bg-white transition-all duration-200 cursor-pointer",
            shouldShowError 
              ? (isOpen ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-red-500 hover:border-red-600")
              : (isOpen ? "border-[#2B7FFF] ring-2 ring-[#2B7FFF]/20" : "border-gray-200 hover:border-gray-300"),
            className
          )}
          onClick={handleToggle}
        >
          <div className={cn(
            "flex items-center justify-between px-4 h-full transition-all duration-200"
          )}>
            <span className={cn(
              "text-sm transition-colors duration-200 truncate flex-1",
              hasValue ? "text-gray-900" : "text-gray-400"
            )}>
              {getDisplayText() || placeholder || ""}
            </span>
            
            <div className="flex items-center space-x-2 ml-2 flex-shrink-0">
              {hasValue && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    handleClearAll();
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  type="button"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-gray-400 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </div>
          </div>
        </div>

        {/* Floating label - Fixed to match other floating components */}
        <label
          className={cn(
            "absolute left-3 px-1 transition-all duration-200 pointer-events-none bg-white",
            shouldFloat
              ? "-top-2 text-sm font-medium"
              : "top-1/2 -translate-y-1/2 text-sm bg-transparent",
            shouldShowError 
              ? (shouldFloat ? "text-red-500" : "text-gray-500")
              : (shouldFloat ? "text-[#2B7FFF]" : "text-gray-500")
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>

        {/* Dropdown content */}
        {isOpen && (
          <div
            ref={dropdownRef}
            className="absolute top-full left-0 right-0 z-[9999] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-hidden"
          >
            {/* Search input - NOW CONSISTENT WITH OTHER COMPONENTS */}
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  placeholder={searchPlaceholder}
                  className={cn(
                    "w-full pl-10 py-2 text-sm border border-gray-200 rounded-md text-gray-900 transition-all duration-200 focus:outline-none",
                    "text-selection-enabled", // Add specific class for text selection (consistent with FloatingInput)
                    hasSearchTerm ? "pr-10" : "pr-4", // Add padding for clear button when there's search term
                    "focus:border-[#2B7FFF] focus:ring-2 focus:ring-[#2B7FFF]/20" // Consistent with design system colors
                  )}
                />
                {/* Clear button for search input - consistent with FloatingSelect */}
                {hasSearchTerm && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
                    tabIndex={-1}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              {options.map((topLevelOption) => {
                const tabValue = topLevelOption.value;
                const isActive = activeTab === tabValue;
                return (
                  <button
                    key={tabValue}
                    onClick={() => setActiveTab(tabValue)}
                    className={cn(
                      "flex-1 px-4 py-2.5 text-sm font-medium transition-colors relative",
                      isActive
                        ? "text-blue-600"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    {topLevelOption.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Select all row */}
            {showSelectAll && (
              <div className="px-4 py-2 border-b border-gray-100 bg-gray-50">
                <button
                  onClick={handleSelectAll}
                  className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <CheckSquare className="h-4 w-4" />
                  <span>Select All ({(() => {
                    let unitCount = 0;
                    const countUnits = (options: FloatingMultipleSelectOption[], currentDepth: number = 0) => {
                      options.forEach(option => {
                        if (!option.children || option.children.length === 0) {
                          unitCount++;
                        } else if (option.children && currentDepth < maxDepth) {
                          countUnits(option.children, currentDepth + 1);
                        }
                      });
                    };

                    // Count only in active tab
                    const activeTabOptions = filteredOptions.find(opt => opt.value === activeTab);
                    if (activeTabOptions?.children) {
                      countUnits(activeTabOptions.children);
                    }
                    return unitCount;
                  })()})</span>
                </button>
              </div>
            )}

            {/* Options container */}
            <div className="max-h-64 overflow-y-auto">
              {(() => {
                // Find the active tab's options
                const activeTabOption = filteredOptions.find(opt => opt.value === activeTab);
                const activeOptions = activeTabOption?.children || [];

                return groupedOptions ? (
                  renderGroupedOptions()
                ) : (
                  renderHierarchicalOptions(activeOptions, 0, [])
                );
              })()}
            </div>
          </div>
        )}
      </div>
    );
  }
);

FloatingMultipleSelect.displayName = "FloatingMultipleSelect";

export { FloatingMultipleSelect };