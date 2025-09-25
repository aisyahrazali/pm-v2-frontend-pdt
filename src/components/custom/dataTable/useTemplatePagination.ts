import { getTemplates, type ApiResponse, type PaginatedResponse, type PaginationParams } from '../../../features/admin/Email/Template/services/Template.service';
import type { Template } from '../../../features/admin/Email/Template/types/Template.types';
import { usePagination, type UsePaginationOptions, type UsePaginationReturn } from './usePagination';

// Specialized hook for Template pagination
export interface UseTemplatePaginationOptions extends Omit<UsePaginationOptions<Template>, 'apiCall'> {
    // You can add template-specific options here
    includeArchived?: boolean;
    category?: string;
}

export interface UseTemplatePaginationReturn extends UsePaginationReturn<Template> {
    // You can add template-specific methods here
    archiveTemplate?: (id: number) => Promise<void>;
    duplicateTemplate?: (id: number) => Promise<void>;
}

/**
 * Custom hook for Template pagination with API integration
 * 
 * Features:
 * - Server-side pagination
 * - Search functionality with debouncing
 * - Sorting support
 * - Loading and error states
 * - Keyboard navigation
 * - Reusable across components
 * 
 * @param options Configuration options for pagination
 * @returns Pagination state and control functions
 */
export function useTemplatePagination(
    options: UseTemplatePaginationOptions = {}
): UseTemplatePaginationReturn {
    const {
        includeArchived = false,
        category,
        ...paginationOptions
    } = options;

    // Enhanced API call with template-specific filters
    const templateApiCall = async (params: PaginationParams): Promise<ApiResponse<PaginatedResponse<Template>>> => {
        // Add template-specific filters to the params
        const enhancedParams: PaginationParams = {
            ...params,
            filters: {
                ...params.filters,
                ...(includeArchived !== undefined && { includeArchived }),
                ...(category && { category }),
            },
        };

        return getTemplates(enhancedParams);
    };

    const paginationResult = usePagination<Template>({
        apiCall: templateApiCall,
        initialPageSize: 10,
        initialPage: 1,
        enableAutoLoad: true,
        debounceMs: 300,
        ...paginationOptions,
    });

    // Template-specific methods (can be extended)
    const archiveTemplate = async (id: number): Promise<void> => {
        // Implementation for archiving template
        console.log('Archiving template:', id);
        // After archiving, refresh the data
        paginationResult.refresh();
    };

    const duplicateTemplate = async (id: number): Promise<void> => {
        // Implementation for duplicating template
        console.log('Duplicating template:', id);
        // After duplicating, refresh the data
        paginationResult.refresh();
    };

    return {
        ...paginationResult,
        archiveTemplate,
        duplicateTemplate,
    };
}

/**
 * Generic hook factory for creating pagination hooks for other entities
 * This makes the pagination system reusable across different data types
 */
export function createPaginationHook<T>(
    apiCall: (params: PaginationParams) => Promise<ApiResponse<PaginatedResponse<T>>>
) {
    return function usePaginationFor(
        options: Omit<UsePaginationOptions<T>, 'apiCall'> = {}
    ): UsePaginationReturn<T> {
        return usePagination<T>({
            apiCall,
            initialPageSize: 10,
            initialPage: 1,
            enableAutoLoad: true,
            debounceMs: 300,
            ...options,
        });
    };
}

// Example usage for other entities:
// export const useUserPagination = createPaginationHook(getUsersApi);
// export const useProductPagination = createPaginationHook(getProductsApi);
// export const useOrderPagination = createPaginationHook(getOrdersApi);
