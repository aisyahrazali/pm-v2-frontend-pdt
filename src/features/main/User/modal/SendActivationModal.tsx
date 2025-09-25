import React from 'react';
import { Button } from '../../../../components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '../../../../components/ui/dialog';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { toast } from "sonner";
import { RadioGroup, RadioGroupItem } from '../../../../components/ui/radio-group';

interface SendActivationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (method: 'sms' | 'email') => void;
  userType: 'Employee' | 'Resident' | 'Tenant';
  userName: string;
  userEmail?: string;
  userPhone?: string;
}

export function SendActivationModal({
  isOpen,
  onClose,
  onSend,
  userName,
  userEmail,
  userPhone
}: SendActivationModalProps) {
  const [selectedMethod, setSelectedMethod] = React.useState<'sms' | 'email'>('email');

  const handleSend = () => {
    onSend(selectedMethod);
    onClose();

    // Show success toast notification
    const methodText = selectedMethod === 'sms' ? 'SMS' : 'Email';
    toast.success("Activation sent successfully!", {
      description: `${methodText} activation has been sent to ${userName}.`,
    });
  };

  const handleClose = () => {
    onClose();
    // Reset to default selection
    setSelectedMethod('email');
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-lg">
        <div className="flex flex-col items-center text-center p-6">
          {/* Blue Send Icon */}
          <div className="w-16 h-16 rounded-full border-2 border-blue-500 bg-blue-50 flex items-center justify-center mb-4">
            <Send className="w-8 h-8 text-blue-500" />
          </div>

          {/* Title */}
          <DialogTitle className="text-xl font-bold text-gray-900 mb-3">
            Send Activation
          </DialogTitle>

          {/* Description */}
          <div className="text-md text-gray-600 leading-relaxed mb-6 max-w-sm">
            Choose how you would like to send the activation details to <span className="font-semibold">{userName}</span>.
          </div>

          {/* Activation Method Selection */}
          <div className="w-full mb-6">
            <RadioGroup
              value={selectedMethod}
              onValueChange={(value: 'sms' | 'email') => setSelectedMethod(value)}
              className="space-y-1"
            >
              {/* Email Option */}
              {userEmail && (
                <div
                  className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => setSelectedMethod('email')}
                >
                  <RadioGroupItem value="email" id="email" className="border-gray-400" />
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <label htmlFor="email" className="text-sm font-medium text-gray-900 cursor-pointer">
                        Email
                      </label>
                      <p className="text-xs text-gray-500">{userEmail}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* SMS Option */}
              {userPhone && (
                <div
                  className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => setSelectedMethod('sms')}
                >
                  <RadioGroupItem value="sms" id="sms" className="border-gray-400" />
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-left">
                      <label htmlFor="sms" className="text-sm font-medium text-gray-900 cursor-pointer">
                        SMS
                      </label>
                      <p className="text-xs text-gray-500">{userPhone}</p>
                    </div>
                  </div>
                </div>
              )}
            </RadioGroup>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 w-full justify-center">
            <Button
              variant="outline"
              onClick={handleClose}
              className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSend}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white border-blue-600 hover:border-blue-700"
              disabled={!selectedMethod}
            >
              Send Activation
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
