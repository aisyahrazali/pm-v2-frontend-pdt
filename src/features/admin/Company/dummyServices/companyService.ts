import type { CompanyData } from '../dummydata/companyData';
import { mockCompanyData } from '../dummydata/companyData';

// Simulate API delay
const simulateApiDelay = (ms: number = 500) => 
  new Promise(resolve => setTimeout(resolve, ms));

// Response interface for paginated data
export interface CompanyApiResponse {
  data: CompanyData[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Service class for company operations
export class CompanyService {
  // Get all companies with pagination and filtering
  static async getCompanies(params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    filters?: Record<string, string>;
  }): Promise<CompanyApiResponse> {
    await simulateApiDelay();

    const {
      page = 1,
      pageSize = 20,
      search = '',
      filters = {}
    } = params || {};

    let filteredData = [...mockCompanyData];

    // Apply search filter
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      filteredData = filteredData.filter(company =>
        company.name.toLowerCase().includes(searchLower) ||
        company.company_col2.toLowerCase().includes(searchLower) ||
        company.company_col4.toLowerCase().includes(searchLower) ||
        company.company_col5.toLowerCase().includes(searchLower)
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        filteredData = filteredData.filter(company => {
          const companyValue = company[key as keyof CompanyData];
          return String(companyValue).toLowerCase().includes(value.toLowerCase());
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

  // Get company by ID
  static async getCompanyById(id: string): Promise<CompanyData | null> {
    await simulateApiDelay();
    return mockCompanyData.find(company => company.id === id) || null;
  }

  // Create new company
  static async createCompany(companyData: Omit<CompanyData, 'id' | 'no'>): Promise<CompanyData> {
    await simulateApiDelay();
    
    const newCompany: CompanyData = {
      ...companyData,
      id: (mockCompanyData.length + 1).toString(),
      no: mockCompanyData.length + 1
    };
    
    mockCompanyData.push(newCompany);
    return newCompany;
  }

  // Update company
  static async updateCompany(id: string, companyData: Partial<CompanyData>): Promise<CompanyData | null> {
    await simulateApiDelay();
    
    const index = mockCompanyData.findIndex(company => company.id === id);
    if (index === -1) return null;
    
    mockCompanyData[index] = { ...mockCompanyData[index], ...companyData };
    return mockCompanyData[index];
  }

  // Delete company
  static async deleteCompany(id: string): Promise<boolean> {
    await simulateApiDelay();
    
    const index = mockCompanyData.findIndex(company => company.id === id);
    if (index === -1) return false;
    
    mockCompanyData.splice(index, 1);
    return true;
  }

  // Bulk delete companies
  static async bulkDeleteCompanies(ids: string[]): Promise<boolean> {
    await simulateApiDelay();
    
    try {
      ids.forEach(id => {
        const index = mockCompanyData.findIndex(company => company.id === id);
        if (index !== -1) {
          mockCompanyData.splice(index, 1);
        }
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  // Export companies data
  static async exportCompanies(ids?: string[]): Promise<CompanyData[]> {
    await simulateApiDelay();
    
    if (ids && ids.length > 0) {
      return mockCompanyData.filter(company => ids.includes(company.id));
    }
    
    return mockCompanyData;
  }
}
