// services/siteService.ts
import type { Site } from "../types/Site.type";

// ==========================================
// MOCK DATA
// ==========================================

export const mockSiteData: Site[] = [
    {
        id: '1',
        siteId: 'S001',
        siteName: 'Pavilion Residences',
        abbreviation: 'PR',
        address: 'Jalan Bukit Bintang, 55100 Kuala Lumpur, Malaysia',
        siteType: 'Residential',
        totalProperties: 450,
        status: 'Active'
    },
    {
        id: '2',
        siteId: 'S002',
        siteName: 'Mont Kiara Palma',
        abbreviation: 'MKP',
        address: 'Jalan Kiara 3, Mont Kiara, 50480 Kuala Lumpur, Malaysia',
        siteType: 'Residential',
        totalProperties: 320,
        status: 'Active'
    },
    {
        id: '3',
        siteId: 'S003',
        siteName: 'Suria KLCC Mall',
        abbreviation: 'SKLCC',
        address: 'Jalan Ampang, 50088 Kuala Lumpur, Malaysia',
        siteType: 'Commercial',
        totalProperties: 85,
        status: 'Active'
    },
    {
        id: '4',
        siteId: 'S004',
        siteName: 'Tropicana Grande',
        abbreviation: 'TG',
        address: 'Jalan PJU 1A/46, Ara Damansara, 47301 Petaling Jaya, Selangor',
        siteType: 'Mixed Development',
        totalProperties: 180,
        status: 'Active'
    },
    {
        id: '5',
        siteId: 'S005',
        siteName: 'Banyan Tree Residences',
        abbreviation: 'BTR',
        address: 'Jalan Conlay, 50450 Kuala Lumpur, Malaysia',
        siteType: 'Residential',
        totalProperties: 275,
        status: 'Inactive'
    },
    {
        id: '6',
        siteId: 'S006',
        siteName: 'Menara IGB Commerce',
        abbreviation: 'MIC',
        address: 'Mid Valley City, Lingkaran Syed Putra, 59200 Kuala Lumpur',
        siteType: 'Commercial',
        totalProperties: 120,
        status: 'Active'
    },
    {
        id: '7',
        siteId: 'S007',
        siteName: 'Desa ParkCity',
        abbreviation: 'DPC',
        address: 'Jalan Intisari Perdana, Desa ParkCity, 52200 Kepong, Kuala Lumpur',
        siteType: 'Residential',
        totalProperties: 95,
        status: 'Active'
    },
    {
        id: '8',
        siteId: 'S008',
        siteName: '1 Utama Shopping Centre',
        abbreviation: '1USC',
        address: '1, Lebuh Bandar Utama, Bandar Utama, 47800 Petaling Jaya, Selangor',
        siteType: 'Commercial',
        totalProperties: 200,
        status: 'Active'
    },
    {
        id: '9',
        siteId: 'S009',
        siteName: 'Shah Alam Industrial Park',
        abbreviation: 'SAIP',
        address: 'Persiaran Jubli Perak, Seksyen 23, 40300 Shah Alam, Selangor',
        siteType: 'Industrial',
        totalProperties: 65,
        status: 'Active'
    },
    {
        id: '10',
        siteId: 'S010',
        siteName: 'Universiti Malaya Campus',
        abbreviation: 'UMC',
        address: 'Jalan Pantai Baharu, 59990 Kuala Lumpur, Malaysia',
        siteType: 'Institutional',
        totalProperties: 45,
        status: 'Active'
    },
    {
        id: '11',
        siteId: 'S011',
        siteName: 'Bandar Sri Sendayan',
        abbreviation: 'BSS',
        address: 'Bandar Sri Sendayan, 71950 Seremban, Negeri Sembilan',
        siteType: 'Township',
        totalProperties: 520,
        status: 'Inactive'
    },
    {
        id: '12',
        siteId: 'S012',
        siteName: 'Hospital Kuala Lumpur',
        abbreviation: 'HKL',
        address: 'Jalan Pahang, 53000 Kuala Lumpur, Malaysia',
        siteType: 'Institutional',
        totalProperties: 25,
        status: 'Active'
    },
    {
        id: '13',
        siteId: 'S013',
        siteName: 'Sunway Pyramid',
        abbreviation: 'SP',
        address: '3, Jalan PJS 11/15, Bandar Sunway, 47500 Subang Jaya, Selangor',
        siteType: 'Commercial',
        totalProperties: 150,
        status: 'Active'
    },
    {
        id: '14',
        siteId: 'S014',
        siteName: 'The Gardens Mall',
        abbreviation: 'TGM',
        address: 'Mid Valley City, Lingkaran Syed Putra, 59200 Kuala Lumpur',
        siteType: 'Commercial',
        totalProperties: 200,
        status: 'Active'
    },
    {
        id: '15',
        siteId: 'S015',
        siteName: 'The Curve',
        abbreviation: 'TC',
        address: '6, Jalan PJU 7/3, Mutiara Damansara, 47800 Petaling Jaya, Selangor',
        siteType: 'Commercial',
        totalProperties: 180,
        status: 'Active'
    },
    {
        id: '16',
        siteId: 'S016',
        siteName: 'Empire City',
        abbreviation: 'EC',
        address: 'Jalan Tun Razak, 50400 Kuala Lumpur, Malaysia',
        siteType: 'Mixed Development',
        totalProperties: 300,
        status: 'Active'
    },
    {
        id: '17',
        siteId: 'S017',
        siteName: 'The Starling Mall',
        abbreviation: 'TSM',
        address: 'Jalan SS 21/37, Damansara Utama, 47400 Petaling Jaya, Selangor',
        siteType: 'Commercial',
        totalProperties: 220,
        status: 'Active'
    },
    {
        id: '18',
        siteId: 'S018',
        siteName: 'The Sphere',
        abbreviation: 'TS',
        address: 'Jalan PJU 1A/46, Ara Damansara, 47301 Petaling Jaya, Selangor',
        siteType: 'Commercial',
        totalProperties: 250,
        status: 'Active'
    },
    {
        id: '19',
        siteId: 'S019',
        siteName: 'The Gardens by the Bay',
        abbreviation: 'GBB',
        address: '18 Marina Gardens Dr, 018953 Singapore',
        siteType: 'Commercial',
        totalProperties: 300,
        status: 'Active'
    },
    {
        id: '20',
        siteId: 'S020',
        siteName: 'Marina Bay Sands',
        abbreviation: 'MBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '21',
        siteId: 'S021',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '22',
        siteId: 'S022',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '23',
        siteId: 'S023',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '24',
        siteId: 'S024',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '25',
        siteId: 'S025',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '26',
        siteId: 'S026',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '27',
        siteId: 'S027',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '28',
        siteId: 'S028',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '29',
        siteId: 'S029',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '30',
        siteId: 'S030',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    },
    {
        id: '31',
        siteId: 'S031',
        siteName: 'The Shoppes at Marina Bay Sands',
        abbreviation: 'TSMBS',
        address: '10 Bayfront Ave, 018956 Singapore',
        siteType: 'Commercial',
        totalProperties: 500,
        status: 'Active'
    }
];


export const SiteService = {
    async getSites(): Promise<Site[]> {
        // 🔹 For now return mock
        return new Promise((resolve) => {
            setTimeout(() => resolve(mockSiteData), 500);
        });

        // 🔹 Later, call real API
        // const response = await apiClient.get<Site[]>("/sites");
        // return response.data;
    },
};
