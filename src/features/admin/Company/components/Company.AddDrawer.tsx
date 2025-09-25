import { Building2, ChevronLeft, ChevronRight, X } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../../components/ui/button";
import { FloatingInput } from "../../../../components/ui/floating-input";
import { FloatingSelect } from "../../../../components/ui/floating-select";
import { FloatingTextarea } from "../../../../components/ui/floating-textarea";
import { Switch } from "../../../../components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../../components/ui/tooltip";
import { CompanyService } from "../services/Company.Service";
import type { Company } from "../types/Company.Type";

type ButtonState = 'create' | 'creating' | 'created';

interface FormData {
    companyName: string;
    projectType: "BOTH" | "RESIDENTIAL" | "COMMERCIAL";
    countryId: number;
    timezoneId: number;
    description: string;
    isActive: boolean;
}

export type DrawerSize = "30%" | "40%" | "50%" | "55%" | "60%" | "70%" | "80%" | "90%";

const getDrawerWidthClass = (size: DrawerSize): string => {
    const sizeMap: Record<DrawerSize, string> = {
        "30%": "w-[30%]",
        "40%": "w-[40%]",
        "50%": "w-[50%]",
        "55%": "w-[55%]",
        "60%": "w-[60%]",
        "70%": "w-[70%]",
        "80%": "w-[80%]",
        "90%": "w-[90%]"
    };
    return sizeMap[size] || "w-[55%]";
};

const getDrawerWidthStyle = (size: DrawerSize): React.CSSProperties => {
    return {
        width: size,
        maxWidth: size
    };
};

interface CompanyAddDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    size?: DrawerSize;
    onCompanyAdded?: (company: Company) => void;
}

const getDefaultFormData = (): FormData => ({
    companyName: "",
    projectType: "BOTH",
    countryId: 1,
    timezoneId: 1,
    description: "",
    isActive: true,
});

