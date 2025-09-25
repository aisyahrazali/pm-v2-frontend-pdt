import { AuditTrailData } from "../data/AuditTrail.dataMock";
import type { AuditTrail } from "../types/AuditTrail.types";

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

// Convert mock data to match AuditTrail type (string or number id to number id)
const convertAuditTrailData = (
    auditTrailData: Omit<AuditTrail, 'id'> & { id: string | number }
): AuditTrail => ({
    ...auditTrailData,
    id: typeof auditTrailData.id === 'string'
        ? parseInt(auditTrailData.id, 10)
        : auditTrailData.id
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

// Enhanced getAuditTrails with pagination support
export const getAuditTrails = async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<AuditTrail>>> => {
    await delay();
    
    // Convert all audit trail data
    let filteredData = AuditTrailData.map(convertAuditTrailData);
    
    // Apply search filter
    if (params?.search) {
        const searchTerm = params.search.toLowerCase();
        filteredData = filteredData.filter(auditTrail => 
            (auditTrail.name || '').toLowerCase().includes(searchTerm) ||
            (auditTrail.unit_no || '').toLowerCase().includes(searchTerm) ||
            (auditTrail.action || '').toLowerCase().includes(searchTerm) ||
            (String(auditTrail.module || '')).toLowerCase().includes(searchTerm) ||
            (String(auditTrail.platform || '')).toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply module filter if specified
    if (params?.filters?.module) {
        const moduleFilter = params.filters.module;
        filteredData = filteredData.filter(auditTrail => 
            auditTrail.module === moduleFilter
        );
    }

    // Apply platform filter if specified
    if (params?.filters?.platform) {
        const platformFilter = params.filters.platform;
        filteredData = filteredData.filter(auditTrail => 
            auditTrail.platform === platformFilter
        );
    }

    // Apply date range filter if specified
    if (params?.filters?.dateRange) {
        const { from, to } = params.filters.dateRange;
        if (from) {
            // Create date object and set to start of day (00:00:00)
            const fromDate = new Date(from);
            fromDate.setHours(0, 0, 0, 0);
            
            filteredData = filteredData.filter(auditTrail => 
                new Date(auditTrail.datetime) >= fromDate
            );
        }
        if (to) {
            // Create date object and set to end of day (23:59:59.999)
            const toDate = new Date(to);
            toDate.setHours(23, 59, 59, 999);
            
            filteredData = filteredData.filter(auditTrail => 
                new Date(auditTrail.datetime) <= toDate
            );
        }
    }
    
    // Apply sorting
    if (params?.sortBy) {
        filteredData.sort((a, b) => {
            const aVal = a[params.sortBy as keyof AuditTrail];
            const bVal = b[params.sortBy as keyof AuditTrail];
            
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
    
    const response: PaginatedResponse<AuditTrail> = {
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
export const getAllAuditTrails = async (): Promise<ApiResponse<AuditTrail[]>> => {
    await delay();
    const convertedData = AuditTrailData.map(convertAuditTrailData);
    return createMockResponse(convertedData);
};

export const createAuditTrail = async (data: Omit<AuditTrail, 'id'> | FormData) => {
    await delay();
    
    // Extract data from FormData if needed
    let auditTrailData: Partial<AuditTrail>;
    if (data instanceof FormData) {
        auditTrailData = {
            name: data.get('name') as string,
            unit_no: data.get('unit_no') as string,
            datetime: data.get('datetime') as string,
            platform: data.get('platform') ? Number(data.get('platform')) : 1,
            module: data.get('module') ? Number(data.get('module')) : 1,
            action: data.get('action') as string,
        };
    } else {
        auditTrailData = data;
    }

    // Create new audit trail with mock ID
    const newAuditTrail: AuditTrail = {
        id: AuditTrailData.length + 1,
        name: auditTrailData.name || '',
        unit_no: auditTrailData.unit_no || '',
        datetime: auditTrailData.datetime || new Date().toISOString(),
        platform: auditTrailData.platform || 1,
        module: auditTrailData.module || 1,
        action: auditTrailData.action || ''
    };

    // In a real scenario, this would save to database
    // For mock purposes, we'll just return the created audit trail
    return createMockResponse(newAuditTrail);
};

export const getAuditTrail = async (id: number | string) => {
    await delay();
    
    const auditTrail = AuditTrailData.find(auditTrail => Number(auditTrail.id) === Number(id));
    if (!auditTrail) {
        throw new Error(`AuditTrail with id ${id} not found`);
    }
    
    const convertedAuditTrail = convertAuditTrailData(auditTrail);
    return createMockResponse(convertedAuditTrail);
};

export const updateAuditTrail = async (id: number | string, data: Omit<AuditTrail, 'id'> | FormData) => {
    await delay();
    
    const auditTrail = AuditTrailData.find(auditTrail => Number(auditTrail.id) === Number(id));
    if (!auditTrail) {
        throw new Error(`AuditTrail with id ${id} not found`);
    }

    // Extract data from FormData if needed
    let updateData: Partial<AuditTrail>;
    if (data instanceof FormData) {
        updateData = {
            name: data.get('name') as string,
            unit_no: data.get('unit_no') as string,
            datetime: data.get('datetime') as string,
            platform: data.get('platform') ? Number(data.get('platform')) : undefined,
            module: data.get('module') ? Number(data.get('module')) : undefined,
            action: data.get('action') as string,
        };
    } else {
        updateData = data;
    }

    // Create updated audit trail
    const convertedAuditTrail = convertAuditTrailData(auditTrail);
    const updatedAuditTrail: AuditTrail = {
        ...convertedAuditTrail,
        ...updateData,
        id: convertedAuditTrail.id, // Ensure id remains as number
    };

    // In a real scenario, this would update the database
    // For mock purposes, we'll just return the updated audit trail
    return createMockResponse(updatedAuditTrail);
};

export const deleteAuditTrail = async (id: number | string) => {
    await delay();

    const auditTrail = AuditTrailData.find(auditTrail => Number(auditTrail.id) === Number(id));
    if (!auditTrail) {
        throw new Error(`AuditTrail with id ${id} not found`);
    }

    // In a real scenario, this would delete from database
    // For mock purposes, we'll just return success
    return createMockResponse({ message: 'AuditTrail deleted successfully' });
};