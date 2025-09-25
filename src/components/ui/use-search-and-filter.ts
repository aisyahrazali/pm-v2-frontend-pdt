import { useMemo, useState } from 'react';

export interface FilterOption {
  value: string;
  label: string;
}

interface UseSearchAndFilterProps<TData> {
  data: TData[];
  searchFields: (keyof TData)[];
  filterFields: (keyof TData)[];
}

export function useSearchAndFilter<TData extends Record<string, any>>({
  data,
  searchFields,
  filterFields: _filterFields
}: UseSearchAndFilterProps<TData>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});

  const updateSearch = (value: string) => {
    setSearchTerm(value);
  };

  const updateFilter = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === 'all' ? '' : value
    }));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({});
  };

  const filteredData = useMemo(() => {
    let filtered = [...data];

    // Apply search
    if (searchTerm.trim()) {
      filtered = filtered.filter(item =>
        searchFields.some(field => {
          const value = item[field];
          return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
        })
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value.trim()) {
        filtered = filtered.filter(item => {
          const itemValue = item[key];
          return itemValue?.toString() === value;
        });
      }
    });

    return filtered;
  }, [data, searchTerm, filters, searchFields]);

  const hasActiveFilters = useMemo(() => {
    return searchTerm.trim() !== '' || Object.values(filters).some(value => value && value.trim() !== '');
  }, [searchTerm, filters]);

  return {
    searchTerm,
    updateSearch,
    filters,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    filteredData,
    filteredCount: filteredData.length,
    totalCount: data.length
  };
}