import { useState, useEffect, useCallback } from 'react';
import countryMockService from './mockService';
import type { Country, CountryQuery, ApiResponse, PaginatedResponse } from './mockService';

// Custom hook for country data management
export const useCountries = (initialQuery?: CountryQuery) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  // Fetch countries with query parameters
  const fetchCountries = useCallback(async (query: CountryQuery = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response: PaginatedResponse<Country> = await countryMockService.getCountries({
        page: 1,
        limit: 10,
        ...initialQuery,
        ...query
      });

      if (response.success) {
        setCountries(response.data);
        setPagination(response.pagination);
      } else {
        setError('Failed to fetch countries');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [initialQuery]);

  // Search countries
  const searchCountries = useCallback(async (searchTerm: string) => {
    await fetchCountries({ search: searchTerm, page: 1 });
  }, [fetchCountries]);

  // Change page
  const changePage = useCallback(async (page: number) => {
    await fetchCountries({ page });
  }, [fetchCountries]);

  // Change page size
  const changePageSize = useCallback(async (limit: number) => {
    await fetchCountries({ limit, page: 1 });
  }, [fetchCountries]);

  // Refresh data
  const refresh = useCallback(async () => {
    await fetchCountries();
  }, [fetchCountries]);

  // Initial load
  useEffect(() => {
    fetchCountries();
  }, [fetchCountries]);

  return {
    countries,
    loading,
    error,
    pagination,
    fetchCountries,
    searchCountries,
    changePage,
    changePageSize,
    refresh
  };
};

// Hook for single country
export const useCountry = (id: string | null) => {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCountry = useCallback(async (countryId: string) => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<Country | null> = await countryMockService.getCountryById(countryId);
      
      if (response.success) {
        setCountry(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) {
      fetchCountry(id);
    }
  }, [id, fetchCountry]);

  return {
    country,
    loading,
    error,
    refetch: () => id && fetchCountry(id)
  };
};

// Hook for dropdown data
export const useCountriesDropdown = () => {
  const [options, setOptions] = useState<Array<{ value: string; label: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDropdownData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await countryMockService.getCountriesForDropdown();
      
      if (response.success) {
        setOptions(response.data);
      } else {
        setError('Failed to fetch dropdown data');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDropdownData();
  }, [fetchDropdownData]);

  return {
    options,
    loading,
    error,
    refresh: fetchDropdownData
  };
};

// Hook for search functionality
export const useCountrySearch = (debounceMs: number = 300) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (term: string) => {
    if (!term.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<Country[]> = await countryMockService.searchCountries(term);
      
      if (response.success) {
        setResults(response.data);
      } else {
        setError('Search failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      search(searchTerm);
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, search, debounceMs]);

  return {
    searchTerm,
    setSearchTerm,
    results,
    loading,
    error,
    search: (term: string) => {
      setSearchTerm(term);
    }
  };
};

export default useCountries;
