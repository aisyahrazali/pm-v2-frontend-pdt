// Log Email category mapping
export const LOGEMAIL_STATUS = {
    1: 'Delivered',
    2: 'Failed'
} as const;

// Type for category indices
export type LogEmailCategoryIndex = keyof typeof LOGEMAIL_STATUS;

// Type for category names
export type LogEmailCategoryName = typeof LOGEMAIL_STATUS[LogEmailCategoryIndex];

// Helper function to get category name from index
export const getCategoryName = (categoryIndex: number): string => {
    return LOGEMAIL_STATUS[categoryIndex as LogEmailCategoryIndex] || 'Unknown';
};

// Helper function to get category index from name
export const getCategoryIndex = (categoryName: string): number | null => {
    const entry = Object.entries(LOGEMAIL_STATUS).find(([, name]) => name === categoryName);
    return entry ? parseInt(entry[0]) : null;
};

// Helper function to get all categories as options
export const getCategoryOptions = () => {
    return Object.entries(LOGEMAIL_STATUS).map(([index, name]) => ({
        value: parseInt(index),
        label: name,
    }));
};

export const LOGEMAIL_MODULE = {
    1: 'Facilities'
}
export type LogEmailModuleIndex = keyof typeof LOGEMAIL_MODULE;
export type LogEmailModuleName = typeof LOGEMAIL_MODULE[LogEmailModuleIndex];
export const getModuleName = (moduleIndex: number): string => {
    return LOGEMAIL_MODULE[moduleIndex as LogEmailModuleIndex] || 'Unknown';
};
export const getModuleIndex = (moduleName: string): number | null => {
    const entry = Object.entries(LOGEMAIL_MODULE).find(([, name]) => name === moduleName);
    return entry ? parseInt(entry[0]) : null;
};
export const getModuleOptions = () => {
    return Object.entries(LOGEMAIL_MODULE).map(([index, name]) => ({
        value: parseInt(index),
        label: name,
    }));
}

export interface LogEmail {
    id: number;
    datetime: string;
    name: string;
    email: string;
    unit_no: string;
    subject: string;
    status: number; // Stores category index (1-6);
    module: number; // Stores module name (e.g., 'facilities')
}