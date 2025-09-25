import { ChevronDown, ChevronUp, Filter, RotateCcw, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './collapsible';
import { Input } from './input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './select';

interface FilterOption {
  value: string;
  label: string;
}

interface QuickFilter {
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  placeholder: string;
}

interface CustomFilter {
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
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
  customFilters?: CustomFilter[];
}

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  quickFilters: QuickFilter[];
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
  searchPlaceholder,
  quickFilters,
  filteredCount,
  totalCount,
  itemName,
  advancedFilters,
  onClearFilters,
  hasActiveFilters: _hasActiveFilters,
  className = "",
}: SearchAndFilterProps) {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const hasAdvancedFilters = advancedFilters && (
    advancedFilters.itemsPerPage ||
    advancedFilters.propertyFilter ||
    (advancedFilters.customFilters && advancedFilters.customFilters.length > 0)
  );

  return (
    <div className={`bg-white border border-gray-200 rounded-xl overflow-hidden ${className}`}>
      {/* Main Search and Quick Filters */}
      <div className="flex flex-wrap items-center gap-4 p-5">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
          <Input
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-[320px] h-9 bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 pl-10 pr-8 placeholder:text-gray-900 placeholder:font-normal"
          />
          {searchTerm && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSearchChange('')}
              className="absolute p-0 text-gray-400 -translate-y-1/2 right-1 top-1/2 h-7 w-7 hover:bg-gray-100 hover:text-gray-600"
              title="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>

        {/* Quick Filters */}
        {quickFilters.map((filter, index) => (
          <Select
            key={index}
            value={filter.value}
            onValueChange={filter.onChange}
          >
            <SelectTrigger className="transition-all duration-200 bg-white border-gray-300 rounded-lg w-44 h-9 focus:ring-2 focus:ring-primary/20 focus:border-primary">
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

        {/* Right Side Controls */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Filter Toggle */}
          {hasAdvancedFilters && (
            <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 px-4 text-gray-600 transition-all duration-200 bg-white border-gray-300 rounded-lg h-9 hover:text-gray-800 hover:bg-gray-50"
                >
                  <Filter className="h-3.5 w-3.5" />
                  Filter
                  {isAdvancedOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </Button>
              </CollapsibleTrigger>
            </Collapsible>
          )}
        </div>
      </div>

      {/* Advanced Filters Collapsible Content */}
      {hasAdvancedFilters && (
        <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
          <CollapsibleContent>
            <div className="p-5 bg-white border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-4">
                {/* Items Per Page */}
                {advancedFilters?.itemsPerPage && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 whitespace-nowrap">Items per page:</span>
                    <Select
                      value={advancedFilters.itemsPerPage.value}
                      onValueChange={advancedFilters.itemsPerPage.onChange}
                    >
                      <SelectTrigger className="w-20 transition-all duration-200 bg-white border-gray-300 rounded-lg h-9 focus:ring-2 focus:ring-primary/20 focus:border-primary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                        <SelectItem value="100">100</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Property Filter */}
                {advancedFilters?.propertyFilter && (
                  <Select
                    value={advancedFilters.propertyFilter.value}
                    onValueChange={advancedFilters.propertyFilter.onChange}
                  >
                    <SelectTrigger className="w-48 transition-all duration-200 bg-white border-gray-300 rounded-lg h-9 focus:ring-2 focus:ring-primary/20 focus:border-primary">
                      <SelectValue placeholder="Select property" />
                    </SelectTrigger>
                    <SelectContent>
                      {advancedFilters.propertyFilter.options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                {/* Custom Filters */}
                {advancedFilters?.customFilters?.map((filter, index) => (
                  <Select
                    key={index}
                    value={filter.value}
                    onValueChange={filter.onChange}
                  >
                    <SelectTrigger className="transition-all duration-200 bg-white border-gray-300 rounded-lg w-44 h-9 focus:ring-2 focus:ring-primary/20 focus:border-primary">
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
              </div>
            </div>

            {/* Results Summary with Clear Filter Button - Only shown when expanded */}
            <div className="px-5 py-3 bg-white border-t border-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-sm font-normal text-gray-600">
                  Showing <span className="font-medium">{filteredCount.toLocaleString()}</span> of{' '}
                  <span className="font-medium">{totalCount.toLocaleString()}</span> {itemName}
                </p>

                {/* Clear Filter Button - Only visible when filters are expanded */}
                <Button
                  variant="outline"
                  onClick={onClearFilters}
                  className="h-8 px-3 text-sm font-normal text-gray-600 transition-all duration-200 border-gray-300 rounded-lg hover:text-gray-800 hover:bg-gray-100"
                >
                  <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                  Clear filter
                </Button>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}