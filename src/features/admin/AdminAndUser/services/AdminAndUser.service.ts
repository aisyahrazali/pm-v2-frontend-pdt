import { AdminData } from "../data/AdminAndUser.dataMock";
import type { Admin } from "../types/AdminAndUser.types";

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

// Convert mock data to match Admin type (string or number id to number id)
const convertAdminData = (
    adminData: Omit<Admin, 'id'> & { id: string | number }
): Admin => ({
    ...adminData,
    id: typeof adminData.id === 'string'
        ? parseInt(adminData.id, 10)
        : adminData.id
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

// Enhanced getAdmins with pagination support (renamed for consistency)
export const getAdmins = async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<Admin>>> => {
    await delay();
    
    // Convert all admin data
    let filteredData = AdminData.map(convertAdminData);
    
    // Apply search filter
    if (params?.search) {
        const searchTerm = params.search.toLowerCase();
        filteredData = filteredData.filter(admin => 
            (admin.username || '').toLowerCase().includes(searchTerm) ||
            (admin.email || '').toLowerCase().includes(searchTerm) ||
            (admin.role || '').toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply role filter if specified
    if (params?.filters?.role) {
        const roleFilter = params.filters.role;
        filteredData = filteredData.filter(admin => 
            admin.role === roleFilter
        );
    }

    // Apply status filter if specified
    if (params?.filters?.status) {
        const statusFilter = params.filters.status;
        if (statusFilter === 'active') {
            filteredData = filteredData.filter(admin => admin.is_active);
        } else if (statusFilter === 'inactive') {
            filteredData = filteredData.filter(admin => !admin.is_active);
        }
    }
    
    // Apply sorting
    if (params?.sortBy) {
        filteredData.sort((a, b) => {
            const aVal = a[params.sortBy as keyof Admin];
            const bVal = b[params.sortBy as keyof Admin];
            
            // Handle undefined/null values
            if (aVal === undefined || aVal === null) return 1;
            if (bVal === undefined || bVal === null) return -1;
            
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
    
    const response: PaginatedResponse<Admin> = {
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
export const getAllAdmins = async (): Promise<ApiResponse<Admin[]>> => {
    await delay();
    const convertedData = AdminData.map(convertAdminData);
    return createMockResponse(convertedData);
};

export const createAdmin = async (data: Omit<Admin, 'id'> | FormData) => {
    await delay();
    
    // Extract data from FormData if needed
    let adminData: Partial<Admin>;
    if (data instanceof FormData) {
        adminData = {
            username: data.get('username') as string,
            email: data.get('email') as string,
            role: data.get('role') as string,
            is_active: data.get('is_active') === 'true',
            is_superuser: data.get('is_superuser') === 'true',
            is_verified: data.get('is_verified') === 'true',
        };
    } else {
        adminData = data;
    }

    // Generate new ID
    const maxId = Math.max(...AdminData.map(a => parseInt(a.id, 10)));
    const newId = maxId + 1;

    // Create new admin with proper timestamps
    const newAdmin: Admin = {
        id: newId,
        username: adminData.username || '',
        email: adminData.email || '',
        role: adminData.role || '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        last_login: adminData.last_login || '',
        is_active: adminData.is_active ?? true,
        is_superuser: adminData.is_superuser ?? false,
        is_verified: adminData.is_verified ?? false,
    };

    // Add to mock data (in real app, this would be an API call)
    const mockAdmin = {
        ...newAdmin,
        id: newId.toString(),
        last_login: newAdmin.last_login || ''  // Ensure last_login is always a string
    };
    AdminData.push(mockAdmin);

    return createMockResponse(newAdmin);
};

export const getAdmin = async (id: number | string) => {
    await delay();
    
    const admin = AdminData.find(admin => Number(admin.id) === Number(id));
    if (!admin) {
        throw new Error(`Admin with id ${id} not found`);
    }
    
    const convertedAdmin = convertAdminData(admin);
    return createMockResponse(convertedAdmin);
};

export const updateAdmin = async (id: number | string, data: Omit<Admin, 'id'> | FormData) => {
    await delay();
    
    const adminIndex = AdminData.findIndex(admin => Number(admin.id) === Number(id));
    if (adminIndex === -1) {
        throw new Error(`Admin with id ${id} not found`);
    }

    // Extract data from FormData if needed
    let updateData: Partial<Admin>;
    if (data instanceof FormData) {
        updateData = {
            username: data.get('username') as string,
            email: data.get('email') as string,
            role: data.get('role') as string,
            is_active: data.get('is_active') === 'true',
            is_superuser: data.get('is_superuser') === 'true',
            is_verified: data.get('is_verified') === 'true',
        };
    } else {
        updateData = data;
    }

    // Update admin data
    AdminData[adminIndex] = {
        ...AdminData[adminIndex],
        ...updateData,
        id: String(id),
        updated_at: new Date().toISOString(),
    };

    const updatedAdmin: Admin = convertAdminData(AdminData[adminIndex]);
    return createMockResponse(updatedAdmin);
};

export const deleteAdmin = async (id: number | string) => {
    await delay();

    const adminIndex = AdminData.findIndex(admin => Number(admin.id) === Number(id));
    if (adminIndex === -1) {
        throw new Error(`Admin with id ${id} not found`);
    }

    // Remove admin from mock data
    AdminData.splice(adminIndex, 1);

    return createMockResponse({ message: 'Admin deleted successfully' });
};

// Bulk delete admins
export const bulkDeleteAdmins = async (ids: number[]): Promise<ApiResponse<boolean>> => {
    await delay();
    
    // Remove all admins with matching IDs
    for (let i = AdminData.length - 1; i >= 0; i--) {
        if (ids.includes(parseInt(AdminData[i].id, 10))) {
            AdminData.splice(i, 1);
        }
    }
    
    return createMockResponse(true);
};