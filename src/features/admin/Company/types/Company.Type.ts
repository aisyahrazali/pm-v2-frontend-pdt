export interface Company {
    id: string;
    company_name: string;
    project_type: 'BOTH' | 'RESIDENTIAL' | 'COMMERCIAL';
    country_id: number | null;
    timezone_id: number | null;
    createdAt: string;
}


export interface CompanyListResponse {
  status: boolean;
  message: string;
  data: {
    companies: Company[];
    total_companies: number;
    total_routes: number;
  };
}