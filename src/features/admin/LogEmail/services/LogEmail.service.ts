import { LogEmailData } from "../data/LogEmail.dataMock";
import type { LogEmail } from "../types/LogEmail.types";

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

// Convert mock data to match LogEmail type (string or number id to number id)
const convertLogEmailData = (
    logEmailData: Omit<LogEmail, 'id'> & { id: string | number }
): LogEmail => ({
    ...logEmailData,
    id: typeof logEmailData.id === 'string'
        ? parseInt(logEmailData.id, 10)
        : logEmailData.id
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

// Enhanced getLogEmails with pagination support
export const getLogEmails = async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<LogEmail>>> => {
    await delay();
    
    // Convert all logEmail data
    let filteredData = LogEmailData.map(convertLogEmailData);
    
    // Apply search filter
    if (params?.search) {
        const searchTerm = params.search.toLowerCase();
        filteredData = filteredData.filter(logEmail => 
            (logEmail.email || '').toLowerCase().includes(searchTerm) ||
            (logEmail.subject || '').toLowerCase().includes(searchTerm) ||
            (logEmail.name || '').toLowerCase().includes(searchTerm) ||
            (logEmail.unit_no || '').toLowerCase().includes(searchTerm) ||
            (String(logEmail.module || '')).toLowerCase().includes(searchTerm) ||
            (String(logEmail.status || '')).toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply module filter if specified
    if (params?.filters?.module) {
        const moduleFilter = params.filters.module;
        filteredData = filteredData.filter(logEmail => 
            logEmail.module === moduleFilter
        );
    }

    // Apply status filter if specified
    if (params?.filters?.status) {
        const statusFilter = params.filters.status;
        filteredData = filteredData.filter(logEmail => 
            logEmail.status === statusFilter
        );
    }

    // Apply date range filter if specified
    if (params?.filters?.dateRange) {
        const { from, to } = params.filters.dateRange;
        if (from) {
            // Create date object and set to start of day (00:00:00)
            const fromDate = new Date(from);
            fromDate.setHours(0, 0, 0, 0);
            
            filteredData = filteredData.filter(logEmail => 
                new Date(logEmail.datetime) >= fromDate
            );
        }
        if (to) {
            // Create date object and set to end of day (23:59:59.999)
            const toDate = new Date(to);
            toDate.setHours(23, 59, 59, 999);
            
            filteredData = filteredData.filter(logEmail => 
                new Date(logEmail.datetime) <= toDate
            );
        }
    }
    
    // Apply sorting
    if (params?.sortBy) {
        filteredData.sort((a, b) => {
            const aVal = a[params.sortBy as keyof LogEmail];
            const bVal = b[params.sortBy as keyof LogEmail];
            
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
    
    const response: PaginatedResponse<LogEmail> = {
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
export const getAllLogEmails = async (): Promise<ApiResponse<LogEmail[]>> => {
    await delay();
    const convertedData = LogEmailData.map(convertLogEmailData);
    return createMockResponse(convertedData);
};

export const createLogEmail = async (data: Omit<LogEmail, 'id'> | FormData) => {
    await delay();
    
    // Extract data from FormData if needed
    let logEmailData: Partial<LogEmail>;
    if (data instanceof FormData) {
        logEmailData = {
            name: data.get('name') as string,
            email: data.get('email') as string,
            subject: data.get('subject') as string,
            unit_no: data.get('unit_no') as string,
            datetime: data.get('datetime') as string,
            module: data.get('module') ? Number(data.get('module')) : 0,
            status: data.get('status') ? Number(data.get('status')) : 0,
        };
    } else {
        logEmailData = data;
    }

    // Create new logEmail with mock ID and timestamps
    const newLogEmail: LogEmail = {
        id: LogEmailData.length + 1,
        name: logEmailData.name || '',
        email: logEmailData.email || '',
        subject: logEmailData.subject || '',
        unit_no: logEmailData.unit_no || '',
        datetime: logEmailData.datetime || new Date().toISOString(),
        module: logEmailData.module || 0,
        status: logEmailData.status || 0
    };

    // In a real scenario, this would save to database
    // For mock purposes, we'll just return the created logEmail
    return createMockResponse(newLogEmail);
};

export const getLogEmail = async (id: number | string) => {
    await delay();
    
    const logEmail = LogEmailData.find(logEmail => Number(logEmail.id) === Number(id));
    if (!logEmail) {
        throw new Error(`LogEmail with id ${id} not found`);
    }
    
    const convertedLogEmail = convertLogEmailData(logEmail);
    return createMockResponse(convertedLogEmail);
};

export const updateLogEmail = async (id: number | string, data: Omit<LogEmail, 'id'> | FormData) => {
    await delay();
    
    const logEmail = LogEmailData.find(logEmail => Number(logEmail.id) === Number(id));
    if (!logEmail) {
        throw new Error(`LogEmail with id ${id} not found`);
    }

    // Extract data from FormData if needed
    let updateData: Partial<LogEmail>;
    if (data instanceof FormData) {
        updateData = {
            name: data.get('name') as string,
            email: data.get('email') as string,
            subject: data.get('subject') as string,
            unit_no: data.get('unit_no') as string,
            datetime: data.get('datetime') as string,
            module: data.get('module') ? Number(data.get('module')) : undefined,
            status: data.get('status') ? Number(data.get('status')) : undefined,
        };
    } else {
        updateData = data;
    }

    // Create updated logEmail
    const convertedLogEmail = convertLogEmailData(logEmail);
    const updatedLogEmail: LogEmail = {
        ...convertedLogEmail,
        ...updateData,
        id: convertedLogEmail.id, // Ensure id remains as number
    };

    // In a real scenario, this would update the database
    // For mock purposes, we'll just return the updated logEmail
    return createMockResponse(updatedLogEmail);
};

export const deleteLogEmail = async (id: number | string) => {
    await delay();

    const logEmail = LogEmailData.find(logEmail => Number(logEmail.id) === Number(id));
    if (!logEmail) {
        throw new Error(`LogEmail with id ${id} not found`);
    }

    // In a real scenario, this would delete from database
    // For mock purposes, we'll just return success
    return createMockResponse({ message: 'LogEmail deleted successfully' });
};