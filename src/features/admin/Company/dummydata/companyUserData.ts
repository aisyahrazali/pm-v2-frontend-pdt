export interface CompanyUserData {
  id: string;
  no: number;
  role: string;
  fullName: string;
  email: string;
  companyId?: string;
  companyName?: string;
  status?: string;
  joinDate?: string;
  department?: string;
  phone?: string;
}

// Mock data for company users
export const mockCompanyUserData: CompanyUserData[] = [
  {
    id: '1',
    no: 1,
    role: 'CEO',
    fullName: 'Ahmad Zulkifli bin Abdullah',
    email: 'ahmad.zulkifli@techinnovators.com.my',
    companyId: '1',
    companyName: 'Tech Innovators Sdn Bhd',
    status: 'Active',  
    joinDate: '2020-01-15',
    department: 'Executive',
    phone: '+60123456789'
  },
  {
    id: '2',
    no: 2,
    role: 'CTO',
    fullName: 'Siti Nurhaliza binti Mohamed',
    email: 'siti.nurhaliza@techinnovators.com.my',
    companyId: '1',
    companyName: 'Tech Innovators Sdn Bhd',
    status: 'Active',
    joinDate: '2020-02-01',
    department: 'Technology',
    phone: '+60123456790'
  },
  {
    id: '3',
    no: 3,
    role: 'HR Manager',
    fullName: 'Lim Wei Ming',
    email: 'wei.ming@techinnovators.com.my',
    companyId: '1',
    companyName: 'Tech Innovators Sdn Bhd',
    status: 'Active',
    joinDate: '2020-03-10',
    department: 'Human Resources',
    phone: '+60123456791'
  },
  {
    id: '4',
    no: 4,
    role: 'Finance Director',
    fullName: 'Rajesh Kumar Patel',
    email: 'rajesh.patel@financialsolutions.com.my',
    companyId: '2',
    companyName: 'Financial Solutions Group',
    status: 'Active',
    joinDate: '2018-03-22',
    department: 'Finance',
    phone: '+60123456792'
  },
  {
    id: '5',
    no: 5,
    role: 'Senior Analyst',
    fullName: 'Tan Bee Ling',
    email: 'bee.ling@financialsolutions.com.my',
    companyId: '2',
    companyName: 'Financial Solutions Group',
    status: 'Active',
    joinDate: '2019-01-15',
    department: 'Analytics',
    phone: '+60123456793'
  },
  {
    id: '6',
    no: 6,
    role: 'Operations Manager',
    fullName: 'Muhammad Hafiz bin Rahman',
    email: 'hafiz.rahman@manufacturingexcellence.com.my',
    companyId: '3',
    companyName: 'Manufacturing Excellence Ltd',
    status: 'Active',
    joinDate: '2019-07-10',
    department: 'Operations',
    phone: '+60123456794'
  },
  {
    id: '7',
    no: 7,
    role: 'Quality Control Supervisor',
    fullName: 'Chen Li Mei',
    email: 'li.mei@manufacturingexcellence.com.my',
    companyId: '3',
    companyName: 'Manufacturing Excellence Ltd',
    status: 'Active',
    joinDate: '2020-01-20',
    department: 'Quality Assurance',
    phone: '+60123456795'
  },
  {
    id: '8',
    no: 8,
    role: 'Store Manager',
    fullName: 'Priya Devi Krishnan',
    email: 'priya.krishnan@retaildynamics.com.my',
    companyId: '4',
    companyName: 'Retail Dynamics Corporation',
    status: 'Active',
    joinDate: '2021-02-14',
    department: 'Retail Operations',
    phone: '+60123456796'
  },
  {
    id: '9',
    no: 9,
    role: 'Assistant Manager',
    fullName: 'Wong Kar Wai',
    email: 'kar.wai@retaildynamics.com.my',
    companyId: '4',
    companyName: 'Retail Dynamics Corporation',
    status: 'Active',
    joinDate: '2021-06-01',
    department: 'Customer Service',
    phone: '+60123456797'
  },
  {
    id: '10',
    no: 10,
    role: 'Chief Medical Officer',
    fullName: 'Dr. Anuradha Sharma',
    email: 'anuradha.sharma@healthcarepartners.com.my',
    companyId: '5',
    companyName: 'Healthcare Partners Malaysia',
    status: 'Active',
    joinDate: '2017-11-08',
    department: 'Medical',
    phone: '+60123456798'
  },
  {
    id: '11',
    no: 11,
    role: 'Nurse Supervisor',
    fullName: 'Aminah binti Hassan',
    email: 'aminah.hassan@healthcarepartners.com.my',
    companyId: '5',
    companyName: 'Healthcare Partners Malaysia',
    status: 'Active',
    joinDate: '2018-03-15',
    department: 'Nursing',
    phone: '+60123456799'
  },
  {
    id: '12',
    no: 12,
    role: 'Academic Director',
    fullName: 'Professor David Lim',
    email: 'david.lim@educationalservices.com.my',
    companyId: '6',
    companyName: 'Educational Services Network',
    status: 'Inactive',
    joinDate: '2016-05-30',
    department: 'Academic Affairs',
    phone: '+60123456800'
  },
  {
    id: '13',
    no: 13,
    role: 'Logistics Coordinator',
    fullName: 'Faridah binti Ahmad',
    email: 'faridah.ahmad@logisticshub.com.my',
    companyId: '7',
    companyName: 'Logistics Hub International',
    status: 'Active',
    joinDate: '2022-01-12',
    department: 'Supply Chain',
    phone: '+60123456801'
  },
  {
    id: '14',
    no: 14,
    role: 'Warehouse Supervisor',
    fullName: 'Muthu Krishnan',
    email: 'muthu.krishnan@logisticshub.com.my',
    companyId: '7',
    companyName: 'Logistics Hub International',
    status: 'Active',
    joinDate: '2022-03-01',
    department: 'Warehouse Operations',
    phone: '+60123456802'
  },
  {
    id: '15',
    no: 15,
    role: 'Energy Engineer',
    fullName: 'Ng Swee Chin',
    email: 'swee.chin@greenenergy.com.my',
    companyId: '8',
    companyName: 'Green Energy Solutions',
    status: 'Active',
    joinDate: '2020-09-18',
    department: 'Engineering',
    phone: '+60123456803'
  }
];
