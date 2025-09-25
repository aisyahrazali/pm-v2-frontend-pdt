import {
  ChevronDown,
  Search,
  Settings2,
  X
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from './badge';
import { Button } from './button';
import { Input } from './input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';

export interface FilterOption {
  value: string;
  label: string;
}

interface QuickFilter {
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  placeholder: string;
}

interface AdvancedFilters {
  itemsPerPage?: {
    value: string;
    onChange: (value: string) => void;
  };
  propertyFilter?: {
    value: string;
    onChange: (value: string) => void;
    options: FilterOption[];
  };
  customFilters?: Array<{
    value: string;
    onChange: (value: string) => void;
    options: FilterOption[];
    placeholder: string;
  }>;
}

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  quickFilters?: QuickFilter[];
  filteredCount: number;
  totalCount: number;
  itemName: string;
  advancedFilters?: AdvancedFilters;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  className?: string;
}

export function SearchAndFilter({
  searchTerm,
  onSearchChange,
  searchPlaceholder = "Search...",
  quickFilters = [],
  filteredCount,
  totalCount,
  itemName,
  advancedFilters,
  onClearFilters,
  hasActiveFilters,
  className = ""
}: SearchAndFilterProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const activeFilterCount = quickFilters.filter(filter =>
    filter.value && filter.value !== 'all'
  ).length + (advancedFilters?.customFilters?.filter(filter =>
    filter.value && filter.value !== 'all'
  ).length || 0);

  return (
    <div className={className}>
      <div className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="flex flex-wrap items-center gap-4 p-6">
          <div className="relative">
            <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
            <Input
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-[320px] h-10 bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B7FFF]/20 focus:border-[#2B7FFF] transition-all duration-200 pl-10 pr-10 placeholder:text-gray-500 text-gray-900"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onSearchChange('')}
                className="absolute p-0 text-gray-400 -translate-y-1/2 right-2 top-1/2 h-6 w-6 hover:bg-gray-100 hover:text-gray-600 rounded-md"
                title="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>

          {quickFilters.map((filter, index) => (
            <Select
              key={index}
              value={filter.value || 'all'}
              onValueChange={filter.onChange}
            >
              <SelectTrigger className="w-48 h-10 text-gray-700 bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B7FFF]/20 focus:border-[#2B7FFF] transition-all duration-200">
                <SelectValue placeholder={filter.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {filter.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}

          <div className="flex items-center gap-3 ml-auto">
            {hasActiveFilters && (
              <Button
                variant="outline"
                onClick={onClearFilters}
                className="h-10 px-4 text-gray-600 bg-white border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-800"
              >
                <X className="h-4 w-4 mr-2" />
                Clear filters
              </Button>
            )}

            {advancedFilters && (
              <Popover open={showAdvanced} onOpenChange={setShowAdvanced}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="relative h-10 px-4 text-gray-600 bg-white border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-800"
                  >
                    <Settings2 className="h-4 w-4 mr-2" />
                    Advanced
                    {activeFilterCount > 0 && (
                      <Badge
                        variant="destructive"
                        className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs"
                      >
                        {activeFilterCount}
                      </Badge>
                    )}
                    <ChevronDown className="h-3 w-3 ml-2" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-4" align="end">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Advanced Filters</h4>
                      {hasActiveFilters && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={onClearFilters}
                          className="text-xs"
                        >
                          Clear all
                        </Button>
                      )}
                    </div>

                    {advancedFilters?.itemsPerPage && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Items per page</label>
                        <Select
                          value={advancedFilters.itemsPerPage.value}
                          onValueChange={advancedFilters.itemsPerPage.onChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10">10</SelectItem>
                            <SelectItem value="20">20</SelectItem>
                            <SelectItem value="50">50</SelectItem>
                            <SelectItem value="100">100</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {advancedFilters?.customFilters?.map((filter, index) => (
                      <div key={index} className="space-y-2">
                        <label className="text-sm font-medium">{filter.placeholder}</label>
                        <Select
                          value={filter.value || 'all'}
                          onValueChange={filter.onChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder={filter.placeholder} />
                          </SelectTrigger>
                          <SelectContent>
                            {filter.options.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>

        <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium text-gray-900">{filteredCount.toLocaleString()}</span> of{' '}
            <span className="font-medium text-gray-900">{totalCount.toLocaleString()}</span> {itemName}
          </p>
        </div>
      </div>
    </div>
  );
}
