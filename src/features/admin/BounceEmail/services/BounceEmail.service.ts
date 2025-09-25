import { BounceEmailData } from "../data/BounceEmail.dataMock";
import type { BounceEmail } from "../types/BounceEmail.types";

// Types for pagination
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

// Type for API response
export interface ApiResponse<T> {
    data: T;
    status: number;
    statusText: string;
    headers: Record<string, any>;
    config: Record<string, any>;
}

// Convert mock data to match BounceEmail type (string or number id to number id)
const convertBounceEmailData = (
    bounceEmailData: Omit<BounceEmail, 'id'> & { id: string | number }
): BounceEmail => ({
    ...bounceEmailData,
    id: typeof bounceEmailData.id === 'string'
        ? parseInt(bounceEmailData.id, 10)
        : bounceEmailData.id
});

// Simulate API response structure
const createMockResponse = <T>(data: T): ApiResponse<T> => ({
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: {}
});

// Simulate async API calls with Promise
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Enhanced getBounceEmails with pagination support
export const getBounceEmails = async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<BounceEmail>>> => {
    await delay();
    
    // Convert all audit trail data
    let filteredData = BounceEmailData.map(convertBounceEmailData);
    
    // Apply search filter
    if (params?.search) {
        const searchTerm = params.search.toLowerCase();
        filteredData = filteredData.filter(bounceEmail => 
            (bounceEmail.email || '').toLowerCase().includes(searchTerm) ||
            (bounceEmail.reason || '').toLowerCase().includes(searchTerm) ||
            (bounceEmail.datetime || '').toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply date range filter if specified
    if (params?.filters?.dateRange) {
        const { from, to } = params.filters.dateRange;
        if (from) {
            // Create date object and set to start of day (00:00:00)
            const fromDate = new Date(from);
            fromDate.setHours(0, 0, 0, 0);
            
            filteredData = filteredData.filter(bounceEmail => 
                new Date(bounceEmail.datetime) >= fromDate
            );
        }
        if (to) {
            // Create date object and set to end of day (23:59:59.999)
            const toDate = new Date(to);
            toDate.setHours(23, 59, 59, 999);
            
            filteredData = filteredData.filter(bounceEmail => 
                new Date(bounceEmail.datetime) <= toDate
            );
        }
    }
    
    // Apply sorting
    if (params?.sortBy) {
        filteredData.sort((a, b) => {
            const aVal = a[params.sortBy as keyof BounceEmail];
            const bVal = b[params.sortBy as keyof BounceEmail];
            
            let comparison = 0;
            if (aVal > bVal) comparison = 1;
            if (aVal < bVal) comparison = -1;
            
            return params.sortOrder === 'desc' ? -comparison : comparison;
        });
    }
    
    // Calculate pagination
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 10;
    const total = filteredData.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    // Get paginated data
    const paginatedData = filteredData.slice(startIndex, endIndex);
    
    const response: PaginatedResponse<BounceEmail> = {
        data: paginatedData,
        pagination: {
            page,
            pageSize,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        },
        meta: {
            searchTerm: params?.search,
            sortBy: params?.sortBy,
            sortOrder: params?.sortOrder,
            appliedFilters: params?.filters,
        },
    };
    
    return createMockResponse(response);
};

// Legacy method for backward compatibility
export const getAllBounceEmails = async (): Promise<ApiResponse<BounceEmail[]>> => {
    await delay();
    const convertedData = BounceEmailData.map(convertBounceEmailData);
    return createMockResponse(convertedData);
};

export const createBounceEmail = async (data: Omit<BounceEmail, 'id'> | FormData) => {
    await delay();
    
    // Extract data from FormData if needed
    let bounceEmailData: Partial<BounceEmail>;
    if (data instanceof FormData) {
        bounceEmailData = {
            email: data.get('email') as string,
            reason: data.get('reason') as string,
            datetime: data.get('datetime') as string,
        };
    } else {
        bounceEmailData = data;
    }

    // Create new bounce email with mock ID
    const newBounceEmail: BounceEmail = {
        id: BounceEmailData.length + 1,
        email: bounceEmailData.email || '',
        reason: bounceEmailData.reason || '',
        datetime: bounceEmailData.datetime || new Date().toISOString(),
    };

    // In a real scenario, this would save to database
    // For mock purposes, we'll just return the created bounce email
    return createMockResponse(newBounceEmail);
};

export const getBounceEmail = async (id: number | string) => {
    await delay();
    
    const bounceEmail = BounceEmailData.find(bounceEmail => Number(bounceEmail.id) === Number(id));
    if (!bounceEmail) {
        throw new Error(`BounceEmail with id ${id} not found`);
    }
    
    const convertedBounceEmail = convertBounceEmailData(bounceEmail);
    return createMockResponse(convertedBounceEmail);
};

export const updateBounceEmail = async (id: number | string, data: Omit<BounceEmail, 'id'> | FormData) => {
    await delay();
    
    const bounceEmail = BounceEmailData.find(bounceEmail => Number(bounceEmail.id) === Number(id));
    if (!bounceEmail) {
        throw new Error(`BounceEmail with id ${id} not found`);
    }

    // Extract data from FormData if needed
    let updateData: Partial<BounceEmail>;
    if (data instanceof FormData) {
        updateData = {
            email: data.get('email') as string,
            reason: data.get('reason') as string,
            datetime: data.get('datetime') as string,
        };
    } else {
        updateData = data;
    }

    // Create updated bounce email
    const convertedBounceEmail = convertBounceEmailData(bounceEmail);
    const updatedBounceEmail: BounceEmail = {
        ...convertedBounceEmail,
        ...updateData,
        id: convertedBounceEmail.id, // Ensure id remains as number
    };

    // In a real scenario, this would update the database
    // For mock purposes, we'll just return the updated bounce email
    return createMockResponse(updatedBounceEmail);
};

export const deleteBounceEmail = async (id: number | string) => {
    await delay();

    const bounceEmail = BounceEmailData.find(bounceEmail => Number(bounceEmail.id) === Number(id));
    if (!bounceEmail) {
        throw new Error(`BounceEmail with id ${id} not found`);
    }

    // In a real scenario, this would delete from database
    // For mock purposes, we'll just return success
    return createMockResponse({ message: 'BounceEmail deleted successfully' });
};