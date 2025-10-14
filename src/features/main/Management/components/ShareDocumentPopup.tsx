import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { DocumentItem } from '../types/document.types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../../../components/ui/dialog';
import { Button } from '../../../../components/ui/button';
import { Badge } from '../../../../components/ui/badge';
import { FloatingMultipleSelect } from '../../../../components/ui/floating-multiple-select';
import type { FloatingMultipleSelectOption } from '../../../../components/ui/floating-multiple-select';
import { ToggleWithText } from '../../../../components/ui/toggle-with-text';
import { toast } from 'sonner';

interface ShareDocumentPopupProps {
  open: boolean;
  onClose: () => void;
  document: DocumentItem | null;
  documents?: DocumentItem[];
}

// Mock data for sharing options - same as NewFileDrawer
const SHARE_OPTIONS: FloatingMultipleSelectOption[] = [
  {
    value: 'units',
    label: 'Units',
    type: 'division',
    children: [
      { value: 'unit-a-01-01', label: 'Unit A-01-01', type: 'unit' },
      { value: 'unit-a-01-02', label: 'Unit A-01-02', type: 'unit' },
      { value: 'unit-a-02-01', label: 'Unit A-02-01', type: 'unit' },
      { value: 'unit-b-01-01', label: 'Unit B-01-01', type: 'unit' },
    ]
  },
  {
    value: 'roles',
    label: 'User Roles',
    type: 'division',
    children: [
      { value: 'role-owner', label: 'Owner' },
      { value: 'role-tenant', label: 'Tenant' },
      { value: 'role-admin', label: 'Admin' },
      { value: 'role-management', label: 'Management' },
    ]
  },
  {
    value: 'users',
    label: 'Users',
    type: 'division',
    children: [
      { value: 'user-john', label: 'John Doe', type: 'person', avatar: 'JD' },
      { value: 'user-jane', label: 'Jane Smith', type: 'person', avatar: 'JS' },
      { value: 'user-bob', label: 'Bob Johnson', type: 'person', avatar: 'BJ' },
      { value: 'user-alice', label: 'Alice Williams', type: 'person', avatar: 'AW' },
    ]
  },
];

export function ShareDocumentPopup({
  open,
  onClose,
  document,
  documents = []
}: ShareDocumentPopupProps) {
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [isShared, setIsShared] = useState(true);

  const isBulkShare = documents.length > 0;

  // Initialize with existing shared recipients when document changes
  useEffect(() => {
    if (!open) return; // Only run when dialog is open

    if (isBulkShare) {
      // For bulk share, start with empty selection
      setSelectedRecipients([]);
      setIsShared(true);
    } else if (document) {
      // Combine all existing shared recipients
      const existing = [
        ...(document.sharedTo.units || []),
        ...(document.sharedTo.tenants || []),
        ...(document.sharedTo.users || [])
      ];
      setSelectedRecipients(existing);
      setIsShared(existing.length > 0);
    } else {
      setSelectedRecipients([]);
      setIsShared(true);
    }
  }, [open, document?.id, documents.length, isBulkShare]);

  // Get label for a recipient value
  const getRecipientLabel = (value: string): string => {
    for (const option of SHARE_OPTIONS) {
      if (option.children) {
        const child = option.children.find(c => c.value === value);
        if (child) return child.label;
      }
    }
    return value;
  };

  const handleRemoveRecipient = (value: string) => {
    setSelectedRecipients(prev => prev.filter(v => v !== value));
  };

  const handleToggleShare = (checked: boolean) => {
    setIsShared(checked);
    if (!checked) {
      setSelectedRecipients([]);
    }
  };

  const handleShare = () => {
    if (isBulkShare) {
      // Handle bulk share
      if (!isShared || selectedRecipients.length === 0) {
        toast.success("Success", {
          description: `${documents.length} item(s) ${documents.length === 1 ? 'has' : 'have'} been successfully unshared!`
        });
      } else {
        toast.success("Success", {
          description: `${documents.length} item(s) ${documents.length === 1 ? 'has' : 'have'} been successfully shared!`
        });
      }
      // TODO: Implement actual bulk share/unshare API call
      console.log('Bulk sharing', documents.length, 'items with', selectedRecipients);
    } else {
      // Handle single share
      if (!document) return;

      if (!isShared || selectedRecipients.length === 0) {
        // Unshare
        toast.success("Success", {
          description: `${document.name} has been successfully unshared!`
        });
      } else {
        // Share
        toast.success("Success", {
          description: `${document.name} has been successfully shared!`
        });
      }

      // TODO: Implement actual share/unshare API call
      console.log('Sharing', document.name, 'with', selectedRecipients);
    }

    onClose();
  };

  if (!document && !isBulkShare) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader className="flex-row items-center justify-between space-y-0 pr-8">
          <DialogTitle className="text-lg font-semibold">
            {isBulkShare ? `Share ${documents.length} Item${documents.length !== 1 ? 's' : ''}` : document?.name}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {isBulkShare
              ? `Configure sharing settings for ${documents.length} selected items`
              : `Configure sharing settings for ${document?.name}`
            }
          </DialogDescription>
          <ToggleWithText
            checked={isShared}
            onCheckedChange={handleToggleShare}
            checkedText="Shared"
            uncheckedText="Private"
          />
        </DialogHeader>

        <div className="space-y-4">
          {/* Recipient selection - only show when shared */}
          {isShared ? (
            <>
              <FloatingMultipleSelect
                label="Recipients"
                options={SHARE_OPTIONS}
                value={selectedRecipients}
                onChange={setSelectedRecipients}
                placeholder="Select recipients"
                searchPlaceholder="Search..."
                showSelectAll={true}
                allowExpansion={true}
              />

              {/* Display selected recipients as badges */}
              {selectedRecipients.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedRecipients.map(value => (
                    <Badge
                      key={value}
                      variant="secondary"
                      className="pl-2.5 pr-1.5 py-1 flex items-center gap-1.5"
                    >
                      <span className="text-xs">{getRecipientLabel(value)}</span>
                      <button
                        onClick={() => handleRemoveRecipient(value)}
                        className="rounded-sm hover:bg-muted-foreground/20 p-0.5 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              <p className="text-sm">
                {isBulkShare
                  ? `These ${documents.length} item(s) will be set to private and not shared with anyone.`
                  : `This ${document?.type === 'folder' ? 'folder' : 'file'} is set to private and not shared with anyone.`
                }
              </p>
            </div>
          )}
        </div>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={handleShare}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
