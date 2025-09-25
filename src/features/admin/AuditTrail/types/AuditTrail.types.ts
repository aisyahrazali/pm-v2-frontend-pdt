// Log Email category mapping
export const AUDITTRAIL_PLATFORM = {
    1: 'Web Portal',
    2: 'Mobile App'
} as const;

// Type for category indices
export type AuditTrailCategoryIndex = keyof typeof AUDITTRAIL_PLATFORM;

// Type for category names
export type AuditTrailCategoryName = typeof AUDITTRAIL_PLATFORM[AuditTrailCategoryIndex];

// Helper function to get category name from index
export const getCategoryName = (categoryIndex: number): string => {
    return AUDITTRAIL_PLATFORM[categoryIndex as AuditTrailCategoryIndex] || 'Unknown';
};

// Helper function to get platform name from index (alias for getCategoryName)
export const getPlatformName = (platformIndex: number): string => {
    return AUDITTRAIL_PLATFORM[platformIndex as AuditTrailCategoryIndex] || 'Unknown';
};

// Helper function to get category index from name
export const getCategoryIndex = (categoryName: string): number | null => {
    const entry = Object.entries(AUDITTRAIL_PLATFORM).find(([, name]) => name === categoryName);
    return entry ? parseInt(entry[0]) : null;
};

// Helper function to get all categories as options
export const getCategoryOptions = () => {
    return Object.entries(AUDITTRAIL_PLATFORM).map(([index, name]) => ({
        value: parseInt(index),
        label: name,
    }));
};

export const AUDITTRAIL_MODULE = {
    1: 'Committee Board',
    2: 'Contracts',
    3: 'Contractor Module',
    4: 'E-Billing',
    5: 'E-Documents',
    6: 'E-Polling',
    7: 'Manage Event',
    8: 'Manage Facility',
    9: 'Manage Unit',
    10: 'My Unit',
    11: 'Notice',
    12: 'Security Company Profile',
    13: 'Security Guards',
    14: 'Visitor Module',
    15: 'Visitor Settings'
}
export type AuditTrailModuleIndex = keyof typeof AUDITTRAIL_MODULE;
export type AuditTrailModuleName = typeof AUDITTRAIL_MODULE[AuditTrailModuleIndex];
export const getModuleName = (moduleIndex: number): string => {
    return AUDITTRAIL_MODULE[moduleIndex as AuditTrailModuleIndex] || 'Unknown';
};
export const getModuleIndex = (moduleName: string): number | null => {
    const entry = Object.entries(AUDITTRAIL_MODULE).find(([, name]) => name === moduleName);
    return entry ? parseInt(entry[0]) : null;
};
export const getModuleOptions = () => {
    return Object.entries(AUDITTRAIL_MODULE).map(([index, name]) => ({
        value: parseInt(index),
        label: name,
    }));
}

export interface AuditTrail {
    id: number;
    datetime: string;
    unit_no: string;
    name: string;
    platform: number;
    module: number; // Stores module name (e.g., 'facilities')
    action: string;
}