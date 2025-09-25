
import { Check, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import LoginAsImg from '../../../../../public/images/login/LoginAsImg.png';
import coloredGuyIcon from '../../../../../public/images/login/coloredGuyIcon.png';
import coloredHouseIcon from '../../../../../public/images/login/coloredHouseIcon.png';
import guyIcon from '../../../../../public/images/login/guyIcon.png';
import houseIcon from '../../../../../public/images/login/houseIcon.png';
import { Button } from '../../../../components/ui/button';

interface Profile {
  id: string;
  company_name: string;
  property_id: string | null;
  role: 'SUPERADMIN' | 'Admin' | 'Unit Owner' | 'Unit Member';
}


interface LoginAsFormProps {
  onCancel: () => void;
  onComplete: () => void;
  primaryProfileId: string;
  currentLoggedInProfileId: string;
  onSetPrimaryProfile: (profileId: string) => void;
  customFooterLeft?: React.ReactNode;
}

const mockProfiles: Profile[] = [
  {
    id: '1',
    company_name: 'iTech Tower Sdn Bhd',
    property_id: 'L5-18-01, Block Kasturi',
    role: 'Admin'
  },
  {
    id: '2',
    company_name: 'Glastonbury Neighbourhood Community',
    property_id: 'A-01-01, Block A',
    role: 'Unit Owner'
  },
  {
    id: '3',
    company_name: 'Velocity Complex',
    property_id: 'LG-01-01, Jalan Harmoni 2',
    role: 'Unit Member'
  },
  {
    id: '4',
    company_name: 'Sunway Pyramid Tower',
    property_id: 'B-12-03, Block B',
    role: 'Admin'
  },
  {
    id: '5',
    company_name: 'KLCC Residences',
    property_id: 'A-25-05, Tower A',
    role: 'Unit Owner'
  },
  {
    id: '6',
    company_name: 'Mont Kiara Sophia',
    property_id: 'C-08-12, Block C',
    role: 'Unit Member'
  },
  {
    id: '7',
    company_name: 'One Menerung',
    property_id: 'D-15-07, Block D',
    role: 'Admin'
  },
  {
    id: '8',
    company_name: 'The Face Platinum Suites',
    property_id: 'E-22-04, Tower E',
    role: 'Unit Owner'
  }
];

export function LoginAsForm({ onComplete, primaryProfileId, currentLoggedInProfileId, onSetPrimaryProfile }: LoginAsFormProps) {
  const navigate = useNavigate();
  const [hoveredProfile, setHoveredProfile] = useState<string>('');
  const [selectedProfileToLogin, setSelectedProfileToLogin] = useState<string>(currentLoggedInProfileId);

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Unit Owner':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Unit Member':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getProfileIcon = (profile: Profile, isPrimary: boolean, isHovered: boolean) => {
    const shouldShowColored = isPrimary || isHovered;

    if (profile.role === 'Admin') {
      return shouldShowColored ? coloredGuyIcon : guyIcon;
    } else {
      return shouldShowColored ? coloredHouseIcon : houseIcon;
    }
  };

  const handleProfileSelection = (profile: Profile) => {
    // Just select the profile, don't login immediately
    setSelectedProfileToLogin(profile.id);
  };

  const handleProfileClick = async (profile: Profile) => {
    try {
      // Show loading state or processing message
      toast.loading(`Logging into ${profile.role} profile for ${profile.company_name}...`);

      await new Promise(resolve => setTimeout(resolve, 1000));

      // Dismiss loading toast
      toast.dismiss();
      toast.success(`Successfully logged into ${profile.role} profile for ${profile.company_name}`);

      // Store the selected profile information in localStorage
      localStorage.setItem('currentProfileId', profile.id);
      localStorage.setItem('currentProfileRole', profile.role);
      localStorage.setItem('currentProfileProperty', profile.company_name);

      // Redirect to dashboard after successful login
      navigate('/dashboard');

      onComplete();
    } catch (error) {
      toast.dismiss();
      console.error("Error logging into profile:", error);
      toast.error('Failed to log into profile. Please try again.');
    }
  };

  // const handleSetProfile = async () => {

  //   const { data } = await axios.post('https://apiv2.timetecbuilding.com/user/set-profile', {
  //     profile_id: 'hLuCcdI39vNrLmrR08hCOPWQoAu95uefp3N0ugeJrDY=',
  //     database_id: 'OtYdv6+nzdAICYVOEGgPg1AzAfpan1OksE+zLBy7JNQ=',
  //   }, {
  //     headers: {
  //       'Authorization': 'Bearer ' + sessionStorage.getItem('access_token')
  //     }
  //   });
  //   console.log(data);
  // }

  const handleSetPrimary = (profileId: string, event: React.MouseEvent) => {
    event.stopPropagation();

    // If clicking on current primary profile, unset it
    if (primaryProfileId === profileId) {
      onSetPrimaryProfile('');
      toast.success('Primary profile removed');
    } else {
      onSetPrimaryProfile(profileId);
      toast.success('Primary profile updated successfully');
    }
  };

  // Sort profiles so primary profile is always first
  const sortedProfiles = [...mockProfiles].sort((a, b) => {
    if (a.id === primaryProfileId) return -1;
    if (b.id === primaryProfileId) return 1;
    return 0;
  });

  return (
    <div className="w-full h-full bg-gradient-to-b from-purple-50 to-blue-50 flex flex-col overflow-hidden rounded-t-[100px] sm:rounded-t-[150px] md:rounded-t-[200px]">
      {/* Header Image */}
      <div className="flex justify-center flex-shrink-0 w-full pt-4 pb-2 sm:pt-6 sm:pb-4">
        <img
          src={LoginAsImg}
          alt="Illustrated people"
          className="object-contain w-auto h-24 px-4 sm:h-28 md:h-32"
        />
      </div>

      {/* Title, Description and Profile Selection Container */}
      <div className="flex flex-col flex-1 mx-6 mb-6 overflow-hidden bg-white rounded-3xl">
        {/* Title and Description */}
        <div className="flex-shrink-0 px-8 py-6 text-center">
          <h2 className="mb-2 text-2xl font-bold text-gray-800">Login as</h2>
          <p className="text-gray-600">
            Please choose the profile you would like to log into.
          </p>
        </div>

        {/* Profile Selection - Horizontal Scroll (3.5 cards visible) */}
        <div className="flex-1 px-6 pb-6 overflow-hidden">
          <div
            className="flex h-full gap-6 pb-4 overflow-x-auto scrollbar-thin"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#CBD5E1 #F1F5F9'
            }}
          >
            {sortedProfiles.map((profile) => {
              const isPrimary = primaryProfileId === profile.id;
              const isCurrentLoggedIn = currentLoggedInProfileId === profile.id;
              const isSelectedToLogin = selectedProfileToLogin === profile.id;
              const isHovered = hoveredProfile === profile.id;
              const isPrimaryAndCurrent = isPrimary && isCurrentLoggedIn;

              return (
                <div
                  key={profile.id}
                  className={`relative flex-shrink-0 p-6 rounded-2xl border-2 cursor-pointer transition-all hover:shadow-xl ${isPrimaryAndCurrent
                    ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 shadow-lg shadow-indigo-100/50'
                    : isCurrentLoggedIn
                      ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-purple-100 shadow-lg shadow-purple-100/50'
                      : isPrimary
                        ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg shadow-blue-100/50'
                        : isSelectedToLogin
                          ? 'border-emerald-400 bg-gradient-to-br from-emerald-50 to-green-50 shadow-lg shadow-emerald-100/50'
                          : 'border-gray-200 hover:border-blue-300 bg-white hover:shadow-md'
                    }`}
                  style={{
                    width: 'calc((100% - 5 * 1.5rem) / 3.5)',
                    minWidth: '280px'
                  }}
                  onClick={() => handleProfileSelection(profile)}
                  onMouseEnter={() => setHoveredProfile(profile.id)}
                  onMouseLeave={() => setHoveredProfile('')}
                >
                  {/* Badges Container */}
                  <div className="absolute flex flex-col gap-1 top-4 right-4">
                    {isSelectedToLogin && !isCurrentLoggedIn && (
                      <span className="px-3 py-1 text-xs font-semibold border rounded-full text-emerald-700 bg-emerald-200 border-emerald-300">
                        Will Login
                      </span>
                    )}
                    {isPrimaryAndCurrent && (
                      <span className="px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-200 border border-indigo-300 rounded-full">
                        Primary & Current
                      </span>
                    )}
                    {isCurrentLoggedIn && !isPrimaryAndCurrent && (
                      <span className="px-3 py-1 text-xs font-semibold text-purple-700 bg-purple-200 border border-purple-300 rounded-full">
                        Current
                      </span>
                    )}
                    {isPrimary && !isPrimaryAndCurrent && (
                      <span className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-100 border border-blue-200 rounded-full">
                        Primary
                      </span>
                    )}
                  </div>

                  {/* Set Primary Button (Star/Tick) */}
                  <div className="absolute top-4 left-4">
                    <button
                      onClick={(e) => handleSetPrimary(profile.id, e)}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${isPrimary
                        ? 'bg-blue-500 border-blue-500 text-white hover:bg-blue-600'
                        : 'border-gray-300 hover:border-blue-400 bg-white hover:bg-blue-50'
                        }`}
                      title={isPrimary ? "Remove Primary Profile" : "Set as Primary Profile"}
                    >
                      {isPrimary ? (
                        <Check size={16} />
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      )}
                    </button>
                  </div>

                  {/* Profile Content */}
                  <div className="pt-6 text-center">
                    {/* User Icon */}
                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4">
                      <img
                        src={getProfileIcon(profile, isPrimary || isCurrentLoggedIn, isHovered)}
                        alt={`${profile.role} icon`}
                        className="object-contain w-full h-full"
                      />
                    </div>

                    <div className="mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${isPrimaryAndCurrent
                        ? 'text-indigo-700 bg-indigo-100 border-indigo-200'
                        : isCurrentLoggedIn
                          ? 'text-purple-700 bg-purple-100 border-purple-200'
                          : isPrimary
                            ? 'text-blue-700 bg-blue-100 border-blue-200'
                            : isSelectedToLogin
                              ? 'text-emerald-700 bg-emerald-100 border-emerald-200'
                              : isHovered
                                ? getRoleColor(profile.role)
                                : 'text-gray-700 bg-gray-100 border-gray-200'
                        }`}>
                        {profile.role.toUpperCase()}
                      </span>
                    </div>

                    <h3 className={`text-base font-semibold mb-1 ${isPrimaryAndCurrent
                      ? 'text-indigo-800'
                      : isCurrentLoggedIn
                        ? 'text-purple-800'
                        : isPrimary
                          ? 'text-blue-800'
                          : isSelectedToLogin
                            ? 'text-emerald-800'
                            : 'text-gray-800'
                      }`}>
                      {profile.company_name}
                    </h3>
                    <p className={`text-sm ${isPrimaryAndCurrent
                      ? 'text-indigo-600'
                      : isCurrentLoggedIn
                        ? 'text-purple-600'
                        : isPrimary
                          ? 'text-blue-600'
                          : isSelectedToLogin
                            ? 'text-emerald-600'
                            : 'text-gray-600'
                      }`}>
                      {profile.property_id}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between px-8 py-4 border-t border-gray-100">
          <Button
            variant="ghost"
            onClick={handleBackToDashboard}
            className="flex items-center gap-1.5 text-gray-600 hover:text-gray-800 hover:bg-gray-100/80 transition-colors px-3 py-1.5 h-auto"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </Button>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              {selectedProfileToLogin ? (
                <>
                  Ready to login to: <span className="font-semibold text-emerald-700">
                    {sortedProfiles.find(acc => acc.id === selectedProfileToLogin)?.company_name}
                  </span>
                </>
              ) : (
                'Select an profile to login'
              )}
            </div>
            <button
              onClick={() => {
                if (selectedProfileToLogin) {
                  const profile = sortedProfiles.find(acc => acc.id === selectedProfileToLogin);
                  if (profile) {
                    // Handle the continue login button click
                    handleProfileClick(profile);
                  }
                }
              }}
              disabled={!selectedProfileToLogin}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${selectedProfileToLogin
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
            >
              Continue Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}