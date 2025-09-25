import { countryData } from './mockData';

// Types
export interface Country {
  id: string;
  name: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  statusCode: number;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message: string;
  success: boolean;
  statusCode: number;
  timestamp: string;
}

export interface CountryQuery {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'id';
  sortOrder?: 'asc' | 'desc';
}

// Mock API Service Class
class CountryMockService {
  private data: Country[] = countryData;
  private simulateDelay: boolean = true;
  private delayMs: number = 500; // Simulate network delay

  constructor(options?: { simulateDelay?: boolean; delayMs?: number }) {
    this.simulateDelay = options?.simulateDelay ?? true;
    this.delayMs = options?.delayMs ?? 500;
  }

  // Simulate network delay
  private async delay(ms: number = this.delayMs): Promise<void> {
    if (!this.simulateDelay) return;
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Create standardized API response
  private createResponse<T>(data: T, message: string = 'Success'): ApiResponse<T> {
    return {
      data,
      message,
      success: true,
      statusCode: 200,
      timestamp: new Date().toISOString()
    };
  }

  // Create paginated response
  private createPaginatedResponse<T>(
    data: T[], 
    page: number, 
    limit: number, 
    total: number,
    message: string = 'Success'
  ): PaginatedResponse<T> {
    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      },
      message,
      success: true,
      statusCode: 200,
      timestamp: new Date().toISOString()
    };
  }

  // Get all countries with optional filtering, sorting, and pagination
  async getCountries(query: CountryQuery = {}): Promise<PaginatedResponse<Country>> {
    await this.delay();

    const {
      page = 1,
      limit = 10,
      search = '',
      sortBy = 'name',
      sortOrder = 'asc'
    } = query;

    try {
      // Filter by search term
      let filteredData = this.data;
      if (search) {
        const searchLower = search.toLowerCase();
        filteredData = this.data.filter(country =>
          country.name.toLowerCase().includes(searchLower) ||
          country.id.includes(search)
        );
      }

      // Sort data
      filteredData.sort((a, b) => {
        const aValue = a[sortBy];
        const bValue = b[sortBy];
        
        if (sortOrder === 'asc') {
          return aValue.localeCompare(bValue);
        } else {
          return bValue.localeCompare(aValue);
        }
      });

      // Apply pagination
      const total = filteredData.length;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);

      return this.createPaginatedResponse(
        paginatedData,
        page,
        limit,
        total,
        `Retrieved ${paginatedData.length} countries`
      );

    } catch (error) {
      throw new Error(`Failed to fetch countries: ${error}`);
    }
  }

  // Get all countries without pagination
  async getAllCountries(): Promise<ApiResponse<Country[]>> {
    await this.delay();

    try {
      return this.createResponse(
        this.data,
        `Retrieved ${this.data.length} countries`
      );
    } catch (error) {
      throw new Error(`Failed to fetch all countries: ${error}`);
    }
  }

  // Get country by ID
  async getCountryById(id: string): Promise<ApiResponse<Country | null>> {
    await this.delay();

    try {
      const country = this.data.find(c => c.id === id);
      
      if (!country) {
        return {
          data: null,
          message: `Country with ID '${id}' not found`,
          success: false,
          statusCode: 404,
          timestamp: new Date().toISOString()
        };
      }

      return this.createResponse(country, `Country '${country.name}' retrieved successfully`);
    } catch (error) {
      throw new Error(`Failed to fetch country: ${error}`);
    }
  }

  // Search countries by name
  async searchCountries(searchTerm: string): Promise<ApiResponse<Country[]>> {
    await this.delay();

    try {
      const searchLower = searchTerm.toLowerCase();
      const results = this.data.filter(country =>
        country.name.toLowerCase().includes(searchLower)
      );

      return this.createResponse(
        results,
        `Found ${results.length} countries matching '${searchTerm}'`
      );
    } catch (error) {
      throw new Error(`Failed to search countries: ${error}`);
    }
  }

  // Get countries for dropdown/select (simplified format)
  async getCountriesForDropdown(): Promise<ApiResponse<Array<{ value: string; label: string }>>> {
    await this.delay();

    try {
      const dropdownData = this.data.map(country => ({
        value: country.id,
        label: country.name
      }));

      return this.createResponse(
        dropdownData,
        `Retrieved ${dropdownData.length} countries for dropdown`
      );
    } catch (error) {
      throw new Error(`Failed to fetch countries for dropdown: ${error}`);
    }
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<{ status: string; dataCount: number }>> {
    await this.delay(100); // Shorter delay for health check

    return this.createResponse(
      {
        status: 'healthy',
        dataCount: this.data.length
      },
      'Country service is operational'
    );
  }

  // Configuration methods
  setSimulateDelay(enabled: boolean): void {
    this.simulateDelay = enabled;
  }

  setDelayMs(ms: number): void {
    this.delayMs = ms;
  }

  // Get service info
  getServiceInfo(): { 
    totalCountries: number; 
    simulateDelay: boolean; 
    delayMs: number;
  } {
    return {
      totalCountries: this.data.length,
      simulateDelay: this.simulateDelay,
      delayMs: this.delayMs
    };
  }
}

// Export singleton instance
export const countryMockService = new CountryMockService();

// Export class for custom instances
export { CountryMockService };

// Export default instance
export default countryMockService;
