import { useCallback, useEffect, useState } from 'react';

// Generic pagination hook types
export interface PaginationParams {
    page: number;
    pageSize: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    filters?: Record<string, any>;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
    meta?: {
        searchTerm?: string;
        sortBy?: string;
        sortOrder?: 'asc' | 'desc';
        appliedFilters?: Record<string, any>;
    };
}

export interface UsePaginationOptions<T> {
    apiCall: (params: PaginationParams) => Promise<{ data: PaginatedResponse<T> }>;
    initialPageSize?: number;
    initialPage?: number;
    enableAutoLoad?: boolean;
    debounceMs?: number;
}

export interface UsePaginationReturn<T> {
    // Data
    data: T[];
    isLoading: boolean;
    error: string | null;
    
    // Pagination state
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
    
    // Search and filters
    searchTerm: string;
    filters: Record<string, any>;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
    
    // Actions
    setPage: (page: number) => void;
    setPageSize: (pageSize: number) => void;
    setSearchTerm: (search: string) => void;
    setFilters: (filters: Record<string, any>) => void;
    setSorting: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
    refresh: () => void;
    
    // Convenience methods
    goToFirstPage: () => void;
    goToLastPage: () => void;
    goToNextPage: () => void;
    goToPreviousPage: () => void;
}

export function usePagination<T>({
    apiCall,
    initialPageSize = 10,
    initialPage = 1,
    enableAutoLoad = true,
    debounceMs = 300,
}: UsePaginationOptions<T>): UsePaginationReturn<T> {
    // State
    const [data, setData] = useState<T[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    // Pagination state
    const [page, setPageState] = useState(initialPage);
    const [pageSize, setPageSizeState] = useState(initialPageSize);
    const [pagination, setPagination] = useState({
        page: initialPage,
        pageSize: initialPageSize,
        total: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
    });
    
    // Search and filter state
    const [searchTerm, setSearchTermState] = useState('');
    const [filters, setFiltersState] = useState<Record<string, any>>({});
    const [sortBy, setSortByState] = useState('');
    const [sortOrder, setSortOrderState] = useState<'asc' | 'desc'>('asc');
    
    // Debounced search
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, debounceMs);
        
        return () => clearTimeout(timer);
    }, [searchTerm, debounceMs]);
    
    // Load data function
    const loadData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        
        try {
            const params: PaginationParams = {
                page,
                pageSize,
                search: debouncedSearchTerm || undefined,
                sortBy: sortBy || undefined,
                sortOrder,
                filters: Object.keys(filters).length > 0 ? filters : undefined,
            };
            
            const response = await apiCall(params);
            
            setData(response.data.data);
            setPagination(response.data.pagination);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
            setData([]);
            setPagination({
                page: 1,
                pageSize: initialPageSize,
                total: 0,
                totalPages: 0,
                hasNextPage: false,
                hasPreviousPage: false,
            });
        } finally {
            setIsLoading(false);
        }
    }, [apiCall, page, pageSize, debouncedSearchTerm, sortBy, sortOrder, filters, initialPageSize]);
    
    // Auto-load effect
    useEffect(() => {
        if (enableAutoLoad) {
            loadData();
        }
    }, [loadData, enableAutoLoad]);
    
    // Actions
    const setPage = useCallback((newPage: number) => {
        setPageState(newPage);
    }, []);
    
    const setPageSize = useCallback((newPageSize: number) => {
        setPageSizeState(newPageSize);
        setPageState(1); // Reset to first page when changing page size
    }, []);
    
    const setSearchTerm = useCallback((search: string) => {
        setSearchTermState(search);
        setPageState(1); // Reset to first page when searching
    }, []);
    
    const setFilters = useCallback((newFilters: Record<string, any>) => {
        setFiltersState(newFilters);
        setPageState(1); // Reset to first page when filtering
    }, []);
    
    const setSorting = useCallback((newSortBy: string, newSortOrder: 'asc' | 'desc') => {
        setSortByState(newSortBy);
        setSortOrderState(newSortOrder);
        setPageState(1); // Reset to first page when sorting
    }, []);
    
    const refresh = useCallback(() => {
        loadData();
    }, [loadData]);
    
    // Convenience methods
    const goToFirstPage = useCallback(() => setPage(1), [setPage]);
    const goToLastPage = useCallback(() => setPage(pagination.totalPages), [setPage, pagination.totalPages]);
    const goToNextPage = useCallback(() => {
        if (pagination.hasNextPage) {
            setPage(pagination.page + 1);
        }
    }, [setPage, pagination.hasNextPage, pagination.page]);
    const goToPreviousPage = useCallback(() => {
        if (pagination.hasPreviousPage) {
            setPage(pagination.page - 1);
        }
    }, [setPage, pagination.hasPreviousPage, pagination.page]);
    
    return {
        // Data
        data,
        isLoading,
        error,
        
        // Pagination state
        pagination,
        
        // Search and filters
        searchTerm,
        filters,
        sortBy,
        sortOrder,
        
        // Actions
        setPage,
        setPageSize,
        setSearchTerm,
        setFilters,
        setSorting,
        refresh,
        
        // Convenience methods
        goToFirstPage,
        goToLastPage,
        goToNextPage,
        goToPreviousPage,
    };
}
