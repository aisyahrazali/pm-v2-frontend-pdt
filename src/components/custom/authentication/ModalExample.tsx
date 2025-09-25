import { useState } from 'react';
import { Button } from '../../ui/button';
import { EmailModal } from './EmailModal';
import { PhoneModal } from './PhoneModal';
import { toast } from 'sonner';

export function ModalExample() {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailSubmit = async (email: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success(`Email submitted: ${email}`);
      setShowEmailModal(false);
    } catch (error) {
      console.error("Error submitting email:", error);
      toast.error('Failed to submit email');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneSubmit = async (phoneNumber: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success(`Phone number submitted: +60${phoneNumber}`);
      setShowPhoneModal(false);
    } catch (error) {
      console.error("Error submitting phone number:", error);
      toast.error('Failed to submit phone number');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl text-gray-800 mb-2 underline decoration-gray-300 font-bold">Modal Examples</h2>
        <p className="text-gray-600">
          These modals use the same input styling as the Get Started page.
        </p>
      </div>

      <div className="space-y-4">
        <Button
          onClick={() => setShowEmailModal(true)}
          className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
        >
          Open Email Modal
        </Button>

        <Button
          onClick={() => setShowPhoneModal(true)}
          className="w-full h-12 bg-green-500 hover:bg-green-600 text-white rounded-lg"
        >
          Open Phone Modal
        </Button>
      </div>

      {/* Email Modal */}
      <EmailModal
        open={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        onSubmit={handleEmailSubmit}
        title="Enter Your Email"
        description="Please provide your email address to receive important updates."
        buttonText="Submit Email"
        isLoading={isLoading}
      />

      {/* Phone Modal */}
      <PhoneModal
        open={showPhoneModal}
        onClose={() => setShowPhoneModal(false)}
        onSubmit={handlePhoneSubmit}
        title="Enter Your Phone Number"
        description="Please provide your phone number to receive SMS notifications."
        buttonText="Submit Phone"
        isLoading={isLoading}
      />
    </div>
  );
}