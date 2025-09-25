export interface CompanyData {
  id: string;
  no: number;
  company_col2: string;
  name: string;
  company_col4: string;
  company_col5: string;
  company_col6: string;
  company_col7: string;
  company_col8: string;
  company_col9: string;
  company_col10: string;
  company_col11: string;
  company_col12: string;
  company_col13: string;
}

// Mock data for companies
export const mockCompanyData: CompanyData[] = [
  {
    id: '1',
    no: 1,
    company_col2: 'TECH001',
    name: 'Tech Innovators Sdn Bhd',
    company_col4: 'Technology',
    company_col5: 'Kuala Lumpur',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2020-01-15',
    company_col9: 'Software Development',
    company_col10: 'Large',
    company_col11: 'Public',
    company_col12: 'Yes',
    company_col13: 'Premium'
  },
  {
    id: '2',
    no: 2,
    company_col2: 'FIN002',
    name: 'Financial Solutions Group',
    company_col4: 'Finance',
    company_col5: 'Petaling Jaya',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2018-03-22',
    company_col9: 'Banking Services',
    company_col10: 'Medium',
    company_col11: 'Private',
    company_col12: 'Yes',
    company_col13: 'Standard'
  },
  {
    id: '3',
    no: 3,
    company_col2: 'MFG003',
    name: 'Manufacturing Excellence Ltd',
    company_col4: 'Manufacturing',
    company_col5: 'Shah Alam',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2019-07-10',
    company_col9: 'Industrial Manufacturing',
    company_col10: 'Large',
    company_col11: 'Public',
    company_col12: 'No',
    company_col13: 'Basic'
  },
  {
    id: '4',
    no: 4,
    company_col2: 'RET004',
    name: 'Retail Dynamics Corporation',
    company_col4: 'Retail',
    company_col5: 'Johor Bahru',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2021-02-14',
    company_col9: 'Consumer Goods',
    company_col10: 'Medium',
    company_col11: 'Private',
    company_col12: 'Yes',
    company_col13: 'Premium'
  },
  {
    id: '5',
    no: 5,
    company_col2: 'HTH005',
    name: 'Healthcare Partners Malaysia',
    company_col4: 'Healthcare',
    company_col5: 'Penang',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2017-11-08',
    company_col9: 'Medical Services',
    company_col10: 'Large',
    company_col11: 'Public',
    company_col12: 'Yes',
    company_col13: 'Premium'
  },
  {
    id: '6',
    no: 6,
    company_col2: 'EDU006',
    name: 'Educational Services Network',
    company_col4: 'Education',
    company_col5: 'Cyberjaya',
    company_col6: 'Malaysia',
    company_col7: 'Inactive',
    company_col8: '2016-05-30',
    company_col9: 'Online Learning',
    company_col10: 'Small',
    company_col11: 'Private',
    company_col12: 'No',
    company_col13: 'Basic'
  },
  {
    id: '7',
    no: 7,
    company_col2: 'LOG007',
    name: 'Logistics Hub International',
    company_col4: 'Logistics',
    company_col5: 'Port Klang',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2022-01-12',
    company_col9: 'Supply Chain',
    company_col10: 'Large',
    company_col11: 'Public',
    company_col12: 'Yes',
    company_col13: 'Standard'
  },
  {
    id: '8',
    no: 8,
    company_col2: 'ENR008',
    name: 'Green Energy Solutions',
    company_col4: 'Energy',
    company_col5: 'Kota Kinabalu',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2020-09-18',
    company_col9: 'Renewable Energy',
    company_col10: 'Medium',
    company_col11: 'Private',
    company_col12: 'Yes',
    company_col13: 'Premium'
  },
  {
    id: '9',
    no: 9,
    company_col2: 'AGR009',
    name: 'Agricultural Innovations Sdn Bhd',
    company_col4: 'Agriculture',
    company_col5: 'Kuching',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2019-04-25',
    company_col9: 'Smart Farming',
    company_col10: 'Medium',
    company_col11: 'Private',
    company_col12: 'No',
    company_col13: 'Standard'
  },
  {
    id: '10',
    no: 10,
    company_col2: 'TRV010',
    name: 'Travel & Tourism Enterprise',
    company_col4: 'Tourism',
    company_col5: 'Langkawi',
    company_col6: 'Malaysia',
    company_col7: 'Inactive',
    company_col8: '2015-12-03',
    company_col9: 'Hospitality',
    company_col10: 'Small',
    company_col11: 'Private',
    company_col12: 'No',
    company_col13: 'Basic'
  },
  {
    id: '11',
    no: 11,
    company_col2: 'CON011',
    name: 'Construction Leaders Malaysia',
    company_col4: 'Construction',
    company_col5: 'Ipoh',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2021-08-16',
    company_col9: 'Civil Engineering',
    company_col10: 'Large',
    company_col11: 'Public',
    company_col12: 'Yes',
    company_col13: 'Premium'
  },
  {
    id: '12',
    no: 12,
    company_col2: 'TEL012',
    name: 'Telecommunications Advance Corp',
    company_col4: 'Telecommunications',
    company_col5: 'Melaka',
    company_col6: 'Malaysia',
    company_col7: 'Active',
    company_col8: '2018-10-07',
    company_col9: 'Network Services',
    company_col10: 'Large',
    company_col11: 'Public',
    company_col12: 'Yes',
    company_col13: 'Standard'
  }
];
