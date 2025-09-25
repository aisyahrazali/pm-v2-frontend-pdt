import warning_icon from '../../../../public/images/login/warningIcon.png';
import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Textarea } from '../../ui/textarea';
import { toast } from 'sonner';
import { getSelectStyling, getLabelStyling, getTextareaStyling, getTextareaLabelStyling } from '../../ui/input-utils';

interface Account {
  id: string;
  propertyName: string;
  location: string;
  role: 'Admin' | 'Unit Owner' | 'Unit Member';
}

interface ReportAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: Account | null;
  onReportSuccess?: (accountId: string) => void;
}

const REPORT_REASONS = [
  'Not My Account',
  'Incorrect Linking',
  'Duplicate Account',
  'Other'
];

export function ReportAccountModal({ isOpen, onClose, account, onReportSuccess }: ReportAccountModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [customReason, setCustomReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTextareaFocused, setIsTextareaFocused] = useState(false);

  const handleClose = () => {
    setSelectedReason('');
    setCustomReason('');
    setIsFocused(false);
    setIsTextareaFocused(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedReason) {
      toast.error('Please select a reason for reporting');
      return;
    }

    if (selectedReason === 'Other' && !customReason.trim()) {
      toast.error('Please provide a reason for reporting');
      return;
    }

    if (!account) return;

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const reason = selectedReason === 'Other' ? customReason : selectedReason;
      toast.success(`Account reported successfully. Reason: ${reason}`);

      // Call the success callback to update the parent component
      if (onReportSuccess) {
        onReportSuccess(account.id);
      }

      handleClose();
    } catch (error) {
      console.error("Error reporting account:", error);
      toast.error('Failed to submit report. Please try again.');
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

  if (!account) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent
        className="sm:max-w-md w-full max-w-[calc(100vw-2rem)] mx-auto p-8 rounded-2xl border border-gray-200 shadow-xl"
        style={{ backgroundColor: '#ffffff' }}
      >
        <DialogHeader className="text-center space-y-4">
          <div className="flex justify-center mb-6">
            <img
              src={warning_icon}
              alt="Warning icon"
              className="w-16 h-16"
            />
          </div>
          <div>
            <DialogTitle className="text-xl text-gray-700 font-bold text-center">
              Report Account
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-center text-base font-normal leading-6">
              Are you sure you want to report this account to the support team?
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="mt-6 space-y-6 w-full max-w-full overflow-hidden">
          {/* Account Info */}
          <div className="text-center space-y-2 bg-gray-50 p-4 rounded-lg">
            {/* Role tag at the top */}
            <div className="flex justify-center">
              <span className={`px-2 py-1 rounded text-xs font-medium border ${getRoleColor(account.role)}`}>
                {account.role}
              </span>
            </div>

            {/* Community name on second line (bold) */}
            <h3 className="font-bold text-gray-800">{account.propertyName}</h3>

            {/* Block & Unit information on third line (smaller gray text) */}
            <p className="text-sm text-gray-600">{account.location}</p>
          </div>

          <form id="report-form" onSubmit={handleSubmit} className="space-y-6 w-full max-w-full">
            {/* Reason Selection and Custom Reason */}
            <div className="space-y-2">
              <div className="relative">
                <Select
                  value={selectedReason}
                  onValueChange={setSelectedReason}
                  disabled={false}
                >
                  <SelectTrigger
                    className={`${getSelectStyling(!!selectedReason, false)} [&>span]:leading-none [&>span]:text-base [&>span]:font-normal [&>span]:flex [&>span]:items-center [&>span]:gap-0 [&>span]:whitespace-nowrap [&>svg]:opacity-50 [&>svg]:shrink-0 [&>svg]:size-4 !data-[size=default]:h-12 !data-[size=sm]:h-12 ${!selectedReason ? '[&>span]:justify-center [&>span]:text-center [&>svg]:ml-0' : '[&>span]:justify-start [&>span]:text-left [&>svg]:ml-auto'}`}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    data-size="custom"
                    style={{ backgroundColor: '#ffffff' }}
                  >
                    <SelectValue placeholder="Reason" />
                  </SelectTrigger>
                  <SelectContent
                    style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }}
                    className="z-50"
                  >
                    {REPORT_REASONS.map((reason) => (
                      <SelectItem
                        key={reason}
                        value={reason}
                        className="hover:!bg-gray-100 focus:!bg-gray-100 data-[highlighted]:!bg-gray-100 cursor-pointer transition-colors duration-200 !text-gray-900"
                        style={{ backgroundColor: '#ffffff' }}
                      >
                        {reason}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!!selectedReason && (
                  <label className={getLabelStyling(!!selectedReason, isFocused, false)}>
                    Reason
                  </label>
                )}
              </div>

              {/* Custom Reason Textarea - Only show when "Other" is selected */}
              {selectedReason === 'Other' && (
                <div className="space-y-2">
                  <div className="relative w-full max-w-full">
                    <Textarea
                      id="custom-reason"
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      onFocus={() => setIsTextareaFocused(true)}
                      onBlur={() => setIsTextareaFocused(false)}
                      maxLength={300}
                      rows={4}
                      className={`${getTextareaStyling(customReason.trim().length > 0, false)} w-full min-w-0 resize-none overflow-x-hidden overflow-y-auto`}
                      style={{
                        backgroundColor: '#ffffff',
                        wordWrap: 'break-word',
                        overflowWrap: 'break-word',
                        whiteSpace: 'pre-wrap',
                        boxSizing: 'border-box'
                      }}
                    />
                    <label
                      htmlFor="custom-reason"
                      className={getTextareaLabelStyling(customReason.trim().length > 0, isTextareaFocused, false)}
                    >
                      State reason
                    </label>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    {customReason.length}/300
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              type="submit"
              form="report-form"
              className="w-full h-12 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center gap-2"
              disabled={isLoading || !selectedReason || (selectedReason === 'Other' && !customReason.trim())}
              onClick={handleSubmit}
            >
              {isLoading ? 'Reporting...' : 'Report'}
              {!isLoading && <ChevronRight className="w-4 h-4" />}
            </Button>

            <Button
              type="button"
              onClick={handleClose}
              className="w-full h-12 text-black hover:text-black rounded-lg border-0"
              style={{ backgroundColor: '#F1F5F9' }}
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}