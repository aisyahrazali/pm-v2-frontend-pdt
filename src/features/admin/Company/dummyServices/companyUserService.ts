import type { CompanyUserData } from '../dummydata/companyUserData';
import { mockCompanyUserData } from '../dummydata/companyUserData';

// Simulate API delay
const simulateApiDelay = (ms: number = 500) => 
  new Promise(resolve => setTimeout(resolve, ms));

// Response interface for paginated data
export interface CompanyUserApiResponse {
  data: CompanyUserData[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Service class for company user operations
export class CompanyUserService {
  // Get all company users with pagination and filtering
  static async getCompanyUsers(params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    filters?: Record<string, string>;
    companyId?: string;
  }): Promise<CompanyUserApiResponse> {
    await simulateApiDelay();

    const {
      page = 1,
      pageSize = 20,
      search = '',
      filters = {},
      companyId
    } = params || {};

    let filteredData = [...mockCompanyUserData];

    // Filter by company if companyId is provided
    if (companyId) {
      filteredData = filteredData.filter(user => user.companyId === companyId);
    }

    // Apply search filter
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      filteredData = filteredData.filter(user =>
        user.fullName.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.role.toLowerCase().includes(searchLower) ||
        (user.department && user.department.toLowerCase().includes(searchLower))
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        filteredData = filteredData.filter(user => {
          const userValue = user[key as keyof CompanyUserData];
          return String(userValue).toLowerCase().includes(value.toLowerCase());
        });
      }
    });

    // Calculate pagination
    const total = filteredData.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    return {
      data: paginatedData,
      total,
      page,
      pageSize,
      totalPages
    };
  }

  // Get company user by ID
  static async getCompanyUserById(id: string): Promise<CompanyUserData | null> {
    await simulateApiDelay();
    return mockCompanyUserData.find(user => user.id === id) || null;
  }

  // Create new company user
  static async createCompanyUser(userData: Omit<CompanyUserData, 'id' | 'no'>): Promise<CompanyUserData> {
    await simulateApiDelay();
    
    const newUser: CompanyUserData = {
      ...userData,
      id: (mockCompanyUserData.length + 1).toString(),
      no: mockCompanyUserData.length + 1
    };
    
    mockCompanyUserData.push(newUser);
    return newUser;
  }

  // Update company user
  static async updateCompanyUser(id: string, userData: Partial<CompanyUserData>): Promise<CompanyUserData | null> {
    await simulateApiDelay();
    
    const index = mockCompanyUserData.findIndex(user => user.id === id);
    if (index === -1) return null;
    
    mockCompanyUserData[index] = { ...mockCompanyUserData[index], ...userData };
    return mockCompanyUserData[index];
  }

  // Delete company user
  static async deleteCompanyUser(id: string): Promise<boolean> {
    await simulateApiDelay();
    
    const index = mockCompanyUserData.findIndex(user => user.id === id);
    if (index === -1) return false;
    
    mockCompanyUserData.splice(index, 1);
    return true;
  }

  // Bulk delete company users
  static async bulkDeleteCompanyUsers(ids: string[]): Promise<boolean> {
    await simulateApiDelay();
    
    try {
      ids.forEach(id => {
        const index = mockCompanyUserData.findIndex(user => user.id === id);
        if (index !== -1) {
          mockCompanyUserData.splice(index, 1);
        }
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  // Export company users data
  static async exportCompanyUsers(ids?: string[]): Promise<CompanyUserData[]> {
    await simulateApiDelay();
    
    if (ids && ids.length > 0) {
      return mockCompanyUserData.filter(user => ids.includes(user.id));
    }
    
    return mockCompanyUserData;
  }

  // Get users by company ID
  static async getUsersByCompanyId(companyId: string): Promise<CompanyUserData[]> {
    await simulateApiDelay();
    return mockCompanyUserData.filter(user => user.companyId === companyId);
  }
}
