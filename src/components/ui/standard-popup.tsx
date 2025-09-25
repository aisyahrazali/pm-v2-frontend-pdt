import { X } from 'lucide-react';
import React from 'react';

interface StandardPopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  width?: 'sm' | 'md' | 'lg' | 'xl';
  headerClassName?: string;
}

export function StandardPopup({
  isOpen,
  onClose,
  title,
  description,
  icon,
  children,
  actions,
  className = '',
  width = 'lg',
  headerClassName = ''
}: StandardPopupProps) {
  const widthClasses = {
    sm: 'w-1/4',
    md: 'w-1/3',
    lg: 'w-2/5',
    xl: 'w-1/2'
  };

  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-gray-500/30 z-[9998]"
        onClick={onClose}
      />

      {/* Popup */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col ${widthClasses[width]} ${maxWidthClasses[width]} rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${isOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
          } ${className}`}
        style={{
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Header with Breadcrumb */}
        <div className={`px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 rounded-t-xl ${headerClassName}`}>
          <div className="flex items-start justify-between">
            <div className="flex-1 text-left">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                  {icon}
                </div>
                <h3 className="text-lg font-semibold text-[#2B7FFF] mr-4">
                  {title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {description}
              </p>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 ml-4 text-gray-500 transition-all duration-200 rounded-md hover:text-gray-700 hover:bg-white/80 hover:shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 space-y-8 overflow-y-auto bg-white sidebar-scroll">
          {children}
        </div>

        {/* Footer with Action Buttons */}
        {actions && (
          <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 rounded-b-xl">
            {actions}
          </div>
        )}
      </div>
    </>
  );
}