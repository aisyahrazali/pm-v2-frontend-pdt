// services/companyService.ts
import apiClient from "../../../../utils/apiClient";
import type { Company, CompanyListResponse } from "../types/Company.Type";

// ==========================================
// MOCK DATA
// ==========================================

export const mockCompanyData: Company[] = [
    {
        id: '1',
        company_name: 'Pavilion Residences',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z',
    },
    {
        id: '2',
        company_name: 'Mont Kiara Palma',
        project_type: 'RESIDENTIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z',
    },
    {
        id: '2',
        company_name: 'Mont Kiara Palma',
        project_type: 'RESIDENTIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z',
    },
    {
        id: '3',
        company_name: 'Suria KLCC Mall',
        project_type: 'COMMERCIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z',
    },
    {
        id: '3',
        company_name: 'Suria KLCC Mall',
        project_type: 'COMMERCIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z',
    },
    {
        id: '4',
        company_name: 'Tropicana Grande',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '5',
        company_name: 'Banyan Tree Residences',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '6',
        company_name: 'Menara IGB Commerce',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '7',
        company_name: 'Desa ParkCity',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '7',
        company_name: 'Desa ParkCity',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '8',
        company_name: '1 Utama Shopping Centre',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '9',
        company_name: 'Shah Alam Industrial Park',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '10',
        company_name: 'Universiti Malaya Campus',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '11',
        company_name: 'Bandar Sri Sendayan',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '12',
        company_name: 'Hospital Kuala Lumpur',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '13',
        company_name: 'Sunway Pyramid',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '14',
        company_name: 'The Gardens Mall',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '15',
        company_name: 'The Curve',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '16',
        company_name: 'IOI City Mall',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '17',
        company_name: 'The Starling Mall',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '18',
        company_name: 'The Sphere',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '19',
        company_name: 'The Gardens by the Bay',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '20',
        company_name: 'Marina Bay Sands',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '21',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '22',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '23',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '24',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'BOTH',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '25',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'BOTH',
        timezone_id: 1,
        country_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '26',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'RESIDENTIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '27',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'RESIDENTIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '28',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'COMMERCIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '29',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'COMMERCIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '30',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'COMMERCIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    },
    {
        id: '31',
        company_name: 'The Shoppes at Marina Bay Sands',
        project_type: 'COMMERCIAL',
        country_id: 1,
        timezone_id: 1,
        createdAt: '2023-01-01T00:00:00Z'
    }
];


export const CompanyService = {
    async getCompanies(): Promise<Company[]> {
        const response = await apiClient.get<CompanyListResponse>("/company/all");
        return response.data.data.companies;
    },

    async createCompany(newCompany: Omit<Company, "id">): Promise<Company> {
        const response = await apiClient.post<Company>("/company/create", newCompany);
        return response.data;
    },

    async editCompany(id: string, updatedCompany: Partial<Omit<Company, "id">>): Promise<Company> {
        const response = await apiClient.put<Company>(`/company/${id}`, updatedCompany);
        return response.data;
    },
};
