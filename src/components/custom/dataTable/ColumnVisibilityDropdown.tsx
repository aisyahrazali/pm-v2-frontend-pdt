import { ChevronDown, EyeOff } from 'lucide-react';
import React from 'react';
import { Button } from '../../ui/button';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../../ui/dropdown-menu';

export interface ColumnVisibility {
    [key: string]: boolean;
}

export interface ColumnVisibilityOption {
    key: string;
    label: string;
}

interface ColumnVisibilityDropdownProps {
    /** Current visibility state of columns */
    columnVisibility: ColumnVisibility;
    /** Callback to update column visibility */
    onColumnVisibilityChange: (visibility: ColumnVisibility) => void;
    /** Array of column options to display */
    columnOptions: ColumnVisibilityOption[];
    /** Optional trigger button text */
    buttonText?: string;
    /** Optional custom class for the trigger button */
    buttonClassName?: string;
    /** Optional trigger button variant */
    buttonVariant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    /** Optional dropdown width */
    dropdownWidth?: string;
    /** Optional dropdown alignment */
    align?: 'start' | 'end' | 'center';
    /** Optional dropdown side placement */
    side?: 'top' | 'right' | 'bottom' | 'left';
    /** Optional leading icon for the trigger button */
    icon?: React.ReactNode;
    /** Show column count indicator */
    showColumnCount?: boolean;
}

/**
 * ColumnVisibilityDropdown - A reusable component for toggling column visibility in tables
 * 
 * @example
 * ```tsx
 * <ColumnVisibilityDropdown
 *   columnVisibility={{ name: true, email: true, role: false }}
 *   onColumnVisibilityChange={setColumnVisibility}
 *   columnOptions={[
 *     { key: 'name', label: 'Name' },
 *     { key: 'email', label: 'Email Address' },
 *     { key: 'role', label: 'User Role' }
 *   ]}
 * />
 * ```
 */
export const ColumnVisibilityDropdown: React.FC<ColumnVisibilityDropdownProps> = ({
    columnVisibility,
    onColumnVisibilityChange,
    columnOptions,
    buttonText = "View",
    buttonClassName = "text-gray-600 border-gray-300",
    buttonVariant = "outline",
    dropdownWidth = "w-[200px]",
    align = "end",
    side = "bottom",
    icon = <EyeOff className="w-4 h-4 mr-2" />,
    showColumnCount = true
}) => {
    const handleCheckChange = (key: string, checked: boolean) => {
        onColumnVisibilityChange({
            ...columnVisibility,
            [key]: checked
        });
    };

    // Calculate visible column count
    const visibleColumnsCount = Object.values(columnVisibility).filter(Boolean).length;
    const totalColumns = columnOptions.length;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant={buttonVariant as any} size="sm" className={buttonClassName}>
                    {icon}
                    {buttonText}
                    {showColumnCount && (
                        <span className="ml-1 text-xs font-normal text-gray-500">
                            ({visibleColumnsCount}/{totalColumns})
                        </span>
                    )}
                    <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align={align} side={side} className={dropdownWidth}>
                <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
                <DropdownMenuSeparator />

                {columnOptions.map((option) => (
                    <DropdownMenuCheckboxItem
                        key={option.key}
                        checked={!!columnVisibility[option.key]}
                        onCheckedChange={(checked: boolean | "indeterminate") => handleCheckChange(option.key, !!checked)}
                    >
                        {option.label}
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default ColumnVisibilityDropdown;
