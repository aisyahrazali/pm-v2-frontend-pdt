import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { Button } from '../../../../components/ui/button';
import { Checkbox } from '../../../../components/ui/checkbox';
import { toast } from 'sonner';
import { ReportAccountModal } from '../../../../components/custom/authentication/ReportAccountModal';

interface Account {
  id: string;
  propertyName: string;
  location: string;
  role: 'Admin' | 'Unit Owner' | 'Unit Member';
  registeredDate: string;
}

interface ReportedAccount {
  accountId: string;
  reportedDate: string;
}

interface AccountActivationFormProps {
  identifier: string;
  userName: string;
  onBack: () => void;
  onCancel: () => void;
  onComplete: () => void;
}

export function AccountActivationForm({
  identifier,
  userName,
  onBack,
  onCancel,
  onComplete
}: AccountActivationFormProps) {
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [accountToReport, setAccountToReport] = useState<Account | null>(null);
  const [reportedAccounts, setReportedAccounts] = useState<ReportedAccount[]>([]);

  // Mock accounts data - in real app this would come from API
  const accounts: Account[] = [
    {
      id: '1',
      propertyName: 'iTech Tower Sdn Bhd',
      location: 'L5-18-01, Block Kasturi',
      role: 'Admin',
      registeredDate: '26/09/2024'
    },
    {
      id: '2',
      propertyName: 'Glastonbury Neighbourhood Community',
      location: 'A-01-01, Block A',
      role: 'Unit Owner',
      registeredDate: '26/09/2024'
    },
    {
      id: '3',
      propertyName: 'Velocity Complex',
      location: 'LG-01-01, Jalan Harmoni 2',
      role: 'Unit Member',
      registeredDate: '26/09/2024'
    }
  ];

  const handleAccountToggle = (accountId: string, checked: boolean) => {
    if (checked) {
      setSelectedAccounts(prev => [...prev, accountId]);
    } else {
      setSelectedAccounts(prev => prev.filter(id => id !== accountId));
    }
  };

  const handleReport = (account: Account) => {
    setAccountToReport(account);
    setReportModalOpen(true);
  };

  const handleCloseReportModal = () => {
    setReportModalOpen(false);
    setAccountToReport(null);
  };

  const handleReportSuccess = (accountId: string) => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });

    setReportedAccounts(prev => [...prev, { accountId, reportedDate: formattedDate }]);
    // Remove reported account from selected accounts
    setSelectedAccounts(prev => prev.filter(id => id !== accountId));
    handleCloseReportModal();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedAccounts.length === 0) {
      toast.error('Please select at least one account to activate');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success(`Successfully activated ${selectedAccounts.length} account(s)!`);
      onComplete();
    } catch (error) {
      console.error("Error activating accounts:", error);
      toast.error('Failed to activate accounts. Please try again.');
    } finally {
      setIsLoading(false);
    }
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

  const getAccountReportedDate = (accountId: string) => {
    const reportedAccount = reportedAccounts.find(reported => reported.accountId === accountId);
    return reportedAccount?.reportedDate;
  };

  const isAccountReported = (accountId: string) => {
    return reportedAccounts.some(reported => reported.accountId === accountId);
  };

  return (
    <>
      <div className="w-full max-w-md p-8 mx-auto">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <button
              onClick={onBack}
              className="mr-4 text-gray-600 hover:text-gray-800"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold text-gray-800 underline decoration-gray-300">Account Activation</h2>
          </div>
          <p className="mb-4 text-gray-600">
            Your contact is linked to several inactive accounts.
            <br />
            Confirm your info and select accounts to activate.
          </p>

          <div className="p-4 mb-6 rounded-lg bg-gray-50">
            <h3 className="font-bold text-gray-800">{userName}</h3>
            <p className="text-gray-600">{identifier}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {accounts.map((account) => {
              const reportedDate = getAccountReportedDate(account.id);
              const isReported = isAccountReported(account.id);

              return (
                <div key={account.id} className="p-4 space-y-3 border border-gray-200 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id={`account-${account.id}`}
                      checked={selectedAccounts.includes(account.id)}
                      disabled={isReported}
                      onCheckedChange={(checked) => handleAccountToggle(account.id, checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${getRoleColor(account.role)}`}>
                          {account.role}
                        </span>
                        {!isReported && (
                          <button
                            type="button"
                            onClick={() => handleReport(account)}
                            className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600"
                          >
                            <Flag className="w-3 h-3" />
                            <span>Report</span>
                          </button>
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{account.propertyName}</h4>
                        <p className="text-sm text-gray-600">{account.location}</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        {reportedDate ? `Reported on ${reportedDate}` : `Registered on ${account.registeredDate}`}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-[10px]">
            <Button
              type="submit"
              className="flex items-center justify-center w-full h-12 gap-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
              disabled={isLoading || selectedAccounts.length === 0}
            >
              {isLoading ? 'Activating...' : 'Continue'}
              {!isLoading && <ChevronRight className="w-4 h-4" />}
            </Button>

            <Button
              type="button"
              className="w-full h-12 text-black border-0 rounded-lg hover:text-black"
              style={{ backgroundColor: '#F1F5F9' }}
              onClick={onCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>

      {/* Report Account Modal */}
      <ReportAccountModal
        isOpen={reportModalOpen}
        onClose={handleCloseReportModal}
        account={accountToReport}
        onReportSuccess={handleReportSuccess}
      />
    </>
  );
}