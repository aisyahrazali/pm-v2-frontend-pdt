import { type DayHours, type WeeklyHours } from '../../../../components/ui/weekly-hours-input';

// Site data interface
export interface SiteData {
  id: string;
  siteId: string;
  siteName: string;
  abbreviation: string;
  address: string;
  siteType: string;
  totalProperties: number;
  status: string;
}

// Malaysian states list
export const MALAYSIAN_STATES = [
  { value: "Kuala Lumpur", label: "Kuala Lumpur" },
  { value: "Selangor", label: "Selangor" },
  { value: "Penang", label: "Penang" },
  { value: "Johor", label: "Johor" },
  { value: "Perak", label: "Perak" },
  { value: "Kedah", label: "Kedah" },
  { value: "Kelantan", label: "Kelantan" },
  { value: "Terengganu", label: "Terengganu" },
  { value: "Pahang", label: "Pahang" },
  { value: "Negeri Sembilan", label: "Negeri Sembilan" },
  { value: "Melaka", label: "Melaka" },
  { value: "Perlis", label: "Perlis" },
  { value: "Sabah", label: "Sabah" },
  { value: "Sarawak", label: "Sarawak" },
  { value: "Labuan", label: "Labuan" },
  { value: "Putrajaya", label: "Putrajaya" }
];

// Site type options
export const SITE_TYPE_OPTIONS = [
  { value: "Residential", label: "Residential" },
  { value: "Commercial", label: "Commercial" },
  { value: "Mixed Development", label: "Mixed Development" },
  { value: "Industrial", label: "Industrial" },
  { value: "Institutional", label: "Institutional" },
  { value: "Township", label: "Township" }
];

// Default hours configuration
export const DEFAULT_DAY_HOURS: DayHours = {
  isOpen: false,
  timeslots: []
};

export const DEFAULT_WEEKLY_HOURS: WeeklyHours = {
  monday: { ...DEFAULT_DAY_HOURS },
  tuesday: { ...DEFAULT_DAY_HOURS },
  wednesday: { ...DEFAULT_DAY_HOURS },
  thursday: { ...DEFAULT_DAY_HOURS },
  friday: { ...DEFAULT_DAY_HOURS },
  saturday: { ...DEFAULT_DAY_HOURS },
  sunday: { ...DEFAULT_DAY_HOURS },
  breakHours: {
    isEnabled: false,
    startTime: "12:00",
    endTime: "13:00"
  }
};

// Site images mapping
export const SITE_IMAGES: Record<string, string> = {
  'S001': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center',
  'S002': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&crop=center',
  'S003': 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400&h=300&fit=crop&crop=center',
  'S004': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&crop=center',
  'S005': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center',
  'S006': 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=400&h=300&fit=crop&crop=center',
  'S007': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop&crop=center',
  'S008': 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400&h=300&fit=crop&crop=center',
  'S009': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&crop=center',
  'S010': 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop&crop=center',
  'S011': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop&crop=center',
  'S012': 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=400&h=300&fit=crop&crop=center',
};

// Mock site data
export const MOCK_SITE_DATA: SiteData[] = [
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
  }
];

// Drawer size type
export type DrawerSize = "30%" | "40%" | "50%" | "55%" | "60%" | "70%" | "80%" | "90%";

// Drawer utility functions
export const getDrawerWidthClass = (size: DrawerSize): string => {
  const sizeMap: Record<DrawerSize, string> = {
    "30%": "w-[30%]",
    "40%": "w-[40%]",
    "50%": "w-[50%]",
    "55%": "w-[55%]",
    "60%": "w-[60%]",
    "70%": "w-[70%]",
    "80%": "w-[80%]",
    "90%": "w-[90%]"
  };
  return sizeMap[size] || "w-[55%]";
};

export const getDrawerWidthStyle = (size: DrawerSize): React.CSSProperties => {
  return {
    width: size,
    maxWidth: size
  };
};