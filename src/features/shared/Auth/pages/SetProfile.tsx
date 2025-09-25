import { Check, ChevronDown, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import image_b46df20bc65f9eca7cffac6e5d0c5353dc8149ee from '../assets/b46df20bc65f9eca7cffac6e5d0c5353dc8149ee.png';
import { ProfileService } from '../services/Profile.Service';

interface Profile {
    id: string;
    propertyName: string;
    location: string;
    role: 'Superadmin' | 'Admin' | 'Unit Owner' | 'Unit Member' | 'Tenant' | 'Master Tenant';
    isPrimary?: boolean;
}


const mockAccounts: Profile[] = [

    // Superadmin roles (1 account)
    { id: '1', propertyName: 'Admin Portal', location: '', role: 'Superadmin', isPrimary: false },

    // Admin roles (20 accounts)
    { id: '2', propertyName: 'KLCC Twin Towers', location: 'Unit 15-02-10, Tower 1', role: 'Admin', isPrimary: false },
    { id: '3', propertyName: 'Mont Kiara Residence', location: 'Unit B-12-05, Block B', role: 'Admin', isPrimary: false },
    { id: '4', propertyName: 'Genting View Resort', location: 'Unit C-03-08, Block C', role: 'Admin', isPrimary: false },
    { id: '5', propertyName: 'Bangsar Shopping Centre', location: 'Unit LG-45, Lower Ground', role: 'Admin', isPrimary: false },
    { id: '6', propertyName: 'The Maple Residences', location: 'Unit D-20-12, Block D', role: 'Admin', isPrimary: false },
    { id: '7', propertyName: 'Marina Bay Suites', location: 'Unit E-08-15, Block E', role: 'Admin', isPrimary: false },
    { id: '8', propertyName: 'Penang Central Mall', location: 'Unit G-25, Ground Floor', role: 'Admin', isPrimary: false },
    { id: '9', propertyName: 'Damansara Heights', location: 'Unit F-16-03, Block F', role: 'Admin', isPrimary: false },
    { id: '10', propertyName: 'Langkawi Beach Resort', location: 'Unit H-05-22, Block H', role: 'Admin', isPrimary: false },
    { id: '11', propertyName: 'Pavilion Shopping Mall', location: 'Unit 2-18, Level 2', role: 'Admin', isPrimary: false },
    { id: '12', propertyName: 'Sri Hartamas Condos', location: 'Unit G-14-07, Block G', role: 'Admin', isPrimary: false },
    { id: '13', propertyName: 'Cameron Highlands Resort', location: 'Unit J-02-11, Block J', role: 'Admin', isPrimary: false },
    { id: '14', propertyName: 'Mid Valley Megamall', location: 'Unit 3-52, Level 3', role: 'Admin', isPrimary: false },
    { id: '15', propertyName: 'Tropicana Gardens', location: 'Unit K-09-18, Block K', role: 'Admin', isPrimary: false },
    { id: '16', propertyName: 'Port Dickson Beach Resort', location: 'Unit L-06-04, Block L', role: 'Admin', isPrimary: false },
    { id: '17', propertyName: 'Suria KLCC', location: 'Unit 4-88, Level 4', role: 'Admin', isPrimary: false },
    { id: '18', propertyName: 'The Connaught', location: 'Unit M-11-13, Block M', role: 'Admin', isPrimary: false },
    { id: '19', propertyName: 'Cherating Beach Resort', location: 'Unit N-07-21, Block N', role: 'Admin', isPrimary: false },
    { id: '20', propertyName: 'Sunway Pyramid', location: 'Unit 5-34, Level 5', role: 'Admin', isPrimary: false },

    // Unit Owner roles (20 accounts)
    { id: '21', propertyName: 'KL Sentral Station', location: 'Unit O-13-09, Block O', role: 'Unit Owner', isPrimary: false },
    { id: '22', propertyName: 'Plaza Mont Kiara', location: 'Unit P-17-06, Block P', role: 'Unit Owner', isPrimary: false },
    { id: '23', propertyName: 'Resorts World Genting', location: 'Unit Q-04-14, Block Q', role: 'Unit Owner', isPrimary: false },
    { id: '24', propertyName: 'One Utama Shopping Centre', location: 'Unit 6-77, Level 6', role: 'Unit Owner', isPrimary: false },
    { id: '25', propertyName: 'TTDI Residence', location: 'Unit R-19-08, Block R', role: 'Unit Owner', isPrimary: false },
    { id: '26', propertyName: 'The Datai Langkawi', location: 'Unit S-10-25, Block S', role: 'Unit Owner', isPrimary: false },
    { id: '27', propertyName: 'Gurney Plaza', location: 'Unit 7-42, Level 7', role: 'Unit Owner', isPrimary: false },
    { id: '28', propertyName: 'Desa Park City', location: 'Unit T-15-11, Block T', role: 'Unit Owner', isPrimary: false },
    { id: '29', propertyName: 'Four Seasons Resort Langkawi', location: 'Unit U-08-17, Block U', role: 'Unit Owner', isPrimary: false },
    { id: '30', propertyName: 'IOI City Mall', location: 'Unit 8-63, Level 8', role: 'Unit Owner', isPrimary: false },
    { id: '31', propertyName: 'Setia Walk', location: 'Unit V-12-23, Block V', role: 'Unit Owner', isPrimary: false },
    { id: '32', propertyName: 'Club Med Cherating', location: 'Unit W-06-19, Block W', role: 'Unit Owner', isPrimary: false },
    { id: '33', propertyName: 'Aeon Bukit Tinggi', location: 'Unit 9-28, Level 9', role: 'Unit Owner', isPrimary: false },
    { id: '34', propertyName: 'Kiara Bay', location: 'Unit X-14-05, Block X', role: 'Unit Owner', isPrimary: false },
    { id: '35', propertyName: 'Golden Sands Resort', location: 'Unit Y-09-16, Block Y', role: 'Unit Owner', isPrimary: false },
    { id: '36', propertyName: 'Arcoris Shopping Centre', location: 'Unit 10-51, Level 10', role: 'Unit Owner', isPrimary: false },
    { id: '37', propertyName: 'Verticas Residensi', location: 'Unit Z-18-07, Block Z', role: 'Unit Owner', isPrimary: false },
    { id: '38', propertyName: 'Hard Rock Hotel Penang', location: 'Unit AA-03-12, Block AA', role: 'Unit Owner', isPrimary: false },
    { id: '39', propertyName: 'The Gardens Mall', location: 'Unit 11-39, Level 11', role: 'Unit Owner', isPrimary: false },
    { id: '40', propertyName: 'Stonor 3', location: 'Unit BB-16-24, Block BB', role: 'Unit Owner', isPrimary: false },

    // Unit Member roles (20 accounts)
    { id: '41', propertyName: 'Shangri-La Rasa Sayang', location: 'Unit CC-11-09, Block CC', role: 'Unit Member', isPrimary: false },
    { id: '42', propertyName: 'Sunway Velocity Mall', location: 'Unit 12-67, Level 12', role: 'Unit Member', isPrimary: false },
    { id: '43', propertyName: 'The Binjai', location: 'Unit DD-07-15, Block DD', role: 'Unit Member', isPrimary: false },
    { id: '44', propertyName: 'Tanjung Rhu Resort', location: 'Unit EE-13-21, Block EE', role: 'Unit Member', isPrimary: false },
    { id: '45', propertyName: 'Quill City Mall', location: 'Unit 13-82, Level 13', role: 'Unit Member', isPrimary: false },
    { id: '46', propertyName: 'Residensi 22', location: 'Unit FF-19-04, Block FF', role: 'Unit Member', isPrimary: false },
    { id: '47', propertyName: 'Avani Sepang Goldcoast Resort', location: 'Unit GG-05-18, Block GG', role: 'Unit Member', isPrimary: false },
    { id: '48', propertyName: 'Empire Shopping Gallery', location: 'Unit 14-46, Level 14', role: 'Unit Member', isPrimary: false },
    { id: '49', propertyName: 'The Fennel', location: 'Unit HH-17-26, Block HH', role: 'Unit Member', isPrimary: false },
    { id: '50', propertyName: 'Lexis Hibiscus Resort', location: 'Unit II-02-13, Block II', role: 'Unit Member', isPrimary: false },
    { id: '51', propertyName: 'Nu Sentral', location: 'Unit 15-71, Level 15', role: 'Unit Member', isPrimary: false },
    { id: '52', propertyName: 'Platinum Lake PV21', location: 'Unit JJ-14-08, Block JJ', role: 'Unit Member', isPrimary: false },
    { id: '53', propertyName: 'The Westin Langkawi', location: 'Unit KK-10-20, Block KK', role: 'Unit Member', isPrimary: false },
    { id: '54', propertyName: 'IPC Shopping Centre', location: 'Unit 16-53, Level 16', role: 'Unit Member', isPrimary: false },
    { id: '55', propertyName: 'Soho Suites', location: 'Unit LL-06-17, Block LL', role: 'Unit Member', isPrimary: false },
    { id: '56', propertyName: 'The Ritz-Carlton Langkawi', location: 'Unit MM-12-03, Block MM', role: 'Unit Member', isPrimary: false },
    { id: '57', propertyName: 'Tropicana City Mall', location: 'Unit 17-29, Level 17', role: 'Unit Member', isPrimary: false },
    { id: '58', propertyName: 'Park Seven', location: 'Unit NN-18-14, Block NN', role: 'Unit Member', isPrimary: false },
    { id: '59', propertyName: 'Casa del Mar Langkawi', location: 'Unit OO-04-22, Block OO', role: 'Unit Member', isPrimary: false },
    { id: '60', propertyName: 'MyTOWN Shopping Centre', location: 'Unit 18-85, Level 18', role: 'Unit Member', isPrimary: false },

    // Tenant roles (20 accounts)
    { id: '61', propertyName: 'Paradigm Mall', location: 'Unit 19-37, Level 19', role: 'Tenant', isPrimary: false },
    { id: '62', propertyName: 'The Peak Residences', location: 'Unit PP-15-09, Block PP', role: 'Tenant', isPrimary: false },
    { id: '63', propertyName: 'Pangkor Laut Resort', location: 'Unit QQ-11-25, Block QQ', role: 'Tenant', isPrimary: false },
    { id: '64', propertyName: 'Starhill Gallery', location: 'Unit 20-62, Level 20', role: 'Tenant', isPrimary: false },
    { id: '65', propertyName: 'Twins Damansara', location: 'Unit RR-07-16, Block RR', role: 'Tenant', isPrimary: false },
    { id: '66', propertyName: 'The Danna Langkawi', location: 'Unit SS-13-02, Block SS', role: 'Tenant', isPrimary: false },
    { id: '67', propertyName: 'Sunway Giza Mall', location: 'Unit 21-48, Level 21', role: 'Tenant', isPrimary: false },
    { id: '68', propertyName: 'Arte Plus', location: 'Unit TT-19-18, Block TT', role: 'Tenant', isPrimary: false },
    { id: '69', propertyName: 'Berjaya Langkawi Resort', location: 'Unit UU-05-24, Block UU', role: 'Tenant', isPrimary: false },
    { id: '70', propertyName: 'Lot 10 Shopping Centre', location: 'Unit 22-73, Level 22', role: 'Tenant', isPrimary: false },
    { id: '71', propertyName: '1 Mont Kiara', location: 'Unit VV-16-11, Block VV', role: 'Tenant', isPrimary: false },
    { id: '72', propertyName: 'Mahkota Parade', location: 'Unit 23-59, Level 23', role: 'Tenant', isPrimary: false },
    { id: '73', propertyName: 'Holiday Inn Resort Penang', location: 'Unit WW-12-06, Block WW', role: 'Tenant', isPrimary: false },
    { id: '74', propertyName: 'Alamanda Shopping Centre', location: 'Unit 24-41, Level 24', role: 'Tenant', isPrimary: false },
    { id: '75', propertyName: 'Lumina Kiara', location: 'Unit XX-08-19, Block XX', role: 'Tenant', isPrimary: false },
    { id: '76', propertyName: 'Meritus Pelangi Beach Resort', location: 'Unit YY-14-27, Block YY', role: 'Tenant', isPrimary: false },
    { id: '77', propertyName: 'AEON Shah Alam', location: 'Unit 25-86, Level 25', role: 'Tenant', isPrimary: false },
    { id: '78', propertyName: 'The Sentral Residences', location: 'Unit ZZ-10-13, Block ZZ', role: 'Tenant', isPrimary: false },
    { id: '79', propertyName: 'Bayview Beach Resort', location: 'Unit AAA-06-21, Block AAA', role: 'Tenant', isPrimary: false },
    { id: '80', propertyName: 'Dataran Pahlawan', location: 'Unit 26-54, Level 26', role: 'Tenant', isPrimary: false },

    // Master Tenant roles (20 accounts)
    { id: '81', propertyName: 'Sri Penaga', location: 'Unit BBB-17-08, Block BBB', role: 'Master Tenant', isPrimary: false },
    { id: '82', propertyName: 'Sunway Carnival Mall', location: 'Unit 27-38, Level 27', role: 'Master Tenant', isPrimary: false },
    { id: '83', propertyName: 'The St. Regis Langkawi', location: 'Unit CCC-13-15, Block CCC', role: 'Master Tenant', isPrimary: false },
    { id: '84', propertyName: 'Central i-City', location: 'Unit 28-69, Level 28', role: 'Master Tenant', isPrimary: false },
    { id: '85', propertyName: 'Bangsar Peak', location: 'Unit DDD-09-23, Block DDD', role: 'Master Tenant', isPrimary: false },
    { id: '86', propertyName: 'Shangri-La Rasa Ria Resort', location: 'Unit EEE-15-04, Block EEE', role: 'Master Tenant', isPrimary: false },
    { id: '87', propertyName: 'East Coast Mall', location: 'Unit 29-75, Level 29', role: 'Master Tenant', isPrimary: false },
    { id: '88', propertyName: 'Kiaramas Ayuria', location: 'Unit FFF-11-17, Block FFF', role: 'Master Tenant', isPrimary: false },
    { id: '89', propertyName: 'Nexus Resort Karambunai', location: 'Unit GGG-07-26, Block GGG', role: 'Master Tenant', isPrimary: false },
    { id: '90', propertyName: 'Queensbay Mall', location: 'Unit 30-52, Level 30', role: 'Master Tenant', isPrimary: false },
    { id: '91', propertyName: 'KL Gateway', location: 'Unit HHH-18-12, Block HHH', role: 'Master Tenant', isPrimary: false },
    { id: '92', propertyName: 'Cyberjaya Tech Hub', location: 'Unit 31-64, Level 31', role: 'Master Tenant', isPrimary: false },
    { id: '93', propertyName: 'The Face Suites', location: 'Unit III-14-20, Block III', role: 'Master Tenant', isPrimary: false },
    { id: '94', propertyName: 'Hyatt Regency Kuantan Resort', location: 'Unit JJJ-10-05, Block JJJ', role: 'Master Tenant', isPrimary: false },
    { id: '95', propertyName: 'Publika Shopping Gallery', location: 'Unit 32-47, Level 32', role: 'Master Tenant', isPrimary: false },
    { id: '96', propertyName: 'Icon Residenz', location: 'Unit KKK-16-16, Block KKK', role: 'Master Tenant', isPrimary: false },
    { id: '97', propertyName: 'The Magellan Sutera Resort', location: 'Unit LLL-12-28, Block LLL', role: 'Master Tenant', isPrimary: false },
    { id: '98', propertyName: 'IKEA Cheras', location: 'Unit 33-81, Level 33', role: 'Master Tenant', isPrimary: false },
    { id: '99', propertyName: 'Setia Sky Residences', location: 'Unit MMM-08-07, Block MMM', role: 'Master Tenant', isPrimary: false },
    { id: '100', propertyName: 'Penang Hill Resort', location: 'Unit NNN-19-14, Block NNN', role: 'Master Tenant', isPrimary: false }
];

// Add custom CSS for any future animations if needed
const customStyles = `
  /* Custom styles can be added here */
`;

const SetProfile = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [hoveredAccount, setHoveredAccount] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedRole, setSelectedRole] = useState<string>('All Roles');
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const primaryAccountId = '1'; // Assuming the first profile is primary for demo

    // Determine if we should show primary account marker
    // Show primary marker only when coming from MainLayout (switch profile)
    // Don't show when coming from login (initial profile selection)
    const shouldShowPrimaryMarker = useMemo(() => {
        // Check if navigation came from login or from main layout
        // If there's no referrer or it's from login, don't show primary marker
        const searchParams = new URLSearchParams(location.search);
        const source = searchParams.get('source');

        // If explicitly coming from switch (MainLayout), show primary marker
        if (source === 'switch') {
            return true;
        }

        // If explicitly coming from login, don't show primary marker
        if (source === 'login') {
            return false;
        }

        // Default: check if there's any indication this is from login
        // If no specific source, assume it's from login (first time setup)
        return false;
    }, [location.search]);

    const getRoleColor = (role: string) => {
        switch (role) {
            case 'Admin':
                return 'text-green-600 bg-green-50 border-green-200';
            case 'Unit Owner':
                return 'text-blue-600 bg-blue-50 border-blue-200';
            case 'Unit Member':
                return 'text-purple-600 bg-purple-50 border-purple-200';
            case 'Tenant':
                return 'text-orange-600 bg-orange-50 border-orange-200';
            case 'Master Tenant':
                return 'text-red-600 bg-red-50 border-red-200';
            default:
                return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    // Get unique roles for filter dropdown in specified order
    const uniqueRoles = ['All Roles', 'Admin', 'Unit Owner', 'Unit Member', 'Master Tenant', 'Tenant'];

    const onComplete = (profile: Profile) => {
        console.log('Login as completed - redirecting to dashboard');

        // Determine the dashboard route based on the profile role
        const dashboardRoute = profile.role === 'Superadmin' ? '/_admin_/dashboard' : '/dashboard';

        // Navigate to the appropriate dashboard
        navigate(dashboardRoute);
    };


    const handleAccountClick = async (profile: Profile) => {
        try {
            // Show success toast
            toast.success(`Successfully logged in as ${profile.role} for ${profile.propertyName}`);

            // Navigate to dashboard immediately
            onComplete(profile);

        } catch (error) {
            console.error('Error logging into profile:', error);
            toast.error('Failed to log into profile. Please try again.');
        }
    };

    // Filter and sort accounts
    const filteredAndSortedAccounts = useMemo(() => {
        let filtered = mockAccounts;

        // Filter by search query if exists
        if (searchQuery.trim()) {
            filtered = filtered.filter(profile =>
                profile.propertyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                profile.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                profile.role.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Filter by selected role if not "All Roles"
        if (selectedRole !== 'All Roles') {
            filtered = filtered.filter(profile => profile.role === selectedRole);
        }

        // Sort so primary profile is first only when showing primary markers
        if (shouldShowPrimaryMarker) {
            return filtered.sort((a, b) => {
                if (a.id === primaryAccountId) return -1;
                if (b.id === primaryAccountId) return 1;
                return 0;
            });
        }

        // When not showing primary markers, keep original order (no special sorting)
        return filtered;
    }, [searchQuery, selectedRole, primaryAccountId, shouldShowPrimaryMarker]);

    const clearSearch = () => {
        setSearchQuery('');
    };

    const clearRoleFilter = () => {
        setSelectedRole('All Roles');
    };

    const handleRoleSelect = (role: string) => {
        setSelectedRole(role);
        setIsDropdownOpen(false);
    };

    // Show welcome toast on component mount
    useEffect(() => {
        toast.success('Login successful! Welcome back.');

        // Optional: Fetch profiles from API for future use
        console.log("Component mounted - fetching profiles...");

        ProfileService.getProfiles()
            .then(async (data) => {
                console.log("Fetched profiles:", data);

                // If profiles exist, automatically set the first profile
                if (data && data.length > 0) {
                    try {
                        console.log("Setting first profile with ID:", data[0].id);
                        const setProfileResponse = await ProfileService.setProfile({
                            profile_id: data[0].id
                        });
                        console.log("Profile set successfully:", setProfileResponse);
                    } catch (setProfileError) {
                        console.error("Error setting profile:", setProfileError);
                    }
                }
            })
            .catch((err) => {
                console.error("Error fetching profiles:", err);
                console.error("ProfileService error details:", err.message, err.stack);
            })
            .finally(() => {
                console.log("Profile fetching completed");
            });
    }, []); // Empty dependency array is correct here since we only want to fetch once on mount

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <>
            {/* Custom CSS Styles */}
            <style dangerouslySetInnerHTML={{ __html: customStyles }} />

            <div className="w-full bg-white flex items-center justify-center rounded-t-[200px] mt-8">
                <div className="w-full p-8 min-h-screen bg-gradient-to-b from-purple-50 to-blue-50 flex flex-col items-center justify-center rounded-t-[200px]">
                    {/* Header Image */}
                    <div className="w-full max-w-2xl mx-auto mb-8">
                        <img
                            src={image_b46df20bc65f9eca7cffac6e5d0c5353dc8149ee}
                            alt="Illustrated people"
                            className="w-full h-auto max-w-2xl mx-auto"
                        />
                    </div>

                    {/* Title, Description and Profile Selection Container */}
                    <div className="bg-white rounded-3xl p-8 w-full max-w-7xl mb-8">
                        {/* Title and Description */}
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent pb-2">
                                {shouldShowPrimaryMarker ? 'Switch Profile' : 'Login as'}
                            </h2>
                            <p className="text-gray-600 text-lg">
                                {shouldShowPrimaryMarker
                                    ? 'Choose a different profile to switch to.'
                                    : 'Please choose the profile you would like to log into.'
                                }
                            </p>
                        </div>

                        {/* Search and Filter Fields */}
                        <div className="mb-8 max-w-4xl mx-auto">
                            <div className="flex flex-col sm:flex-row gap-4">
                                {/* Search Field with floating input styling */}
                                <div className="flex-1">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Search className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Search accounts..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full h-11 pl-10 pr-10 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-500 transition-all duration-200 focus:outline-none focus:border-[#2B7FFF] focus:ring-2 focus:ring-[#2B7FFF]/20"
                                        />
                                        {searchQuery && (
                                            <button
                                                onClick={clearSearch}
                                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                            >
                                                <X className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Role Filter with floating select styling */}
                                <div className="sm:w-64">
                                    <div className="relative" ref={dropdownRef}>
                                        <button
                                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                            className="w-full h-11 p-4 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 transition-all duration-200 focus:outline-none focus:border-[#2B7FFF] focus:ring-2 focus:ring-[#2B7FFF]/20 cursor-pointer text-left flex items-center justify-between"
                                        >
                                            <span>{selectedRole}</span>
                                            <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {selectedRole !== 'All Roles' && (
                                            <button
                                                onClick={clearRoleFilter}
                                                className="absolute inset-y-0 right-8 pr-1 flex items-center z-10"
                                            >
                                                <X className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors" />
                                            </button>
                                        )}

                                        {/* Custom dropdown menu */}
                                        {isDropdownOpen && (
                                            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1 max-h-60 overflow-y-auto">
                                                {uniqueRoles.map((role) => (
                                                    <button
                                                        key={role}
                                                        onClick={() => handleRoleSelect(role)}
                                                        className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center justify-between ${selectedRole === role
                                                            ? 'bg-blue-50 text-blue-700'
                                                            : 'text-gray-900'
                                                            }`}
                                                    >
                                                        <span>{role}</span>
                                                        {selectedRole === role && (
                                                            <Check className="h-4 w-4 text-blue-600" />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Profile Selection - Scrollable Container */}
                        <div className="max-h-[600px] overflow-y-auto">
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 px-2 pt-4">
                                {filteredAndSortedAccounts.length === 0 ? (
                                    <div className="col-span-full text-center py-8">
                                        <div className="text-gray-400 mb-2">
                                            <Search className="h-12 w-12 mx-auto mb-3" />
                                        </div>
                                        <p className="text-gray-500 text-lg">No accounts found</p>
                                        <p className="text-gray-400 text-sm">Try adjusting your search terms or role filter</p>
                                    </div>
                                ) : (
                                    filteredAndSortedAccounts.map((profile) => {
                                        const isPrimary = shouldShowPrimaryMarker && primaryAccountId === profile.id;
                                        const isHovered = hoveredAccount === profile.id;

                                        return (
                                            <div
                                                key={profile.id}
                                                className={`relative p-4 rounded-xl border transition-all cursor-pointer ${isPrimary
                                                    ? 'border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-200'
                                                    : isHovered
                                                        ? 'border-gray-300 bg-gray-50 shadow-lg ring-1 ring-blue-500 ring-opacity-50'
                                                        : 'border-gray-200 bg-white hover:shadow-lg hover:ring-1 hover:ring-blue-500 hover:ring-opacity-100'
                                                    }`}
                                                onClick={() => handleAccountClick(profile)}
                                                onMouseEnter={() => setHoveredAccount(profile.id)}
                                                onMouseLeave={() => setHoveredAccount('')}
                                            >


                                                {/* Primary Badge */}
                                                {isPrimary && (
                                                    <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                                                        PRIMARY
                                                    </div>
                                                )}

                                                {/* Profile Content */}
                                                <div className="text-center space-y-2">
                                                    {/* Role Badge */}
                                                    <div className="mb-3">
                                                        <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getRoleColor(profile.role)} ${isPrimary ? 'ring-2 ring-blue-300' : ''
                                                            }`}>
                                                            {profile.role.toUpperCase()}
                                                        </span>
                                                    </div>

                                                    {/* Property Details */}
                                                    <div className="space-y-1">
                                                        <h3 className={`text-sm font-semibold line-clamp-2 ${isPrimary ? 'text-blue-800' : 'text-gray-800'
                                                            }`}>{profile.propertyName}</h3>
                                                        <p className={`text-xs line-clamp-1 ${isPrimary ? 'text-blue-600' : 'text-gray-600'
                                                            }`}>{profile.location}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SetProfile