export function CompanyAddDrawer({
    isOpen,
    onClose,
    size = "55%",
    onCompanyAdded,
}: CompanyAddDrawerProps) {
    const [activeSection, setActiveSection] = useState("company-information");
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [buttonState, setButtonState] = useState<ButtonState>('create');
    const [countdown, setCountdown] = useState(0);

    const [formData, setFormData] = useState(getDefaultFormData);

    const sidebarSections = [
        {
            id: "company-information",
            label: "Company Information",
            icon: Building2,
        },
    ];

    const handleInputChange = (field: keyof FormData, value: string | boolean | number) => {
        setFormData((prevData) => ({
            ...prevData,
            [field]: value,
        }));
    }; const handleSaveChanges = async () => {
        if (!isFormValid) return;

        setButtonState('creating');

        try {
            // Prepare data for API - map form data to Company interface
            const companyData: Omit<Company, "id"> = {
                company_name: formData.companyName,
                project_type: formData.projectType,
                country_id: formData.countryId,
                timezone_id: formData.timezoneId,
                createdAt: new Date().toISOString(),
            };

            console.log("Saving Company data:", companyData);

            // Call the API
            const newCompany = await CompanyService.createCompany(companyData);

            setButtonState('created');
            setCountdown(3);

            toast.success("Company added successfully!");

            // Call the callback to notify parent component
            if (onCompanyAdded) {
                onCompanyAdded(newCompany);
            }

            const countdownInterval = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(countdownInterval);
                        setFormData(getDefaultFormData());
                        setActiveSection("company-information");
                        onClose();
                        setTimeout(() => {
                            setButtonState('create');
                            setCountdown(0);
                        }, 100);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } catch (error) {
            setButtonState('create');
            console.error("Error creating company:", error);

            // Handle different types of errors
            if (error instanceof Error) {
                toast.error(`Failed to create company: ${error.message}`);
            } else {
                toast.error("Failed to create company. Please try again.");
            }
        }
    };

    const handleCancel = () => {
        setFormData(getDefaultFormData());
        setButtonState('create');
        setCountdown(0);
        setActiveSection("company-information");
        onClose();
    };

    const toggleSidebar = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    const isMandatoryFieldsFilled = () => {
        return !!(
            formData.companyName.trim()
        );
    };

    const isFormValid = isMandatoryFieldsFilled();

    const renderContent = () => {
        switch (activeSection) {
            case "company-information":
                return (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-lg mb-1">Company Information</h2>
                            <p className="text-sm text-gray-600 mb-3">
                                Configure basic Company details for property management.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <FloatingInput
                                label="Company Name"
                                value={formData.companyName}
                                onChange={(e) => handleInputChange("companyName", e.target.value)}
                                className="w-full"
                                required
                                placeholder="Enter Company name"
                            />

                            <FloatingSelect
                                label="Project Type"
                                options={[
                                    { value: "BOTH", label: "Both" },
                                    { value: "RESIDENTIAL", label: "Residential" },
                                    { value: "COMMERCIAL", label: "Commercial" },
                                ]}
                                value={formData.projectType}
                                onChange={(value) => handleInputChange("projectType", value)}
                                className="w-full"
                                required
                            />

                            <FloatingSelect
                                label="Country"
                                options={[
                                    { value: "1", label: "Malaysia" },
                                    { value: "2", label: "Singapore" },
                                    { value: "3", label: "Thailand" },
                                    { value: "4", label: "Indonesia" },
                                ]}
                                value={formData.countryId.toString()}
                                onChange={(value) => handleInputChange("countryId", parseInt(value))}
                                className="w-full"
                                required
                            />

                            <FloatingSelect
                                label="Timezone"
                                options={[
                                    { value: "1", label: "Asia/Kuala_Lumpur" },
                                    { value: "2", label: "Asia/Singapore" },
                                    { value: "3", label: "Asia/Bangkok" },
                                    { value: "4", label: "Asia/Jakarta" },
                                ]}
                                value={formData.timezoneId.toString()}
                                onChange={(value) => handleInputChange("timezoneId", parseInt(value))}
                                className="w-full"
                                required
                            />

                            <FloatingTextarea
                                label="Description"
                                value={formData.description}
                                onChange={(e) => handleInputChange("description", e.target.value)}
                                className="w-full"
                                rows={3}
                                placeholder="Optional description"
                            />

                            <div className="flex items-center justify-between py-2">
                                <div>
                                    <label className="text-sm font-medium text-gray-700">Active Company</label>
                                    <p className="text-xs text-gray-500">Enable this Company for operations</p>
                                </div>
                                <Switch
                                    checked={formData.isActive}
                                    onCheckedChange={(checked) => handleInputChange("isActive", checked)}
                                />
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-black/55 z-[9998] transition-all duration-300 ease-out"
                    onClick={onClose}
                />
            )}

            {/* Add Company Drawer */}
            <div
                className={`fixed top-5 bottom-5 right-5 flex flex-col max-w-[90%] ${getDrawerWidthClass(size)} rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${isOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0"
                    }`}
                style={{
                    ...getDrawerWidthStyle(size),
                    boxShadow:
                        "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
                    animation: isOpen
                        ? "slideInRight 0.3s ease-out"
                        : "slideOutRight 0.3s ease-out",
                }}
            >
                {/* Drawer Header - Full Width */}
                <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start">
                            <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                                <Building2 className="w-4 h-4 text-white" />
                            </div>
                            <div className="text-left flex-1">
                                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                                    Add Company
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Create a new company with comprehensive configuration options
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200 ml-4"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Main Content Area - Sidebar and Content Side by Side */}
                <div className="flex flex-1 min-h-0">
                    {/* Sidebar */}
                    <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} transition-all duration-300 border-r border-gray-200/50 bg-gray-50/80 backdrop-blur-md flex flex-col`}>
                        {/* Sidebar Content */}
                        <div className="flex-1 overflow-y-auto sidebar-scroll">
                            <div className="p-4 transition-all duration-300">
                                {/* Navigation */}
                                <nav className="space-y-1 px-0">
                                    {sidebarSections.map((section) => {
                                        const IconComponent = section.icon;
                                        const isActive = activeSection === section.id;

                                        const buttonContent = (
                                            <Button
                                                key={section.id}
                                                variant="ghost"
                                                onClick={() => setActiveSection(section.id)}
                                                className={sidebarCollapsed
                                                    ? `w-full h-11 p-2 mx-0 rounded-lg transition-all duration-200 ${isActive ? "bg-blue-50 hover:bg-blue-100" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                                                    }`
                                                    : `w-full justify-start h-11 rounded-lg transition-all duration-200 ${isActive
                                                        ? "bg-primary/10 text-primary"
                                                        : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                                                    }`
                                                }
                                            >
                                                {sidebarCollapsed ? (
                                                    <div
                                                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive
                                                            ? "text-primary"
                                                            : "text-[#374151] hover:text-primary"
                                                            }`}
                                                    >
                                                        <IconComponent className="h-4 w-4" />
                                                    </div>
                                                ) : (
                                                    <>
                                                        <IconComponent className="w-4 h-4 mr-3" />
                                                        <span className="truncate font-medium">{section.label}</span>
                                                    </>
                                                )}
                                            </Button>
                                        );

                                        if (sidebarCollapsed) {
                                            return (
                                                <Tooltip key={section.id} delayDuration={300}>
                                                    <TooltipTrigger asChild>
                                                        {buttonContent}
                                                    </TooltipTrigger>
                                                    <TooltipContent
                                                        side="right"
                                                        align="center"
                                                        className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium shadow-lg border border-gray-700 z-[60]"
                                                        sideOffset={8}
                                                    >
                                                        {section.label}
                                                    </TooltipContent>
                                                </Tooltip>
                                            );
                                        }

                                        return buttonContent;
                                    })}
                                </nav>
                            </div>
                        </div>

                        {/* Sidebar Bottom - Toggle Button */}
                        <div className="p-4 border-t border-gray-200/50 shrink-0 transition-all duration-300">
                            {sidebarCollapsed ? (
                                <button
                                    onClick={toggleSidebar}
                                    className="w-full h-8 flex items-center justify-center rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                                    title="Expand sidebar"
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            ) : (
                                <Button
                                    variant="ghost"
                                    onClick={toggleSidebar}
                                    className="w-full justify-start h-8 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
                                >
                                    <ChevronLeft className="w-4 h-4 mr-3" />
                                    <span>Collapse</span>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col">
                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 sidebar-scroll bg-white">
                            {renderContent()}
                        </div>
                    </div>
                </div>

                {/* Footer with Action Buttons - Full Width Under Both Sidebar and Content */}
                <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl shrink-0">
                    <div className="flex justify-end space-x-3">
                        <Button
                            variant="outline"
                            onClick={handleCancel}
                            className="px-6 py-2 border-gray-300 text-slate-600 hover:bg-slate-50 bg-white transition-all duration-200 rounded-lg"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleSaveChanges}
                            disabled={!isFormValid || buttonState !== 'create'}
                            className={`px-6 py-2 text-white transition-all duration-200 rounded-lg ${!isFormValid || buttonState !== 'create'
                                ? 'bg-[#2B7FFF]/50 cursor-not-allowed'
                                : 'bg-[#2B7FFF] hover:bg-[#2B7FFF]/90'
                                }`}
                        >
                            {buttonState === 'create' && 'Create'}
                            {buttonState === 'creating' && 'Creating...'}
                            {buttonState === 'created' && `Created (${countdown})`}
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
