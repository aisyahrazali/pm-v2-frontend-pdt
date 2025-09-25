import { Check } from 'lucide-react';
import warning_icon from '../../../public/images/login/warningIcon.png';
import { Button } from './button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './dialog';

interface UnableToActivateModalProps {
  open: boolean;
  onClose: () => void;
}

export function UnableToActivateModal({ open, onClose }: UnableToActivateModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md mx-auto p-8 rounded-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Unable to Activate</DialogTitle>
          <DialogDescription>
            No activation found. Please contact your Management Office or Unit Owner to request access.
          </DialogDescription>
        </DialogHeader>

        <div className="text-center">
          {/* Warning Icon */}
          <div className="flex justify-center mb-6">
            <img
              src={warning_icon}
              alt="Warning icon"
              className="w-16 h-16"
            />
          </div>

          {/* Title and Message Combined */}
          <div className="mb-6">
            <h2 className="text-xl text-gray-800 font-bold mb-2">
              Unable to Activate
            </h2>
            <p className="text-gray-600 leading-relaxed">
              No activation found. Please contact your Management Office or Unit Owner to request access.
            </p>
          </div>

          {/* Okay Button */}
          <div>
            <Button
              onClick={onClose}
              className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2"
            >
              Okay
              <Check className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}