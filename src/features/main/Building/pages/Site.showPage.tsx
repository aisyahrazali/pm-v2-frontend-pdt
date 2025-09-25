import {
  Activity,
  ArrowRightLeft,
  Building2,
  Car,
  ChevronLeft,
  Clock,
  Edit,
  Facebook,
  FileText,
  Globe,
  History,
  Instagram,
  MapPin,
  MoreHorizontal,
  QrCode,
  RotateCcw,
  Search,
  Shield,
  ShieldOff,
  StickyNote,
  User,
  Users,
  Zap
} from 'lucide-react';
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../../components/ui/accordion';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../../../components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../../../../components/ui/dropdown-menu';
import { ImageWithFallback } from '../../../../components/ui/ImageWithFallback';
import { Switch } from '../../../../components/ui/switch';
import { StatusBadge, type TableListingsColumn } from '../../../../components/ui/table-listings';
import { SiteEditDrawer } from '../components/Site.editDrawer';
import { SiteQRCodeDrawer } from '../components/Site.QRCodeDrawer';

interface SiteDetailProps {
  siteId: string;
  onBack: () => void;
}

interface PropertyData {
  id: string;
  propertyId: string;
  propertyName: string;
  type: string;
  floor: string;
  unitCount: number;
  occupancyRate: number;
  status: string;
  monthlyRental: number;
}

// Property types mapping based on site type
// This function will be used in the future when implementing dynamic filtering
// @ts-ignore - Intentionally preserved for future implementation
function unusedFunctions() {
  const getPropertyTypesForSiteType = (siteType: string) => {
    const propertyTypeMapping: { [key: string]: string[] } = {
      'Residential': [
        'Residential - High-Rise',
        'Residential - Landed',
        'Facility',
        'Parking',
        'Utility',
        'Podium'
      ],
      'Commercial': [
        'Commercial - Office',
        'Commercial - Retail',
        'Commercial - Mall',
        'Parking',
        'Utility',
        'Podium'
      ],
      'Mixed Development': [
        'Residential - High-Rise',
        'Residential - Landed',
        'Commercial - Retail',
        'Commercial - Office',
        'Commercial - Mall',
        'Facility',
        'Parking',
        'Utility',
        'Podium'
      ],
      'Industrial': [
        'Utility',
        'Parking',
        'Facility',
        'Standalone Unit'
      ],
      'Institutional': [
        'Facility',
        'Utility',
        'Parking',
        'Standalone Unit'
      ],
      'Township': [
        'Residential - High-Rise',
        'Residential - Landed',
        'Commercial - Retail',
        'Commercial - Office',
        'Commercial - Mall',
        'Facility',
        'Parking',
        'Utility',
        'Podium',
        'Standalone Unit'
      ]
    };

    return propertyTypeMapping[siteType] || [];
  };

  // Make sure TypeScript doesn't complain about unused function
  console.log({ getPropertyTypesForSiteType });
}

// Mock property data for the site with updated property types
const mockPropertyData: PropertyData[] = [
  {
    id: '1',
    propertyId: 'P001',
    propertyName: 'Tower A - Residential Block',
    type: 'Residential - High-Rise',
    floor: '1-45',
    unitCount: 180,
    occupancyRate: 95.5,
    status: 'Active',
    monthlyRental: 3200
  },
  {
    id: '2',
    propertyId: 'P002',
    propertyName: 'Tower B - Residential Block',
    type: 'Residential - High-Rise',
    floor: '1-45',
    unitCount: 180,
    occupancyRate: 92.8,
    status: 'Active',
    monthlyRental: 3100
  },
  {
    id: '3',
    propertyId: 'P003',
    propertyName: 'Retail Podium Level',
    type: 'Podium',
    floor: 'G-2',
    unitCount: 45,
    occupancyRate: 88.9,
    status: 'Active',
    monthlyRental: 8500
  },
  {
    id: '4',
    propertyId: 'P004',
    propertyName: 'Sky Garden Amenities',
    type: 'Facility',
    floor: '15-16',
    unitCount: 12,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 0
  },
  {
    id: '5',
    propertyId: 'P005',
    propertyName: 'Parking Complex',
    type: 'Parking',
    floor: 'B1-B3',
    unitCount: 320,
    occupancyRate: 78.1,
    status: 'Active',
    monthlyRental: 150
  },
  {
    id: '6',
    propertyId: 'P006',
    propertyName: 'Tower C - Premium Suites',
    type: 'Residential - High-Rise',
    floor: '1-42',
    unitCount: 168,
    occupancyRate: 97.2,
    status: 'Active',
    monthlyRental: 4200
  },
  {
    id: '7',
    propertyId: 'P007',
    propertyName: 'Business Centre Complex',
    type: 'Commercial - Office',
    floor: '3-5',
    unitCount: 28,
    occupancyRate: 85.7,
    status: 'Active',
    monthlyRental: 12500
  },
  {
    id: '8',
    propertyId: 'P008',
    propertyName: 'Swimming Pool Deck',
    type: 'Facility',
    floor: '7',
    unitCount: 8,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 0
  },
  {
    id: '9',
    propertyId: 'P009',
    propertyName: 'Tower D - Executive Residences',
    type: 'Residential - High-Rise',
    floor: '1-38',
    unitCount: 152,
    occupancyRate: 89.5,
    status: 'Active',
    monthlyRental: 3800
  },
  {
    id: '10',
    propertyId: 'P010',
    propertyName: 'Multi-Level Car Park',
    type: 'Parking',
    floor: 'B4-B6',
    unitCount: 240,
    occupancyRate: 82.1,
    status: 'Active',
    monthlyRental: 180
  },
  {
    id: '11',
    propertyId: 'P011',
    propertyName: 'Lifestyle Mall Podium',
    type: 'Commercial - Mall',
    floor: 'G-3',
    unitCount: 68,
    occupancyRate: 91.2,
    status: 'Active',
    monthlyRental: 9800
  },
  {
    id: '12',
    propertyId: 'P012',
    propertyName: 'Gymnasium & Fitness Centre',
    type: 'Facility',
    floor: '6',
    unitCount: 15,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 0
  },
  {
    id: '13',
    propertyId: 'P013',
    propertyName: 'Tower E - Serviced Apartments',
    type: 'Residential - High-Rise',
    floor: '1-35',
    unitCount: 140,
    occupancyRate: 94.3,
    status: 'Active',
    monthlyRental: 2950
  },
  {
    id: '14',
    propertyId: 'P014',
    propertyName: 'Office Tower North Wing',
    type: 'Commercial - Office',
    floor: '8-25',
    unitCount: 72,
    occupancyRate: 87.5,
    status: 'Active',
    monthlyRental: 15200
  },
  {
    id: '15',
    propertyId: 'P015',
    propertyName: 'Visitor Parking Zone',
    type: 'Parking',
    floor: 'G',
    unitCount: 95,
    occupancyRate: 75.8,
    status: 'Active',
    monthlyRental: 120
  },
  {
    id: '16',
    propertyId: 'P016',
    propertyName: 'Children Playground Area',
    type: 'Facility',
    floor: '8',
    unitCount: 6,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 0
  },
  {
    id: '17',
    propertyId: 'P017',
    propertyName: 'Tower F - Studio Apartments',
    type: 'Residential - High-Rise',
    floor: '1-28',
    unitCount: 112,
    occupancyRate: 96.4,
    status: 'Active',
    monthlyRental: 2200
  },
  {
    id: '18',
    propertyId: 'P018',
    propertyName: 'Medical Centre Complex',
    type: 'Commercial - Retail',
    floor: '2-4',
    unitCount: 24,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 18500
  },
  {
    id: '19',
    propertyId: 'P019',
    propertyName: 'Rooftop Garden Pavilion',
    type: 'Facility',
    floor: '46',
    unitCount: 4,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 0
  },
  {
    id: '20',
    propertyId: 'P020',
    propertyName: 'VIP Parking Bays',
    type: 'Parking',
    floor: 'B1',
    unitCount: 48,
    occupancyRate: 91.7,
    status: 'Active',
    monthlyRental: 350
  },
  {
    id: '21',
    propertyId: 'P021',
    propertyName: 'Tower G - Family Suites',
    type: 'Residential - High-Rise',
    floor: '1-32',
    unitCount: 96,
    occupancyRate: 88.5,
    status: 'Active',
    monthlyRental: 4800
  },
  {
    id: '22',
    propertyId: 'P022',
    propertyName: 'F&B Court Level',
    type: 'Commercial - Retail',
    floor: 'LG',
    unitCount: 32,
    occupancyRate: 84.4,
    status: 'Active',
    monthlyRental: 7200
  },
  {
    id: '23',
    propertyId: 'P023',
    propertyName: 'Function Hall Complex',
    type: 'Facility',
    floor: '9-10',
    unitCount: 8,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 0
  },
  {
    id: '24',
    propertyId: 'P024',
    propertyName: 'Loading Bay Area',
    type: 'Utility',
    floor: 'B2',
    unitCount: 16,
    occupancyRate: 68.8,
    status: 'Maintenance',
    monthlyRental: 200
  },
  {
    id: '25',
    propertyId: 'P025',
    propertyName: 'Penthouse Collection',
    type: 'Residential - High-Rise',
    floor: '43-45',
    unitCount: 18,
    occupancyRate: 100.0,
    status: 'Active',
    monthlyRental: 8500
  }
];

