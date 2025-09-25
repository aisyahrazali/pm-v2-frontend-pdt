import { Building2, Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { MOCK_SITE_DATA, type SiteData } from '../../features/main/Building/assets/Site.constants';
import { Button } from '../ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu';

interface SiteSelectorProps {
    selectedSiteId?: string;
    onSiteChange?: (site: SiteData) => void;
    className?: string;
    isMobile?: boolean;
}

export function SiteSelector({ selectedSiteId, onSiteChange, className = '', isMobile = false }: SiteSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Get only active sites
    const activeSites = MOCK_SITE_DATA.filter(site => site.status === 'Active');

    // Find selected site
    const selectedSite = activeSites.find(site => site.siteId === selectedSiteId);

    const handleSiteSelect = (site: SiteData) => {
        onSiteChange?.(site);
        setIsOpen(false);
    };

    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className={`flex items-center gap-2 rounded-lg hover:bg-blue-50 text-left border border-gray-200 ${isMobile
                        ? 'w-8 h-8 p-0 justify-center'
                        : 'px-4 py-2'
                        } ${className}`}
                >
                    {!isMobile && (
                        <>
                            <span className="text-sm font-medium truncate">
                                {selectedSite ? selectedSite.siteName : 'Select Site'}
                            </span>
                            <ChevronDown className="flex-shrink-0 w-4 h-4 text-muted-foreground" />
                        </>
                    )}
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align={isMobile ? "end" : "start"}
                className={`max-h-96 overflow-y-auto ${isMobile ? 'w-72' : 'w-80'}`}
                sideOffset={8}
            >
                <DropdownMenuLabel className="flex items-center gap-2 text-sm font-medium">
                    <Building2 className="w-4 h-4" />
                    Select Site
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                {activeSites.map((site) => (
                    <DropdownMenuItem
                        key={site.siteId}
                        onClick={() => handleSiteSelect(site)}
                        className="flex items-center justify-between p-3 cursor-pointer hover:bg-blue-50"
                    >
                        <div className="flex flex-col flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{site.siteName}</span>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                                    {site.abbreviation}
                                </span>
                            </div>
                            <span className="text-xs text-muted-foreground mt-0.5 truncate">
                                {site.address}
                            </span>
                            <div className="flex items-center gap-4 mt-1">
                                <span className="text-xs text-muted-foreground">
                                    {site.siteType}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {site.totalProperties} properties
                                </span>
                            </div>
                        </div>
                        {selectedSiteId === site.siteId && (
                            <Check className="flex-shrink-0 w-4 h-4 text-blue-600" />
                        )}
                    </DropdownMenuItem>
                ))}

                {activeSites.length === 0 && (
                    <DropdownMenuItem disabled className="p-4 text-center">
                        <span className="text-muted-foreground">No active sites available</span>
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
