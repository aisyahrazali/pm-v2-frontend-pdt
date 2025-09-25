import { TemplateData } from "../data/Template.dataMock";
import type { Template } from "../types/Template.types";
import { getCategoryName } from "../types/Template.types";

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

// Convert mock data to match Template type (string or number id to number id)
const convertTemplateData = (
    templateData: Omit<Template, 'id'> & { id: string | number }
): Template => ({
    ...templateData,
    id: typeof templateData.id === 'string'
        ? parseInt(templateData.id, 10)
        : templateData.id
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

// Enhanced getTemplates with pagination support
export const getTemplates = async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<Template>>> => {
    await delay();
    
    // Convert all template data
    let filteredData = TemplateData.map(convertTemplateData);
    
    // Apply search filter
    if (params?.search) {
        const searchTerm = params.search.toLowerCase();
        filteredData = filteredData.filter(template => 
            template.name.toLowerCase().includes(searchTerm) ||
            template.subject.toLowerCase().includes(searchTerm) ||
            template.template.toLowerCase().includes(searchTerm) ||
            template.parameters.toLowerCase().includes(searchTerm) ||
            getCategoryName(template.category).toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply category filter if specified
    if (params?.filters?.category) {
        const categoryFilter = params.filters.category;
        if (typeof categoryFilter === 'string') {
            // Filter by category name
            filteredData = filteredData.filter(template => 
                getCategoryName(template.category).toLowerCase() === categoryFilter.toLowerCase()
            );
        } else if (typeof categoryFilter === 'number') {
            // Filter by category index
            filteredData = filteredData.filter(template => 
                template.category === categoryFilter
            );
        }
    }
    
    // Apply sorting
    if (params?.sortBy) {
        filteredData.sort((a, b) => {
            const aVal = a[params.sortBy as keyof Template];
            const bVal = b[params.sortBy as keyof Template];
            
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
    
    const response: PaginatedResponse<Template> = {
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
export const getAllTemplates = async (): Promise<ApiResponse<Template[]>> => {
    await delay();
    const convertedData = TemplateData.map(convertTemplateData);
    return createMockResponse(convertedData);
};

export const createTemplate = async (data: Omit<Template, 'id'> | FormData) => {
    await delay();
    
    // Extract data from FormData if needed
    let templateData: Partial<Template>;
    if (data instanceof FormData) {
        templateData = {
            name: data.get('name') as string,
            subject: data.get('subject') as string,
            template: data.get('template') as string,
            parameters: data.get('parameters') as string,
            category: data.get('category') ? Number(data.get('category')) : 1,
        };
    } else {
        templateData = data;
    }

    // Create new template with mock ID and timestamps
    const newTemplate: Template = {
        id: TemplateData.length + 1,
        name: templateData.name || '',
        subject: templateData.subject || '',
        template: templateData.template || '',
        parameters: templateData.parameters || '',
        category: templateData.category || 1, // Default to neighbour category
    };

    // In a real scenario, this would save to database
    // For mock purposes, we'll just return the created template
    return createMockResponse(newTemplate);
};

export const getTemplate = async (id: number | string) => {
    await delay();
    
    const template = TemplateData.find(template => Number(template.id) === Number(id));
    if (!template) {
        throw new Error(`Template with id ${id} not found`);
    }
    
    const convertedTemplate = convertTemplateData(template);
    return createMockResponse(convertedTemplate);
};

export const updateTemplate = async (id: number | string, data: Omit<Template, 'id'> | FormData) => {
    await delay();
    
    const template = TemplateData.find(template => Number(template.id) === Number(id));
    if (!template) {
        throw new Error(`Template with id ${id} not found`);
    }

    // Extract data from FormData if needed
    let updateData: Partial<Template>;
    if (data instanceof FormData) {
        updateData = {
            name: data.get('name') as string,
            subject: data.get('subject') as string,
            template: data.get('template') as string,
            parameters: data.get('parameters') as string,
            category: data.get('category') ? Number(data.get('category')) : undefined,
        };
    } else {
        updateData = data;
    }

    // Create updated template
    const convertedTemplate = convertTemplateData(template);
    const updatedTemplate: Template = {
        ...convertedTemplate,
        ...updateData,
        id: convertedTemplate.id, // Ensure id remains as number
    };

    // In a real scenario, this would update the database
    // For mock purposes, we'll just return the updated template
    return createMockResponse(updatedTemplate);
};

export const deleteTemplate = async (id: number | string) => {
    await delay();

    const template = TemplateData.find(template => Number(template.id) === Number(id));
    if (!template) {
        throw new Error(`Template with id ${id} not found`);
    }

    // In a real scenario, this would delete from database
    // For mock purposes, we'll just return success
    return createMockResponse({ message: 'Template deleted successfully' });
};