// Mock site data - matches exactly with SiteManagement table listings
const getSiteData = (siteId: string) => {
  const siteDataMap: { [key: string]: any } = {
    '1': {
      id: '1',
      siteId: 'S001',
      siteName: 'Pavilion Residences',
      abbreviation: 'PR',
      address: 'Jalan Bukit Bintang, 55100 Kuala Lumpur, Malaysia',
      siteType: 'Residential',
      status: 'Active',
      description: 'Premium luxury residential development in the heart of Kuala Lumpur\'s Golden Triangle, featuring world-class amenities and exceptional connectivity to shopping, dining, and business districts.',
      developer: 'Pavilion Development Sdn Bhd',
      completionDate: '2019-12-15',
      contactPhone: '+603-2168-8888',
      contactEmail: 'info@pavilionresidences.com.my',
      website: 'www.pavilionresidences.com.my',
      management: 'Premium Property Management Sdn Bhd',
      registrationNo: 'PM-202308-1234',
      managementAddress: 'Level 12, Menara Symphony, No. 5, Jalan Prof. Khoo Kay Kim, Seksyen 13, 46200 Petaling Jaya, Selangor',
      managementPhone: '+603-2168-9999',
      managementEmail: 'management@pavilionresidences.com.my',
      operationHours: {
        monday: '9:00 AM - 6:00 PM',
        tuesday: '9:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 6:00 PM',
        thursday: '9:00 AM - 6:00 PM',
        friday: '9:00 AM - 6:00 PM',
        saturday: 'Closed',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      visitationHours: {
        monday: '8:00 AM - 10:00 PM',
        tuesday: '8:00 AM - 10:00 PM',
        wednesday: '8:00 AM - 10:00 PM',
        thursday: '8:00 AM - 10:00 PM',
        friday: '8:00 AM - 10:00 PM',
        saturday: 'Closed',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      accessNotes: 'All visitors must register at main lobby. Valid ID required for entry.',
      gateRules: 'No unauthorized vehicles. Visitor parking available Level B1-B2.',
      holidaySchedules: 'Normal operating hours during public holidays. Emergency contact available 24/7.',
      socialMedia: {
        facebook: 'https://facebook.com/pavilionresidenceskl',
        instagram: 'https://instagram.com/pavilionresidences',
        x: 'https://x.com/pavilionkl',
        tiktok: 'https://tiktok.com/@pavilionresidences',
        youtube: 'https://youtube.com/@pavilionresidenceskl',
        linkedin: 'https://linkedin.com/company/pavilion-residences'
      },
      amenities: [
        'Swimming Pool', 'Gymnasium', 'Sky Garden', 'Function Hall',
        'Children\'s Playground', '24/7 Security', 'Concierge Service',
        'Covered Parking', 'CCTV Surveillance', 'Visitor Parking'
      ]
    },
    '2': {
      id: '2',
      siteId: 'S002',
      siteName: 'Mont Kiara Palma',
      abbreviation: 'MKP',
      address: 'Jalan Kiara 3, Mont Kiara, 50480 Kuala Lumpur, Malaysia',
      siteType: 'Residential',
      status: 'Active',
      description: 'Exclusive gated community in Mont Kiara offering luxurious living with panoramic city views and premium facilities.',
      developer: 'Mont Kiara Development Sdn Bhd',
      completionDate: '2020-08-30',
      contactPhone: '+603-6201-2345',
      contactEmail: 'enquiry@mkpalma.com.my',
      website: 'www.montkiarapalma.com.my',
      management: 'Elite Residences Management Sdn Bhd',
      registrationNo: 'ERM-202012-5678',
      managementAddress: 'Suite 15-3, Level 15, Wisma UOA II, No. 21, Jalan Pinang, 50450 Kuala Lumpur, Malaysia',
      managementPhone: '+603-6201-3456',
      managementEmail: 'management@mkpalma.com.my',
      operationHours: {
        monday: '9:00 AM - 6:00 PM',
        tuesday: '9:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 6:00 PM',
        thursday: '9:00 AM - 6:00 PM',
        friday: '9:00 AM - 6:00 PM',
        saturday: 'Closed',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      visitationHours: {
        monday: '8:00 AM - 9:00 PM',
        tuesday: '8:00 AM - 9:00 PM',
        wednesday: '8:00 AM - 9:00 PM',
        thursday: '8:00 AM - 9:00 PM',
        friday: '8:00 AM - 9:00 PM',
        saturday: '9:00 AM - 8:00 PM',
        sunday: '9:00 AM - 8:00 PM',
        breakTime: '12:00 PM - 1:00 PM'
      },
      accessNotes: 'Gated community with security checkpoint. Residents must pre-register visitors.',
      gateRules: 'Maximum 2 visitors per unit at a time. Guest parking requires booking.',
      holidaySchedules: 'Extended hours during festive seasons. Security patrol increased during holidays.',
      socialMedia: {
        facebook: 'https://facebook.com/montkiarapalma',
        instagram: 'https://instagram.com/mkpalma_official',
        x: 'https://x.com/mkpalma',
        tiktok: 'https://tiktok.com/@mkpalma',
        youtube: 'https://youtube.com/@montkiarapalma',
        linkedin: 'https://linkedin.com/company/mont-kiara-palma'
      },
      amenities: [
        'Infinity Pool', 'Tennis Court', 'Barbecue Area', 'Jogging Track',
        'Multi-purpose Hall', 'Security System', 'Landscape Garden',
        'Covered Parking', 'Visitor Management', 'Maintenance Team'
      ]
    },
    '3': {
      id: '3',
      siteId: 'S003',
      siteName: 'Suria KLCC Mall',
      abbreviation: 'SKLCC',
      address: 'Jalan Ampang, 50088 Kuala Lumpur, Malaysia',
      siteType: 'Commercial',
      status: 'Active',
      description: 'Malaysia\'s premier shopping destination located at the base of the iconic Petronas Twin Towers, featuring world-class retail, dining, and entertainment facilities.',
      developer: 'Suria KLCC Sdn Bhd',
      completionDate: '1998-05-01',
      contactPhone: '+603-2382-2828',
      contactEmail: 'info@suriaklcc.com.my',
      website: 'www.suriaklcc.com.my',
      management: 'Suria KLCC Property Management Sdn Bhd',
      registrationNo: 'SKLCC-199805-9012',
      managementAddress: 'Level 2, Suria KLCC Shopping Centre, Kuala Lumpur City Centre, 50088 Kuala Lumpur',
      managementPhone: '+603-2382-2888',
      managementEmail: 'management@suriaklcc.com.my',
      operationHours: {
        monday: '10:00 AM - 10:00 PM',
        tuesday: '10:00 AM - 10:00 PM',
        wednesday: '10:00 AM - 10:00 PM',
        thursday: '10:00 AM - 10:00 PM',
        friday: '10:00 AM - 10:00 PM',
        saturday: '10:00 AM - 10:00 PM',
        sunday: '10:00 AM - 10:00 PM',
        breakTime: 'N/A'
      },
      visitationHours: {
        monday: '10:00 AM - 10:00 PM',
        tuesday: '10:00 AM - 10:00 PM',
        wednesday: '10:00 AM - 10:00 PM',
        thursday: '10:00 AM - 10:00 PM',
        friday: '10:00 AM - 10:00 PM',
        saturday: '10:00 AM - 10:00 PM',
        sunday: '10:00 AM - 10:00 PM',
        breakTime: 'N/A'
      },
      accessNotes: 'Open access to public. Special access cards required for tenant areas. Security screening at entrances.',
      gateRules: 'No outside food and beverages. Compliance with dress code required. Photography restrictions in certain areas.',
      holidaySchedules: 'Extended hours during festive seasons (10:00 AM - 11:00 PM). Closed only on major public holidays as announced.',
      socialMedia: {
        facebook: 'https://facebook.com/suriaklcc',
        instagram: 'https://instagram.com/suriaklcc',
        x: 'https://x.com/suriaklcc',
        tiktok: 'https://tiktok.com/@suriaklcc',
        youtube: 'https://youtube.com/@suriaklccofficial',
        linkedin: 'https://linkedin.com/company/suria-klcc'
      },
      amenities: [
        'Retail Outlets', 'Food Court', 'Cinema Complex', 'Art Gallery',
        'Convention Centre', 'Aquarium', 'Science Discovery Centre',
        'Premium Parking', 'Concierge Services', 'Tourist Information'
      ]
    },
    '4': {
      id: '4',
      siteId: 'S004',
      siteName: 'Tropicana Grande',
      abbreviation: 'TG',
      address: 'Jalan PJU 1A/46, Ara Damansara, 47301 Petaling Jaya, Selangor',
      siteType: 'Mixed Development',
      status: 'Active',
      description: 'Integrated mixed development combining residential towers, commercial spaces, and recreational facilities in the strategic Ara Damansara location.',
      developer: 'Tropicana Corporation Berhad',
      completionDate: '2021-03-20',
      contactPhone: '+603-7861-8888',
      contactEmail: 'info@tropicanagrande.com.my',
      website: 'www.tropicanagrande.com.my',
      management: 'Tropicana Property Management Sdn Bhd',
      registrationNo: 'TPM-202103-3456',
      managementAddress: 'Level 18, Tropicana Grande Tower, Jalan PJU 1A/46, Ara Damansara, 47301 Petaling Jaya, Selangor',
      managementPhone: '+603-7861-9999',
      managementEmail: 'management@tropicanagrande.com.my',
      operationHours: {
        monday: '8:00 AM - 6:00 PM',
        tuesday: '8:00 AM - 6:00 PM',
        wednesday: '8:00 AM - 6:00 PM',
        thursday: '8:00 AM - 6:00 PM',
        friday: '8:00 AM - 6:00 PM',
        saturday: '9:00 AM - 1:00 PM',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      visitationHours: {
        monday: '7:00 AM - 11:00 PM',
        tuesday: '7:00 AM - 11:00 PM',
        wednesday: '7:00 AM - 11:00 PM',
        thursday: '7:00 AM - 11:00 PM',
        friday: '7:00 AM - 11:00 PM',
        saturday: '7:00 AM - 11:00 PM',
        sunday: '7:00 AM - 11:00 PM',
        breakTime: 'N/A'
      },
      accessNotes: 'Mixed access - residential areas require registration, commercial areas open to public.',
      gateRules: 'Visitor parking limited to 3 hours for commercial areas. Residential visitors require host confirmation.',
      holidaySchedules: 'Commercial areas maintain normal hours. Residential management office closed on public holidays.',
      socialMedia: {
        facebook: 'https://facebook.com/tropicanagrande',
        instagram: 'https://instagram.com/tropicanagrande',
        x: 'https://x.com/tropicanagrande',
        tiktok: 'https://tiktok.com/@tropicanagrande',
        youtube: 'https://youtube.com/@tropicanagrande',
        linkedin: 'https://linkedin.com/company/tropicana-grande'
      },
      amenities: [
        'Residential Towers', 'Shopping Mall', 'Office Suites', 'Sky Gardens',
        'Swimming Pool', 'Fitness Centre', 'Multi-level Parking',
        'Food & Beverage', 'Conference Facilities', 'Retail Spaces'
      ]
    },
    '5': {
      id: '5',
      siteId: 'S005',
      siteName: 'Banyan Tree Residences',
      abbreviation: 'BTR',
      address: 'Jalan Conlay, 50450 Kuala Lumpur, Malaysia',
      siteType: 'Residential',
      status: 'Inactive',
      description: 'Luxury serviced residences offering hotel-style services and premium amenities in the heart of Kuala Lumpur\'s commercial district.',
      developer: 'Banyan Tree Holdings Limited',
      completionDate: '2017-11-10',
      contactPhone: '+603-2113-1888',
      contactEmail: 'info@banyantreeresidences.com.my',
      website: 'www.banyantreeresidences.com.my',
      management: 'Banyan Tree Residences Management Sdn Bhd',
      registrationNo: 'BTR-201711-7890',
      managementAddress: 'Level 5, Banyan Tree Residences, No. 2, Jalan Conlay, 50450 Kuala Lumpur, Malaysia',
      managementPhone: '+603-2113-1999',
      managementEmail: 'management@banyantreeresidences.com.my',
      operationHours: {
        monday: '24/7 Service',
        tuesday: '24/7 Service',
        wednesday: '24/7 Service',
        thursday: '24/7 Service',
        friday: '24/7 Service',
        saturday: '24/7 Service',
        sunday: '24/7 Service',
        breakTime: 'N/A'
      },
      visitationHours: {
        monday: '24/7 Access',
        tuesday: '24/7 Access',
        wednesday: '24/7 Access',
        thursday: '24/7 Access',
        friday: '24/7 Access',
        saturday: '24/7 Access',
        sunday: '24/7 Access',
        breakTime: 'N/A'
      },
      accessNotes: 'Currently under maintenance. Limited access to residents only.',
      gateRules: 'Enhanced security protocols during maintenance period. All visitors must be accompanied.',
      holidaySchedules: 'Maintenance schedule continues during holidays. Emergency services available 24/7.',
      socialMedia: {
        facebook: 'https://facebook.com/banyantreeresidenceskl',
        instagram: 'https://instagram.com/banyantreeresidences',
        x: 'https://x.com/banyantreekl',
        tiktok: 'https://tiktok.com/@banyantreeresidences',
        youtube: 'https://youtube.com/@banyantreeresidences',
        linkedin: 'https://linkedin.com/company/banyan-tree-residences'
      },
      amenities: [
        'Spa Services', 'Fine Dining', 'Rooftop Pool', 'Fitness Centre',
        'Concierge Service', 'Housekeeping', 'Valet Parking',
        'Business Centre', 'Private Gardens', 'Sky Lounge'
      ]
    },
    '6': {
      id: '6',
      siteId: 'S006',
      siteName: 'Menara IGB Commerce',
      abbreviation: 'MIC',
      address: 'Mid Valley City, Lingkaran Syed Putra, 59200 Kuala Lumpur',
      siteType: 'Commercial',
      status: 'Active',
      description: 'Premium Grade A office tower in Mid Valley City, providing world-class commercial spaces with excellent connectivity and modern facilities.',
      developer: 'IGB Corporation Berhad',
      completionDate: '2022-07-15',
      contactPhone: '+603-2287-8888',
      contactEmail: 'info@igbcommerce.com.my',
      website: 'www.igbcommerce.com.my',
      management: 'IGB Property Management Sdn Bhd',
      registrationNo: 'IGB-202207-2345',
      managementAddress: 'Level 45, Menara IGB Commerce, Mid Valley City, Lingkaran Syed Putra, 59200 Kuala Lumpur',
      managementPhone: '+603-2287-9999',
      managementEmail: 'management@igbcommerce.com.my',
      operationHours: {
        monday: '7:00 AM - 7:00 PM',
        tuesday: '7:00 AM - 7:00 PM',
        wednesday: '7:00 AM - 7:00 PM',
        thursday: '7:00 AM - 7:00 PM',
        friday: '7:00 AM - 7:00 PM',
        saturday: '8:00 AM - 2:00 PM',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      visitationHours: {
        monday: '6:00 AM - 10:00 PM',
        tuesday: '6:00 AM - 10:00 PM',
        wednesday: '6:00 AM - 10:00 PM',
        thursday: '6:00 AM - 10:00 PM',
        friday: '6:00 AM - 10:00 PM',
        saturday: '7:00 AM - 6:00 PM',
        sunday: '8:00 AM - 6:00 PM',
        breakTime: 'N/A'
      },
      accessNotes: 'Access card required for tenants. Visitors must register at ground floor reception.',
      gateRules: 'Business attire required during office hours. After-hours access requires special arrangement.',
      holidaySchedules: 'Limited access during public holidays. Emergency maintenance available 24/7.',
      socialMedia: {
        facebook: 'https://facebook.com/igbcommerce',
        instagram: 'https://instagram.com/igb_commerce',
        x: 'https://x.com/igbcommerce',
        tiktok: 'https://tiktok.com/@igbcommerce',
        youtube: 'https://youtube.com/@igbcommerce',
        linkedin: 'https://linkedin.com/company/igb-commerce'
      },
      amenities: [
        'Grade A Offices', 'Conference Facilities', 'Business Centre', 'Sky Lobby',
        'Premium Parking', 'High-speed Elevators', 'HVAC System',
        'Security System', 'Retail Podium', 'Food Court'
      ]
    },
    '7': {
      id: '7',
      siteId: 'S007',
      siteName: 'Desa ParkCity',
      abbreviation: 'DPC',
      address: 'Jalan Intisari Perdana, Desa ParkCity, 52200 Kepong, Kuala Lumpur',
      siteType: 'Residential',
      status: 'Active',
      description: 'Award-winning integrated township featuring eco-friendly residential communities, parks, and recreational facilities with sustainable living concepts.',
      developer: 'ParkCity Holdings Berhad',
      completionDate: '2014-09-25',
      contactPhone: '+603-6279-8888',
      contactEmail: 'info@parkcity.com.my',
      website: 'www.parkcity.com.my',
      management: 'ParkCity Property Management Sdn Bhd',
      registrationNo: 'PC-201409-6789',
      managementAddress: 'The Waterfront Commercial Centre, Desa ParkCity, 52200 Kepong, Kuala Lumpur',
      managementPhone: '+603-6279-9999',
      managementEmail: 'management@parkcity.com.my',
      operationHours: {
        monday: '9:00 AM - 6:00 PM',
        tuesday: '9:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 6:00 PM',
        thursday: '9:00 AM - 6:00 PM',
        friday: '9:00 AM - 6:00 PM',
        saturday: '9:00 AM - 1:00 PM',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      visitationHours: {
        monday: '24/7 Access',
        tuesday: '24/7 Access',
        wednesday: '24/7 Access',
        thursday: '24/7 Access',
        friday: '24/7 Access',
        saturday: '24/7 Access',
        sunday: '24/7 Access',
        breakTime: 'N/A'
      },
      accessNotes: 'Open township concept with guided access. Main park areas accessible to public.',
      gateRules: 'Speed limit 30km/h. No heavy vehicles during peak hours (7-9 AM, 5-7 PM).',
      holidaySchedules: 'Park facilities remain open. Management office closed on public holidays.',
      socialMedia: {
        facebook: 'https://facebook.com/desaparkcity',
        instagram: 'https://instagram.com/desaparkcity',
        x: 'https://x.com/desaparkcity',
        tiktok: 'https://tiktok.com/@desaparkcity',
        youtube: 'https://youtube.com/@desaparkcity',
        linkedin: 'https://linkedin.com/company/desa-parkcity'
      },
      amenities: [
        'Central Park', 'Lake Gardens', 'Cycling Paths', 'Jogging Trails',
        'Community Centres', 'Retail Outlets', 'F&B Establishments',
        'Waterfront Promenade', 'Event Spaces', 'Green Corridors'
      ]
    },
    '8': {
      id: '8',
      siteId: 'S008',
      siteName: '1 Utama Shopping Centre',
      abbreviation: '1USC',
      address: '1, Lebuh Bandar Utama, Bandar Utama, 47800 Petaling Jaya, Selangor',
      siteType: 'Commercial',
      status: 'Active',
      description: 'Malaysia\'s largest shopping mall featuring comprehensive retail, dining, entertainment, and recreational facilities under one roof.',
      developer: 'Bandar Utama City Centre Sdn Bhd',
      completionDate: '2003-09-13',
      contactPhone: '+603-7710-3000',
      contactEmail: 'info@1utama.com.my',
      website: 'www.1utama.com.my',
      management: '1 Utama Shopping Centre Management',
      registrationNo: '1USC-200309-4567',
      managementAddress: 'Level 3, 1 Utama Shopping Centre, Lebuh Bandar Utama, Bandar Utama, 47800 Petaling Jaya, Selangor',
      managementPhone: '+603-7710-3100',
      managementEmail: 'management@1utama.com.my',
      operationHours: {
        monday: '10:00 AM - 10:00 PM',
        tuesday: '10:00 AM - 10:00 PM',
        wednesday: '10:00 AM - 10:00 PM',
        thursday: '10:00 AM - 10:00 PM',
        friday: '10:00 AM - 10:00 PM',
        saturday: '10:00 AM - 10:00 PM',
        sunday: '10:00 AM - 10:00 PM',
        breakTime: 'N/A'
      },
      visitationHours: {
        monday: '10:00 AM - 10:00 PM',
        tuesday: '10:00 AM - 10:00 PM',
        wednesday: '10:00 AM - 10:00 PM',
        thursday: '10:00 AM - 10:00 PM',
        friday: '10:00 AM - 10:00 PM',
        saturday: '10:00 AM - 10:00 PM',
        sunday: '10:00 AM - 10:00 PM',
        breakTime: 'N/A'
      },
      accessNotes: 'Open access to public. Special events may require tickets. Rooftop Secret Garden has separate access.',
      gateRules: 'No pets except service animals. Large bags subject to security check. Photography restrictions in certain zones.',
      holidaySchedules: 'Extended hours during major holidays (10:00 AM - 11:00 PM). Special programming during festive seasons.',
      socialMedia: {
        facebook: 'https://facebook.com/1utama',
        instagram: 'https://instagram.com/1utamasc',
        x: 'https://x.com/1utama',
        tiktok: 'https://tiktok.com/@1utama',
        youtube: 'https://youtube.com/@1utamaofficial',
        linkedin: 'https://linkedin.com/company/1-utama'
      },
      amenities: [
        'Retail Stores', 'Food Courts', 'Cinemas', 'Bowling Alley',
        'Ice Skating Rink', 'Secret Garden', 'Aquarium',
        'Karaoke Lounges', 'Fitness Centre', 'Prayer Rooms'
      ]
    },
    '9': {
      id: '9',
      siteId: 'S009',
      siteName: 'Shah Alam Industrial Park',
      abbreviation: 'SAIP',
      address: 'Persiaran Jubli Perak, Seksyen 23, 40300 Shah Alam, Selangor',
      siteType: 'Industrial',
      status: 'Active',
      description: 'Strategic industrial park providing modern manufacturing and logistics facilities with excellent infrastructure and transportation links.',
      developer: 'Selangor State Development Corporation',
      completionDate: '2011-06-30',
      contactPhone: '+603-5191-8888',
      contactEmail: 'info@shahalam-ip.com.my',
      website: 'www.shahalam-industrialpark.com.my',
      management: 'Shah Alam Industrial Park Management Sdn Bhd',
      managementAddress: 'Block A, Industrial Management Centre, Persiaran Jubli Perak, Seksyen 23, 40300 Shah Alam, Selangor',
      managementPhone: '+603-5191-9999',
      managementEmail: 'management@shahalam-ip.com.my',
      operationHours: {
        monday: '8:00 AM - 5:00 PM',
        tuesday: '8:00 AM - 5:00 PM',
        wednesday: '8:00 AM - 5:00 PM',
        thursday: '8:00 AM - 5:00 PM',
        friday: '8:00 AM - 5:00 PM',
        saturday: '8:00 AM - 12:00 PM',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      visitationHours: {
        monday: '24/7 Access',
        tuesday: '24/7 Access',
        wednesday: '24/7 Access',
        thursday: '24/7 Access',
        friday: '24/7 Access',
        saturday: '24/7 Access',
        sunday: '24/7 Access',
        breakTime: 'N/A'
      },
      accessNotes: 'Restricted access - pre-approval required for visitors. Safety briefing mandatory for new visitors.',
      gateRules: 'Heavy vehicle access 24/7. Speed limit 40km/h. All visitors must wear safety gear in designated areas.',
      holidaySchedules: 'Industrial operations continue. Management office closed on public holidays.',
      socialMedia: {
        facebook: 'https://facebook.com/shahalam.industrialpark',
        instagram: 'https://instagram.com/shahalamindustrialpark',
        x: 'https://x.com/shahalam_ip',
        tiktok: 'https://tiktok.com/@shahalam_ip',
        youtube: 'https://youtube.com/@shahalamindustrialpark',
        linkedin: 'https://linkedin.com/company/shah-alam-industrial-park'
      },
      amenities: [
        'Manufacturing Facilities', 'Warehouse Spaces', 'Logistics Centres', 'R&D Labs',
        'Administrative Offices', 'Truck Parking', 'Loading Bays',
        'Security Services', 'Utility Infrastructure', 'Canteen Facilities'
      ]
    },
    '10': {
      id: '10',
      siteId: 'S010',
      siteName: 'Universiti Malaya Campus',
      abbreviation: 'UMC',
      address: 'Jalan Pantai Baharu, 59990 Kuala Lumpur, Malaysia',
      siteType: 'Institutional',
      status: 'Active',
      description: 'Malaysia\'s premier university campus providing world-class education facilities, research centres, and student accommodation.',
      developer: 'Ministry of Higher Education Malaysia',
      completionDate: '1962-01-01',
      contactPhone: '+603-7967-3200',
      contactEmail: 'info@um.edu.my',
      website: 'www.um.edu.my',
      management: 'Universiti Malaya Facilities Management',
      managementAddress: 'Level 2, Canselori Tun Abdul Razak, Universiti Malaya, 50603 Kuala Lumpur',
      managementPhone: '+603-7967-3100',
      managementEmail: 'facilities@um.edu.my',
      operationHours: {
        monday: '8:00 AM - 5:00 PM',
        tuesday: '8:00 AM - 5:00 PM',
        wednesday: '8:00 AM - 5:00 PM',
        thursday: '8:00 AM - 5:00 PM',
        friday: '8:00 AM - 12:00 PM, 2:30 PM - 5:00 PM',
        saturday: 'Closed',
        sunday: 'Closed',
        breakTime: '12:00 PM - 2:00 PM'
      },
      visitationHours: {
        monday: '6:00 AM - 11:00 PM',
        tuesday: '6:00 AM - 11:00 PM',
        wednesday: '6:00 AM - 11:00 PM',
        thursday: '6:00 AM - 11:00 PM',
        friday: '6:00 AM - 11:00 PM',
        saturday: '7:00 AM - 10:00 PM',
        sunday: '7:00 AM - 10:00 PM',
        breakTime: 'N/A'
      },
      accessNotes: 'Academic areas require student/staff ID. Public areas accessible during operating hours. Visitor parking available.',
      gateRules: 'Vehicle registration required. Visitor passes available at main gate. No commercial activities without approval.',
      holidaySchedules: 'Limited access during university holidays. Emergency services available 24/7.',
      socialMedia: {
        facebook: 'https://facebook.com/universitimalaya',
        instagram: 'https://instagram.com/universitimalaya',
        x: 'https://x.com/universitimalaya',
        tiktok: 'https://tiktok.com/@universitimalaya',
        youtube: 'https://youtube.com/@universitimalaya',
        linkedin: 'https://linkedin.com/school/university-of-malaya'
      },
      amenities: [
        'Academic Buildings', 'Research Centres', 'Student Hostels', 'Sports Complex',
        'Medical Centre', 'Libraries', 'Cultural Centre',
        'Food Courts', 'Botanical Garden', 'Conference Halls'
      ]
    },
    '11': {
      id: '11',
      siteId: 'S011',
      siteName: 'Bandar Sri Sendayan',
      abbreviation: 'BSS',
      address: 'Bandar Sri Sendayan, 71950 Seremban, Negeri Sembilan',
      siteType: 'Township',
      status: 'Inactive',
      description: 'Integrated township development featuring residential neighbourhoods, commercial centres, educational facilities, and recreational amenities.',
      developer: 'SP Setia Berhad',
      completionDate: '2018-12-31',
      contactPhone: '+606-677-8888',
      contactEmail: 'info@srisendayan.com.my',
      website: 'www.srisendayan.com.my',
      management: 'SP Setia Property Management Sdn Bhd',
      managementAddress: 'Plaza Sri Sendayan, Persiaran Sri Sendayan, Bandar Sri Sendayan, 71950 Seremban, Negeri Sembilan',
      managementPhone: '+606-677-9999',
      managementEmail: 'management@srisendayan.com.my',
      operationHours: {
        monday: '9:00 AM - 6:00 PM',
        tuesday: '9:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 6:00 PM',
        thursday: '9:00 AM - 6:00 PM',
        friday: '9:00 AM - 6:00 PM',
        saturday: '9:00 AM - 1:00 PM',
        sunday: 'Closed',
        breakTime: '12:00 PM - 1:00 PM'
      },
      visitationHours: {
        monday: '24/7 Access',
        tuesday: '24/7 Access',
        wednesday: '24/7 Access',
        thursday: '24/7 Access',
        friday: '24/7 Access',
        saturday: '24/7 Access',
        sunday: '24/7 Access',
        breakTime: 'N/A'
      },
      accessNotes: 'Currently undergoing phase development. Some areas under construction with restricted access.',
      gateRules: 'Construction vehicle access limited to designated hours (9:00 AM - 5:00 PM). Safety zones enforced.',
      holidaySchedules: 'Development activities suspended during major holidays. Security patrol continues 24/7.',
      socialMedia: {
        facebook: 'https://facebook.com/srisendayan',
        instagram: 'https://instagram.com/srisendayan',
        x: 'https://x.com/srisendayan',
        tiktok: 'https://tiktok.com/@srisendayan',
        youtube: 'https://youtube.com/@srisendayan',
        linkedin: 'https://linkedin.com/company/bandar-sri-sendayan'
      },
      amenities: [
        'Residential Areas', 'Commercial Centres', 'Educational Hub', 'Sports Facilities',
        'Parks & Gardens', 'Healthcare Centre', 'Transportation Hub',
        'Community Centres', 'Recreational Lake', 'Golf Course'
      ]
    },
    '12': {
      id: '12',
      siteId: 'S012',
      siteName: 'Hospital Kuala Lumpur',
      abbreviation: 'HKL',
      address: 'Jalan Pahang, 53000 Kuala Lumpur, Malaysia',
      siteType: 'Institutional',
      status: 'Active',
      description: 'Malaysia\'s premier public hospital providing comprehensive healthcare services, medical education, and research facilities.',
      developer: 'Ministry of Health Malaysia',
      completionDate: '1870-01-01',
      contactPhone: '+603-2615-5555',
      contactEmail: 'info@hkl.gov.my',
      website: 'www.hkl.gov.my',
      management: 'Hospital Kuala Lumpur Administration',
      managementAddress: 'Level 5, Administrative Block, Hospital Kuala Lumpur, Jalan Pahang, 53000 Kuala Lumpur',
      managementPhone: '+603-2615-5000',
      managementEmail: 'admin@hkl.gov.my',
      operationHours: {
        monday: '24/7 Service',
        tuesday: '24/7 Service',
        wednesday: '24/7 Service',
        thursday: '24/7 Service',
        friday: '24/7 Service',
        saturday: '24/7 Service',
        sunday: '24/7 Service',
        breakTime: 'N/A'
      },
      visitationHours: {
        monday: '7:00 AM - 7:00 PM',
        tuesday: '7:00 AM - 7:00 PM',
        wednesday: '7:00 AM - 7:00 PM',
        thursday: '7:00 AM - 7:00 PM',
        friday: '7:00 AM - 7:00 PM',
        saturday: '7:00 AM - 7:00 PM',
        sunday: '7:00 AM - 7:00 PM',
        breakTime: '12:00 PM - 2:00 PM'
      },
      accessNotes: 'Emergency services 24/7. General visiting hours restricted. Patient identification required for ward visits.',
      gateRules: 'Maximum 2 visitors per patient. No children under 12 in ICU. Health screening at entrances.',
      holidaySchedules: 'Emergency services operate 24/7. Outpatient services may have modified hours during holidays.',
      socialMedia: {
        facebook: 'https://facebook.com/hklofficial',
        instagram: 'https://instagram.com/hospitalkl',
        x: 'https://x.com/hospitalkl',
        tiktok: 'https://tiktok.com/@hospitalkl',
        youtube: 'https://youtube.com/@hospitalkulalumpur',
        linkedin: 'https://linkedin.com/company/hospital-kuala-lumpur'
      },
      amenities: [
        'Emergency Department', 'Specialist Clinics', 'Surgical Suites', 'Medical Wards',
        'Intensive Care Units', 'Diagnostic Centres', 'Pharmacy',
        'Medical Library', 'Training Facilities', 'Patient Support Services'
      ]
    }
  };

  return siteDataMap[siteId] || siteDataMap['1']; // Default to first site
};

export function SiteDetail({ siteId, onBack }: SiteDetailProps) {
  const [selectedTab, setSelectedTab] = React.useState('profile');
  const [imagePreviewOpen, setImagePreviewOpen] = React.useState(false);
  const [accordionValue, setAccordionValue] = React.useState('operation-hours');
  const [qrCodeDrawerOpen, setQrCodeDrawerOpen] = React.useState(false);
  const [SiteEditDrawerOpen, setSiteEditDrawerOpen] = React.useState(false);

  // Filter states for properties grid
  const [filterValues, setFilterValues] = React.useState<Record<string, string>>({});
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc' | null>(null);

  // Get site data
  const siteData = getSiteData(siteId);

  // Calculate statistics from actual property data
  const siteStats = React.useMemo(() => {
    const totalProperties = mockPropertyData.length;
    const totalUnits = mockPropertyData.reduce((sum, property) => sum + property.unitCount, 0);

    // Calculate weighted average occupancy rate based on unit count
    const totalOccupiedUnits = mockPropertyData.reduce((sum, property) => {
      return sum + (property.unitCount * property.occupancyRate / 100);
    }, 0);
    const occupancyRate = totalUnits > 0 ? (totalOccupiedUnits / totalUnits) * 100 : 0;

    return {
      totalProperties,
      totalUnits,
      occupancyRate: Number(occupancyRate.toFixed(1))
    };
  }, []);

  // Property columns configuration - will be used in table rendering in future updates
  // @ts-ignore - Intentionally preserving for future implementation
  const _propertyColumns: TableListingsColumn<PropertyData>[] = [
    {
      key: 'propertyId',
      title: 'Property ID',
      width: '120px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Filter by ID...',
      render: (value) => (
        <span className="font-medium text-gray-900">
          {value}
        </span>
      )
    },
    {
      key: 'propertyName',
      title: 'Property Name',
      width: '240px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Filter by name...',
      render: (value, row) => (
        <div>
          <div className="text-sm font-semibold leading-tight text-gray-900">{value}</div>
          <div className="text-xs text-gray-500 font-medium mt-0.5">Level: {row.floor}</div>
        </div>
      )
    },
    {
      key: 'type',
      title: 'Type',
      width: '130px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All Types',
      filterOptions: [
        { value: 'Residential - High-Rise', label: 'Residential - High-Rise' },
        { value: 'Residential - Landed', label: 'Residential - Landed' },
        { value: 'Commercial - Office', label: 'Commercial - Office' },
        { value: 'Commercial - Retail', label: 'Commercial - Retail' },
        { value: 'Commercial - Mall', label: 'Commercial - Mall' },
        { value: 'Facility', label: 'Facility' },
        { value: 'Parking', label: 'Parking' },
        { value: 'Utility', label: 'Utility' },
        { value: 'Podium', label: 'Podium' },
        { value: 'Standalone Unit', label: 'Standalone Unit' }
      ],
      render: (value) => {
        const getTypeColor = (type: string) => {
          switch (type) {
            case 'Residential - High-Rise':
            case 'Residential - Landed':
              return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Commercial - Office':
            case 'Commercial - Retail':
            case 'Commercial - Mall':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'Facility':
              return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Parking':
              return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'Utility':
              return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Podium':
              return 'bg-indigo-100 text-indigo-800 border-indigo-200';
            case 'Standalone Unit':
              return 'bg-teal-100 text-teal-800 border-teal-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        return (
          <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getTypeColor(value)}`}>
            {value}
          </span>
        );
      }
    },
    {
      key: 'unitCount',
      title: 'Units',
      width: '100px',
      sortable: true,
      filterType: 'text',
      filterPlaceholder: 'Min units...',
      render: (value) => (
        <div>
          <span className="text-sm font-semibold text-gray-900">{value.toLocaleString()}</span>
        </div>
      )
    },
    {
      key: 'occupancyRate',
      title: 'Occupancy',
      width: '120px',
      sortable: true,
      render: (value) => {
        const getOccupancyColor = (rate: number) => {
          if (rate >= 95) return 'text-green-600';
          if (rate >= 85) return 'text-blue-600';
          if (rate >= 70) return 'text-orange-600';
          return 'text-red-600';
        };

        return (
          <div className="flex items-center gap-2">
            <span className={`font-semibold text-sm ${getOccupancyColor(value)}`}>
              {value.toFixed(1)}%
            </span>
          </div>
        );
      }
    },
    {
      key: 'monthlyRental',
      title: 'Avg. Rental',
      width: '130px',
      sortable: true,
      render: (value) => (
        <div>
          <span className="text-sm font-semibold text-gray-900">
            {value === 0 ? 'N/A' : `RM ${value.toLocaleString()}`}
          </span>
          {value > 0 && <div className="text-xs text-gray-500">/month</div>}
        </div>
      )
    },
    {
      key: 'status',
      title: 'Status',
      width: '100px',
      sortable: true,
      filterType: 'select',
      filterPlaceholder: 'All Status',
      filterOptions: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
        { value: 'Maintenance', label: 'Maintenance' }
      ],
      render: (value) => (
        <StatusBadge status={value} />
      )
    }
  ];

  const handleQRCode = () => {
    setQrCodeDrawerOpen(true);
  };

  const handleSiteEdit = () => {
    setSiteEditDrawerOpen(true);
  };

  // Filter configuration for future implementation
  // @ts-ignore - Intentionally preserving for future implementation
  const _filters = [
    {
      key: 'search',
      label: 'Properties',
      type: 'search' as const,
      placeholder: 'Search by name or ID...'
    },
    {
      key: 'type',
      label: 'Types',
      type: 'select' as const,
      placeholder: 'All Types',
      options: [
        { value: 'Residential - High-Rise', label: 'Residential - High-Rise' },
        { value: 'Residential - Landed', label: 'Residential - Landed' },
        { value: 'Commercial - Office', label: 'Commercial - Office' },
        { value: 'Commercial - Retail', label: 'Commercial - Retail' },
        { value: 'Commercial - Mall', label: 'Commercial - Mall' },
        { value: 'Facility', label: 'Facility' },
        { value: 'Parking', label: 'Parking' },
        { value: 'Utility', label: 'Utility' },
        { value: 'Podium', label: 'Podium' },
        { value: 'Standalone Unit', label: 'Standalone Unit' }
      ]
    },
    {
      key: 'occupancyRate',
      label: 'Occupancy Rate',
      type: 'select' as const,
      placeholder: 'All Rates',
      options: [
        { value: '90-100', label: '90% - 100%' },
        { value: '80-89', label: '80% - 89%' },
        { value: '70-79', label: '70% - 79%' },
        { value: '60-69', label: '60% - 69%' },
        { value: '50-59', label: '50% - 59%' },
        { value: '0-49', label: 'Below 50%' }
      ]
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select' as const,
      placeholder: 'All Status',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
        { value: 'Maintenance', label: 'Maintenance' }
      ]
    }
  ];

  // Filter handlers - used in the component
  // Modified to only include functions that are actually used

  const handleClearFilters = () => {
    setFilterValues({});
    setSortOrder(null);
  };

  // These filter handlers are preserved for future implementation
  // @ts-ignore - Intentionally preserving for future implementation
  const unusedFilterHandlers = () => {
    // Filter change handler for future implementation
    const handleFilterChange = (key: string, value: string) => {
      setFilterValues(prev => ({
        ...prev,
        [key]: value
      }));
    };

    // Sorting handler for future implementation
    const handleSort = () => {
      if (sortOrder === null) {
        setSortOrder('asc');
      } else if (sortOrder === 'asc') {
        setSortOrder('desc');
      } else {
        setSortOrder(null);
      }
    };

    // Prevent unused variable warnings
    console.log({ handleFilterChange, handleSort });
  };

  // Check if any filters are applied
  const hasActiveFilters = React.useMemo(() => {
    return Object.values(filterValues).some(value => value && value.trim() !== '') || sortOrder !== null;
  }, [filterValues, sortOrder]);

  // Filter functions for properties grid
  const filteredProperties = React.useMemo(() => {
    let filtered = [...mockPropertyData];

    // Filter by search term
    if (filterValues.search) {
      filtered = filtered.filter(property =>
        property.propertyName.toLowerCase().includes(filterValues.search.toLowerCase()) ||
        property.propertyId.toLowerCase().includes(filterValues.search.toLowerCase())
      );
    }

    // Filter by type
    if (filterValues.type && filterValues.type !== 'all') {
      filtered = filtered.filter(property => property.type === filterValues.type);
    }

    // Filter by occupancy rate
    if (filterValues.occupancyRate && filterValues.occupancyRate !== 'all') {
      filtered = filtered.filter(property => {
        const rate = property.occupancyRate;
        switch (filterValues.occupancyRate) {
          case '90-100':
            return rate >= 90 && rate <= 100;
          case '80-89':
            return rate >= 80 && rate < 90;
          case '70-79':
            return rate >= 70 && rate < 80;
          case '60-69':
            return rate >= 60 && rate < 70;
          case '50-59':
            return rate >= 50 && rate < 60;
          case '0-49':
            return rate >= 0 && rate < 50;
          default:
            return true;
        }
      });
    }

    // Filter by status
    if (filterValues.status && filterValues.status !== 'all') {
      filtered = filtered.filter(property => property.status === filterValues.status);
    }

    // Apply sorting
    if (sortOrder) {
      filtered = filtered.sort((a, b) => {
        const nameA = a.propertyName.toLowerCase();
        const nameB = b.propertyName.toLowerCase();
        if (sortOrder === 'asc') {
          return nameA.localeCompare(nameB);
        } else {
          return nameB.localeCompare(nameA);
        }
      });
    }

    return filtered;
  }, [filterValues, sortOrder]);

  // Get site-specific image URL
  const getSiteImage = (siteId: string) => {
    // Make TypeScript aware that we're using the siteId parameter
    void (siteId);

    const imageMap: Record<string, string> = {
      'S001': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop&auto=format', // Pavilion Residences
      'S002': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&auto=format', // Mont Kiara Palma
      'S003': 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&h=600&fit=crop&auto=format', // Suria KLCC Mall
      'S004': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&auto=format', // Tropicana Grande
      'S005': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop&auto=format', // Banyan Tree Residences
      'S006': 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=800&h=600&fit=crop&auto=format', // Menara IGB Commerce
      'S007': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop&auto=format', // Desa ParkCity
      'S008': 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&h=600&fit=crop&auto=format', // 1 Utama Shopping Centre
      'S009': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format', // Shah Alam Industrial Park
      'S010': 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop&auto=format', // Universiti Malaya Campus
      'S011': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&auto=format', // Bandar Sri Sendayan
      'S012': 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=800&h=600&fit=crop&auto=format', // Hospital Kuala Lumpur
    };

    return imageMap[siteData.siteId] || imageMap['S001'];
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="flex items-center border-gray-300"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div>
            <h1>{siteData.siteName}</h1>
            <p className="text-muted-foreground">Site ID: {siteData.siteId} • {siteData.abbreviation}</p>
          </div>
        </div>

        {/* Action Buttons - positioned inline with title */}
        <div className="flex items-center gap-3">

          <Button
            variant="outline"
            className="text-[#2B7FFF] border-[#2B7FFF]/30 hover:bg-[#2B7FFF]/5 bg-white/70 backdrop-blur-sm transition-all duration-200 flex items-center gap-2"
            onClick={handleQRCode}
          >
            <QrCode className="w-4 h-4" />
            QR Code
          </Button>

          <Button
            className="bg-[#2B7FFF] hover:bg-[#2B7FFF]/90 text-white transition-all duration-200 flex items-center gap-2"
            onClick={handleSiteEdit}
          >
            <Edit className="w-4 h-4" />
            Edit
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="text-gray-600 transition-all duration-200 border border-gray-300 hover:bg-gray-100"
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 bg-white/95 backdrop-blur-sm border-gray-200/50"
            >
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Change Site Manager')}
              >
                <ArrowRightLeft className="w-4 h-4 text-[#2B7FFF]" />
                <span>Change Manager</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Site History')}
              >
                <History className="w-4 h-4 text-[#2B7FFF]" />
                <span>Site History</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={() => console.log('Generate report')}
              >
                <FileText className="w-4 h-4 text-[#2B7FFF]" />
                <span>Generate Report</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="flex items-center justify-between hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                onClick={(e) => e.preventDefault()}
              >
                <div className="flex items-center space-x-2">
                  <ShieldOff className="w-4 h-4 text-[#2B7FFF]" />
                  <span>Disable Site</span>
                </div>
                <Switch
                  defaultChecked={siteData?.status === 'Active'}
                  onClick={(e) => e.stopPropagation()}
                  className="scale-90" /* Added a class to make it smaller instead of using size prop */
                />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Quick Stats Cards - Updated with dynamic data */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {/* Total Properties Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-md">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Total Properties</div>
              <div className="text-2xl font-bold text-gray-900">{siteStats.totalProperties}</div>
            </div>
          </div>
        </div>

        {/* Total Units Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-red-100 rounded-md">
              <Users className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Total Units</div>
              <div className="text-2xl font-bold text-gray-900">{siteStats.totalUnits.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Occupancy Rate Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-md">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Occupancy Rate</div>
              <div className="text-2xl font-bold text-gray-900">{siteStats.occupancyRate}%</div>
            </div>
          </div>
        </div>

        {/* Status Card */}
        <div className="p-6 bg-white border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-md">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600">Site Status</div>
              <div className="text-2xl font-bold text-gray-900">{siteData.status}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <nav className="flex space-x-8" aria-label="Tabs">
            {[
              {
                id: "profile",
                label: "Profile",
              },
              {
                id: "properties",
                label: `Properties (${mockPropertyData.length})`,
              },
              {
                id: "documents",
                label: "Documents",
              },
              {
                id: "notes",
                label: "Notes",
              },
              {
                id: "activity-logs",
                label: "Activity Logs",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${selectedTab === tab.id
                  ? "border-[#2B7FFF] text-[#2B7FFF]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-500 dark:hover:text-gray-300"
                  }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-4">

        {/* Activity Logs Content */}
        {selectedTab === "activity-logs" && (
          <div className="space-y-6">
            <Card className="bg-white border-green-100">
              <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/10">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-lg shadow-lg h-9 w-9 bg-gradient-to-br from-green-500 to-green-600 shadow-green-500/25">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Activity Logs & Audit Trail</h3>
                      <p className="text-muted-foreground mt-0.5">Complete audit trail and activity monitoring</p>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-8 text-center">
                <Activity className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="mb-2 text-lg font-medium text-gray-900">Activity Monitoring Coming Soon</h3>
                <p className="mb-4 text-gray-600">
                  Track changes, view action histories, and export audit logs for your site.
                </p>
                <div className="max-w-md p-4 mx-auto border border-green-200 rounded-lg bg-green-50">
                  <h4 className="mb-2 font-medium text-green-900">Planned Features:</h4>
                  <ul className="space-y-1 text-sm text-left text-green-800">
                    <li>• Per-entity change history</li>
                    <li>• User & role attribution</li>
                    <li>• Time-based filters and ranges</li>
                    <li>• CSV / PDF export</li>
                    <li>• Webhook integrations</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Notes Tab Content */}
        {selectedTab === "notes" && (
          <div className="space-y-6">
            <Card className="bg-white border-purple-100">
              <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/10">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-lg shadow-lg h-9 w-9 bg-gradient-to-br from-purple-500 to-pink-500 shadow-purple-500/25">
                      <StickyNote className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Admin Notes & Comments</h3>
                      <p className="text-muted-foreground mt-0.5">Administrative notes and internal coordination</p>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-8 text-center">
                <StickyNote className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="mb-2 text-lg font-medium text-gray-900">Notes Coming Soon</h3>
                <p className="mb-4 text-gray-600">
                  Leave internal notes about the site, pin important items, and attach files for quick reference.
                </p>
                <div className="max-w-md p-4 mx-auto border border-purple-200 rounded-lg bg-purple-50">
                  <h4 className="mb-2 font-medium text-purple-900">Planned Features:</h4>
                  <ul className="space-y-1 text-sm text-left text-purple-800">
                    <li>• Priority labels (High / Normal / Low)</li>
                    <li>• Attach images & files to notes</li>
                    <li>• Pin / archive notes</li>
                    <li>• Author & timestamp tracking</li>
                    <li>• Search and filters</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Documents Tab Content */}
        {selectedTab === "documents" && (
          <div className="space-y-6">
            <Card className="bg-white border-blue-100">
              <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/10">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-lg shadow-lg h-9 w-9 bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Documents & Attachments</h3>
                      <p className="text-muted-foreground mt-0.5">Site documentation and file management</p>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-8 text-center">
                <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="mb-2 text-lg font-medium text-gray-900">Document Management Coming Soon</h3>
                <p className="mb-4 text-gray-600">
                  Comprehensive document upload, tagging, and versioning for sites will be available here.
                </p>
                <div className="max-w-md p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
                  <h4 className="mb-2 font-medium text-blue-900">Planned Features:</h4>
                  <ul className="space-y-1 text-sm text-left text-blue-800">
                    <li>• Secure document upload & storage</li>
                    <li>• Tagging, folders and quick filters</li>
                    <li>• Version history and rollback</li>
                    <li>• Role-based access controls</li>
                    <li>• Bulk download and share links</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Profile Tab Content */}
        {selectedTab === "profile" && (
          <div className="space-y-6">
            {/* First Row - Site Information and Management & Contact */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Site Information (renamed from Basic Information) */}
              <Card className="border-blue-100">
                <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
                  <CardTitle className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Site Information</h3>
                      <p className="mt-1 text-muted-foreground">Site details and fundamental property information</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Building Image */}
                  <div className="w-full">
                    <Dialog open={imagePreviewOpen} onOpenChange={setImagePreviewOpen}>
                      <DialogTrigger asChild>
                        <div className="relative overflow-hidden border border-gray-200 rounded-lg cursor-pointer group">
                          <ImageWithFallback
                            src={getSiteImage(siteData.siteId)}
                            alt={`${siteData.siteName} building exterior`}
                            className="object-cover w-full h-64 transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center transition-colors duration-300 bg-black/0 group-hover:bg-black/10">
                            <div className="p-3 transition-opacity duration-300 rounded-full shadow-lg opacity-0 group-hover:opacity-100 bg-white/90 backdrop-blur-sm">
                              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="w-full h-auto max-w-4xl p-0 bg-transparent border-0 shadow-none dialog-with-rounded-close">
                        <DialogTitle className="sr-only">
                          {siteData.siteName} Building Image Preview
                        </DialogTitle>
                        <div className="relative overflow-hidden bg-black rounded-lg">
                          <ImageWithFallback
                            src={getSiteImage(siteData.siteId).replace('w=800&h=600', 'w=1200&h=800')}
                            alt={`${siteData.siteName} building exterior - Full view`}
                            className="w-full h-auto max-h-[80vh] object-contain"
                          />
                          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-xl font-semibold text-white">{siteData.siteName}</h3>
                            <p className="mt-1 text-sm text-gray-200">{siteData.address}</p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {/* Property Description */}
                  <div>
                    <label className="text-sm font-medium text-gray-500">Description</label>
                    <p className="mt-1 text-base leading-relaxed text-gray-900">{siteData.description}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-500">Site Name</label>
                    <p className="text-base text-gray-900">{siteData.siteName}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-500">Site Type</label>
                    <p className="text-base text-gray-900">{siteData.siteType}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-500">Address</label>
                    <p className="text-base text-gray-900">{siteData.address}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-500">CDC Date</label>
                    <p className="text-base text-gray-900">
                      {new Date(siteData.completionDate).toLocaleDateString('en-MY', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-500">Website</label>
                    <p className="text-base text-blue-600 cursor-pointer hover:text-blue-800">{siteData.website}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Management & Contact Information (enhanced) */}
              <Card className="border-blue-100">
                <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
                  <CardTitle className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Management & Contact Information</h3>
                      <p className="mt-1 text-muted-foreground">Developer, management, and contact details</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Property Management Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                        <Building2 className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="text-left">
                        <h4 className="text-[14px] font-semibold text-gray-900">Management Information</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Management company and operational contacts</p>
                      </div>
                    </div>
                    <div className="space-y-3 ml-11">
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Company Name</label>
                        </div>
                        <div>
                          <p className="text-base text-gray-900">{siteData.management}</p>
                        </div>
                      </div>
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Registration No</label>
                        </div>
                        <div>
                          <p className="text-base text-gray-900">{siteData.registrationNo}</p>
                        </div>
                      </div>
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Address</label>
                        </div>
                        <div>
                          <p className="text-base leading-relaxed text-gray-900">{siteData.managementAddress}</p>
                        </div>
                      </div>
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Phone No</label>
                        </div>
                        <div>
                          <p className="text-base text-gray-900">{siteData.managementPhone}</p>
                        </div>
                      </div>
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Email</label>
                        </div>
                        <div>
                          <p className="text-base text-gray-900">{siteData.managementEmail}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Separator line with horizontal spacing */}
                  <div className="border-b border-gray-200"></div>

                  {/* Developer Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg">
                        <User className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="text-left">
                        <h4 className="text-[14px] font-semibold text-gray-900">Developer Information</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Project developer and primary contact details</p>
                      </div>
                    </div>
                    <div className="space-y-3 ml-11">
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Company Name</label>
                        </div>
                        <div>
                          <p className="text-base text-gray-900">{siteData.developer}</p>
                        </div>
                      </div>
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Phone No</label>
                        </div>
                        <div>
                          <p className="text-base text-gray-900">{siteData.contactPhone}</p>
                        </div>
                      </div>
                      <div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Email</label>
                        </div>
                        <div>
                          <p className="text-base text-gray-900">{siteData.contactEmail}</p>
                        </div>
                      </div>
                    </div>
                  </div>


                </CardContent>
              </Card>
            </div>

            {/* Second Row - Access Information and Social Media */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Access Information (new) */}
              <Card className="border-blue-100">
                <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
                  <CardTitle className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Access Information</h3>
                      <p className="mt-1 text-muted-foreground">Operating hours, visitation rules, and access guidelines</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Accordion
                    type="single"
                    value={accordionValue}
                    onValueChange={setAccordionValue}
                    className="w-full"
                  >
                    {/* Operation Hours Section */}
                    <AccordionItem value="operation-hours" className="relative border-b-0">
                      <AccordionTrigger className="px-6 py-4 transition-colors duration-200 hover:no-underline hover:bg-gray-50/50">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                            <Clock className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="text-left">
                            <h4 className="text-[14px] font-semibold text-gray-900">Operation Hours</h4>
                            <p className="text-xs text-gray-500 mt-0.5">Daily office operating schedule</p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <div className="space-y-4 pl-11">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Monday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.operationHours.monday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Tuesday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.operationHours.tuesday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Wednesday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.operationHours.wednesday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Thursday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.operationHours.thursday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Friday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.operationHours.friday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Saturday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.operationHours.saturday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Sunday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.operationHours.sunday}</span>
                            </div>
                            {siteData.operationHours.breakTime !== 'N/A' && (
                              <div className="flex items-center justify-between">
                                <span className="text-base text-gray-900">Break Time</span>
                                <span className="text-base font-medium text-gray-900">{siteData.operationHours.breakTime}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </AccordionContent>
                      {/* Custom separator with horizontal spacing */}
                      <div className="mx-6 border-b border-gray-200"></div>
                    </AccordionItem>

                    {/* Visitation Hours Section */}
                    <AccordionItem value="visitation-hours" className="relative border-b-0">
                      <AccordionTrigger className="px-6 py-4 transition-colors duration-200 hover:no-underline hover:bg-gray-50/50">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg">
                            <Users className="w-4 h-4 text-green-600" />
                          </div>
                          <div className="text-left">
                            <h4 className="text-[14px] font-semibold text-gray-900">Visitation Hours</h4>
                            <p className="text-xs text-gray-500 mt-0.5">Guest and visitor access schedule</p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <div className="space-y-4 pl-11">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Monday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.visitationHours.monday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Tuesday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.visitationHours.tuesday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Wednesday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.visitationHours.wednesday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Thursday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.visitationHours.thursday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Friday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.visitationHours.friday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Saturday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.visitationHours.saturday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-base text-gray-900">Sunday</span>
                              <span className="text-base font-medium text-gray-900">{siteData.visitationHours.sunday}</span>
                            </div>
                            {siteData.visitationHours.breakTime !== 'N/A' && (
                              <div className="flex items-center justify-between">
                                <span className="text-base text-gray-900">Break Time</span>
                                <span className="text-base font-medium text-gray-900">{siteData.visitationHours.breakTime}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </AccordionContent>
                      {/* Custom separator with horizontal spacing */}
                      <div className="mx-6 border-b border-gray-200"></div>
                    </AccordionItem>

                    {/* Access Rules Section */}
                    <AccordionItem value="access-rules" className="relative border-b-0">
                      <AccordionTrigger className="px-6 py-4 transition-colors duration-200 hover:no-underline hover:bg-gray-50/50">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-orange-100 rounded-lg">
                            <Shield className="w-4 h-4 text-orange-600" />
                          </div>
                          <div className="text-left">
                            <h4 className="text-[14px] font-semibold text-gray-900">Access Rules & Guidelines</h4>
                            <p className="text-xs text-gray-500 mt-0.5">Security policies and entry requirements</p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <div className="pl-11">
                          <p className="text-base leading-relaxed text-gray-900">
                            {siteData.accessNotes} {siteData.gateRules} {siteData.holidaySchedules}
                          </p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>

              {/* Social Media (new) */}
              <Card className="border-blue-100">
                <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
                  <CardTitle className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Social Media</h3>
                      <p className="mt-1 text-muted-foreground">Follow us on social platforms and stay connected</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    {/* Facebook */}
                    <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg bg-gray-50 dark:bg-gray-950/20 dark:border-gray-900/20">
                      <div className="flex items-center justify-center w-8 h-8 text-white bg-blue-600 rounded-lg">
                        <Facebook className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Facebook</label>
                        <p className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">{siteData.socialMedia?.facebook}</p>
                      </div>
                    </div>

                    {/* Instagram */}
                    <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg bg-gray-50 dark:bg-gray-950/20 dark:border-gray-900/20">
                      <div className="flex items-center justify-center w-8 h-8 text-white rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                        <Instagram className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Instagram</label>
                        <p className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">{siteData.socialMedia?.instagram}</p>
                      </div>
                    </div>

                    {/* X */}
                    <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg bg-gray-50 dark:bg-gray-950/20 dark:border-gray-900/20">
                      <div className="flex items-center justify-center w-8 h-8 text-white bg-black rounded-lg">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">X</label>
                        <p className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">{siteData.socialMedia?.x}</p>
                      </div>
                    </div>

                    {/* TikTok */}
                    <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg bg-gray-50 dark:bg-gray-950/20 dark:border-gray-900/20">
                      <div className="flex items-center justify-center w-8 h-8 text-white bg-black rounded-lg">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">TikTok</label>
                        <p className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">{siteData.socialMedia?.tiktok}</p>
                      </div>
                    </div>

                    {/* YouTube */}
                    <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg bg-gray-50 dark:bg-gray-950/20 dark:border-gray-900/20">
                      <div className="flex items-center justify-center w-8 h-8 text-white bg-red-600 rounded-lg">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">YouTube</label>
                        <p className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">{siteData.socialMedia?.youtube}</p>
                      </div>
                    </div>

                    {/* LinkedIn */}
                    <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg bg-gray-50 dark:bg-gray-950/20 dark:border-gray-900/20">
                      <div className="flex items-center justify-center w-8 h-8 text-white bg-blue-700 rounded-lg">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">LinkedIn</label>
                        <p className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">{siteData.socialMedia?.linkedin}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Properties Tab Content */}
        {selectedTab === "properties" && (
          <div className="space-y-6">

            {/* Properties Grid View */}
            <div className="space-y-4">
              {filteredProperties.length === 0 ? (
                // Empty State Placeholder
                <div className="flex flex-col items-center justify-center px-6 py-16 bg-white border border-blue-100 rounded-xl">
                  <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gray-100 rounded-full">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">No properties found</h3>
                  <p className="max-w-md mb-6 text-center text-gray-500">
                    {hasActiveFilters
                      ? "No properties match your current search criteria. Try adjusting your filters or search terms."
                      : "There are no properties available for this site at the moment."
                    }
                  </p>
                  {hasActiveFilters && (
                    <Button
                      variant="outline"
                      onClick={handleClearFilters}
                      className="flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Clear All Filters
                    </Button>
                  )}
                </div>
              ) : (
                <>
                  {/* Properties Grid */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {filteredProperties.map((property) => {
                      const getTypeColor = (type: string) => {
                        switch (type) {
                          case 'Residential - High-Rise':
                          case 'Residential - Landed':
                            return 'bg-blue-100 text-blue-800 border-blue-200';
                          case 'Commercial - Office':
                          case 'Commercial - Retail':
                          case 'Commercial - Mall':
                            return 'bg-green-100 text-green-800 border-green-200';
                          case 'Facility':
                            return 'bg-purple-100 text-purple-800 border-purple-200';
                          case 'Parking':
                            return 'bg-orange-100 text-orange-800 border-orange-200';
                          case 'Utility':
                            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
                          case 'Podium':
                            return 'bg-indigo-100 text-indigo-800 border-indigo-200';
                          case 'Standalone Unit':
                            return 'bg-teal-100 text-teal-800 border-teal-200';
                          default:
                            return 'bg-gray-100 text-gray-800 border-gray-200';
                        }
                      };

                      const getOccupancyColor = (rate: number) => {
                        if (rate >= 95) return 'text-green-600';
                        if (rate >= 85) return 'text-blue-600';
                        if (rate >= 70) return 'text-orange-600';
                        return 'text-red-600';
                      };

                      const getTypeIcon = (type: string) => {
                        switch (type) {
                          case 'Residential - High-Rise':
                          case 'Residential - Landed':
                            return <Building2 className="w-5 h-5 text-blue-600" />;
                          case 'Commercial - Office':
                          case 'Commercial - Retail':
                          case 'Commercial - Mall':
                            return <Building2 className="w-5 h-5 text-green-600" />;
                          case 'Facility':
                            return <Building2 className="w-5 h-5 text-purple-600" />;
                          case 'Parking':
                            return <Car className="w-5 h-5 text-orange-600" />;
                          case 'Utility':
                            return <Zap className="w-5 h-5 text-yellow-600" />;
                          case 'Podium':
                            return <Building2 className="w-5 h-5 text-indigo-600" />;
                          case 'Standalone Unit':
                            return <Building2 className="w-5 h-5 text-teal-600" />;
                          default:
                            return <Building2 className="w-5 h-5 text-gray-600" />;
                        }
                      };

                      return (
                        <Card key={property.id} className="transition-shadow duration-200 border-blue-100 cursor-pointer hover:shadow-lg">
                          <CardHeader className="pb-3">
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-lg ${getTypeColor(property.type).replace('text-', 'bg-').replace('800', '100')}`}>
                                {getTypeIcon(property.type)}
                              </div>
                              <div>
                                <CardTitle className="text-base font-semibold leading-tight text-gray-900">
                                  {property.propertyName}
                                </CardTitle>
                                <p className="mt-1 text-sm text-gray-500">ID: {property.propertyId}</p>
                              </div>
                            </div>
                          </CardHeader>

                          <CardContent className="pt-0">
                            <div className="space-y-4">
                              {/* Level Information */}
                              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <span className="text-sm text-gray-500">Level</span>
                                <span className="text-sm font-medium text-gray-900">{property.floor}</span>
                              </div>

                              {/* Units Count */}
                              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <span className="text-sm text-gray-500">Total Units</span>
                                <span className="text-sm font-semibold text-gray-900">{property.unitCount.toLocaleString()}</span>
                              </div>

                              {/* Occupancy Rate */}
                              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <span className="text-sm text-gray-500">Occupancy Rate</span>
                                <span className={`text-sm font-semibold ${getOccupancyColor(property.occupancyRate)}`}>
                                  {property.occupancyRate.toFixed(1)}%
                                </span>
                              </div>

                              {/* Property Type */}
                              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <span className="text-sm text-gray-500">Type</span>
                                <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${getTypeColor(property.type)}`}>
                                  {property.type}
                                </span>
                              </div>

                              {/* Status */}
                              <div className="flex items-center justify-between pt-2">
                                <span className="text-sm text-gray-500">Status</span>
                                <StatusBadge status={property.status} />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Showing X to X of X entries */}
                  <div className="mt-6 text-sm font-normal text-gray-400">
                    Showing 1 to {filteredProperties.length} of {mockPropertyData.length} entries
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Site QR Code Drawer */}
      <SiteQRCodeDrawer
        isOpen={qrCodeDrawerOpen}
        onClose={() => setQrCodeDrawerOpen(false)}
        siteName={siteData.siteName}
        siteId={siteData.siteId}
      />

      {/* Edit Site Drawer */}
      <SiteEditDrawer
        isOpen={SiteEditDrawerOpen}
        onClose={() => setSiteEditDrawerOpen(false)}
        siteData={siteData}
      />
    </div>
  );
}