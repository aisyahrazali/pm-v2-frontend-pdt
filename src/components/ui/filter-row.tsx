import { RotateCcw, X } from 'lucide-react';
import { Button } from './button';
import { Input } from './input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

export interface FilterRowColumn {
  key: string;
  width?: string;
  filterType?: 'text' | 'select' | 'none';
  filterOptions?: { value: string; label: string }[];
  filterPlaceholder?: string;
}

export interface FilterRowProps {
  columns: FilterRowColumn[];
  filterValues: Record<string, string>;
  onFilterChange: (columnKey: string, value: string) => void;
  onClearFilters: () => void;
  hasActions?: boolean;
  className?: string;
}

export function FilterRow({
  columns,
  filterValues,
  onFilterChange,
  onClearFilters,
  hasActions = false,
  className = ""
}: FilterRowProps) {
  const hasAnyFilters = Object.values(filterValues).some(value => value && value.trim() !== '');

  const renderFilterCell = (column: FilterRowColumn) => {
    if (column.filterType === 'none') {
      return <div className="h-9" />; // Empty spacer
    }

    if (column.filterType === 'select') {
      return (
        <Select
          value={filterValues[column.key] || 'all'}
          onValueChange={(value) => onFilterChange(column.key, value === 'all' ? '' : value)}
        >
          <SelectTrigger
            className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 rounded-md text-xs transition-colors duration-200 filter-select-white"
          >
            <SelectValue placeholder={column.filterPlaceholder || 'All'} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {column.filterOptions?.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    // Default to text filter
    return (
      <div className="relative">
        <Input
          type="text"
          placeholder={column.filterPlaceholder || 'Filter...'}
          value={filterValues[column.key] || ''}
          onChange={(e) => onFilterChange(column.key, e.target.value)}
          className="h-9 !bg-white border-gray-200/60 hover:border-blue-300 focus:border-blue-400 rounded-md text-xs pr-7 transition-colors duration-200 filter-input-white"
        />
        {filterValues[column.key] && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFilterChange(column.key, '')}
            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-400 hover:text-gray-600"
            title="Clear filter"
          >
            <X className="w-3 h-3" />
          </Button>
        )}
      </div>
    );
  };

  return (
    <tr className={`bg-gradient-to-r from-blue-50/40 via-blue-100/25 to-blue-50/40 border-b border-gray-200/60 ${className}`}>
      {/* Checkbox column spacer */}
      <td className="w-12 px-4 py-3">
      </td>

      {/* Filter cells for each column */}
      {columns.map((column) => (
        <td
          key={column.key}
          className="px-4 py-3"
          style={{ width: column.width }}
        >
          {renderFilterCell(column)}
        </td>
      ))}

      {/* Actions column */}
      {hasActions && (
        <td className="w-24 px-4 py-3">
          {hasAnyFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="w-full px-4 text-xs text-gray-600 transition-all duration-200 rounded-lg h-9 hover:text-gray-800 hover:bg-gray-100"
              title="Clear all filters"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </Button>
          )}
        </td>
      )}
    </tr>
  );
}