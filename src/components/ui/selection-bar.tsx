import { Download, Printer, Trash2, X } from 'lucide-react';
import { Button } from './button';

interface SelectionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onExport?: () => void;
  onPrint?: () => void;
  onDelete?: () => void;
  className?: string;
}

export function SelectionBar({
  selectedCount,
  onClearSelection,
  onExport,
  onPrint,
  onDelete,
  className = ""
}: SelectionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className={`px-6 py-4 bg-white border-b border-gray-200/60 ${className}`}>
      {/* Blue container div that combines selected counts and action buttons */}
      <div className="flex items-center justify-between px-4 py-3 border border-blue-200 rounded-lg bg-blue-50">
        {/* Selected count text on the left */}
        <div className="flex items-center">
          <span className="text-sm font-medium text-blue-700">
            {selectedCount} item{selectedCount !== 1 ? 's' : ''} selected
          </span>
        </div>

        {/* Action buttons on the right */}
        <div className="flex items-center gap-2">
          {onExport && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onExport}
              className="w-8 h-8 p-0 text-blue-600 transition-all duration-200 bg-white border border-blue-200 rounded-md hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700"
              title="Export Selected"
            >
              <Download className="w-4 h-4" />
            </Button>
          )}

          {onPrint && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onPrint}
              className="w-8 h-8 p-0 text-blue-600 transition-all duration-200 bg-white border border-blue-200 rounded-md hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700"
              title="Print Selected"
            >
              <Printer className="w-4 h-4" />
            </Button>
          )}

          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onDelete}
              className="w-8 h-8 p-0 text-red-500 transition-all duration-200 border border-red-200 rounded-md bg-red-50 hover:bg-red-100 hover:border-red-300 hover:text-red-600"
              title="Delete Selected"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}

          {/* Clear selection button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            className="w-8 h-8 p-0 text-gray-500 transition-all duration-200 border border-gray-200 rounded-md bg-gray-50 hover:bg-gray-100 hover:border-gray-300 hover:text-gray-600"
            title="Clear Selection"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}