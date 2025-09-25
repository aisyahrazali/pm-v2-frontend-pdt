import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '../../../../components/ui/button';
import { toast } from 'sonner';

interface Account {
  id: string;
  propertyName: string;
  location: string;
  role: 'Admin' | 'Unit Owner' | 'Unit Member';
}

interface ManageAccountFormProps {
  onBack: () => void;
  onCancel: () => void;
  onComplete: (primaryAccountId: string) => void;
}

const mockAccounts: Account[] = [
  {
    id: '1',
    propertyName: 'iTech Tower Sdn Bhd',
    location: 'L5-18-01, Block Kasturi',
    role: 'Admin'
  },
  {
    id: '2',
    propertyName: 'Glastonbury Neighbourhood',
    location: 'A-01-01, Block A',
    role: 'Unit Owner'
  },
  {
    id: '3',
    propertyName: 'Velocity Complex',
    location: 'LG-01-01, Jalan Harmoni 2',
    role: 'Unit Member'
  },
  {
    id: '4',
    propertyName: 'Sunway Pyramid Tower',
    location: 'B-15-03, Block B',
    role: 'Admin'
  },
  {
    id: '5',
    propertyName: 'KLCC Residence',
    location: 'C-22-05, Tower C',
    role: 'Unit Owner'
  },
  {
    id: '6',
    propertyName: 'Mont Kiara Suite',
    location: 'D-08-12, Block D',
    role: 'Unit Member'
  }
];

export function ManageAccountForm({ onBack, onCancel, onComplete }: ManageAccountFormProps) {
  const [selectedAccount, setSelectedAccount] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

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

  const handleAccountSelect = (accountId: string) => {
    setSelectedAccount(accountId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedAccount) {
      toast.error('Please select an account to continue');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const selectedAccountData = mockAccounts.find(account => account.id === selectedAccount);
      toast.success(`Primary account set to ${selectedAccountData?.propertyName}`);

      onComplete(selectedAccount);
    } catch (error) {
      console.error("Error setting primary account:", error);
      toast.error('Failed to set primary account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-8">
      <div className="mb-8">
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="mr-4 text-gray-600 hover:text-gray-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl text-gray-800 underline decoration-gray-300 font-bold">Manage Account</h2>
        </div>

        <p className="text-gray-600 mb-1">
          You have multiple sign-ins linked to your email.
        </p>
        <p className="text-gray-600">
          Select <span className="font-medium">one</span> as your <span className="font-medium">primary account</span>.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Account Selection - Scrollable Container */}
        <div className="h-100 max-h-100 overflow-y-auto border border-gray-200 rounded-lg p-1">
          <div className="space-y-3 p-2">
            {mockAccounts.map((account) => (
              <div
                key={account.id}
                className={`relative p-4 rounded-xl border-1 cursor-pointer transition-all ${selectedAccount === account.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
                  }`}
                onClick={() => handleAccountSelect(account.id)}
              >
                {/* Radio button in top-left */}
                <div className="absolute top-4 left-4">
                  <div className={`w-5 h-5 rounded-full border-1 ${selectedAccount === account.id
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                    }`}>
                    {selectedAccount === account.id && (
                      <div className="w-full h-full rounded-full bg-blue-500 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Account content with left padding to account for radio button */}
                <div className="pl-8">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${getRoleColor(account.role)}`}>
                      {account.role}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-800 mb-1">{account.propertyName}</h3>
                  <p className="text-gray-600">{account.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-[10px]">
          <Button
            type="submit"
            className={`w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-colors ${isLoading || !selectedAccount
              ? 'bg-blue-500/50 text-white cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            disabled={isLoading || !selectedAccount}
          >
            {isLoading ? 'Setting Primary Account...' : 'Continue'}
            {!isLoading && selectedAccount && <ChevronRight className="w-4 h-4" />}
          </Button>

          <Button
            type="button"
            className="w-full h-12 text-black hover:text-black rounded-lg border-0"
            style={{ backgroundColor: '#F1F5F9' }}
            onClick={onCancel}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}