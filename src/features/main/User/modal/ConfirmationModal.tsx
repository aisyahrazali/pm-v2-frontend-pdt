import React from 'react';
import { Button } from '../../../../components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../../../../components/ui/dialog';
import { AlertTriangle } from 'lucide-react';
import { toast } from "sonner";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: 'default' | 'destructive';
  icon?: React.ReactNode;
  // Toast notification props
  showSuccessToast?: boolean;
  successToastTitle?: string;
  successToastDescription?: string;
}

export function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirmation",
  description = "Are you sure you want to proceed with this action?",
  confirmText = "Delete",
  cancelText = "Cancel",
  confirmVariant = "destructive",
  icon,
  showSuccessToast = true,
  successToastTitle = "Deleted successfully!",
  successToastDescription = "The selected items have been removed from the system."
}: ConfirmationModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();

    // Show success toast notification if enabled
    if (showSuccessToast) {
      toast.success(successToastTitle, {
        description: successToastDescription,
        dismissible: true,
      });
    }
  };

  const defaultIcon = (
    <div className="w-16 h-16 rounded-full border-2 border-orange-500 bg-orange-50 flex items-center justify-center mb-4">
      <AlertTriangle className="w-8 h-8 text-orange-500" />
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white border border-gray-200 shadow-lg">
        <div className="flex flex-col items-center text-center p-6">
          {/* Orange Warning Icon */}
          <div className="flex justify-center">
            {icon || defaultIcon}
          </div>

          {/* Title */}
          <DialogTitle className="text-xl font-bold text-gray-900 mb-3">
            {title}
          </DialogTitle>

          {/* Description */}
          <DialogDescription className="text-md text-gray-600 leading-relaxed mb-6 max-w-sm">
            {description}
          </DialogDescription>

          {/* Action Buttons */}
          <div className="flex gap-3 w-full justify-center">
            <Button
              variant="outline"
              onClick={onClose}
              className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              {cancelText}
            </Button>
            <Button
              onClick={handleConfirm}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700"
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}