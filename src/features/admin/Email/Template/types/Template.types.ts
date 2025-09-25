// Template category mapping
export const TEMPLATE_CATEGORIES = {
    1: 'Neighbour',
    2: 'Security',
    3: 'Visitor',
    4: 'Support',
    5: 'Sales',
    6: 'Inactive'
} as const;

// Type for category indices
export type TemplateCategoryIndex = keyof typeof TEMPLATE_CATEGORIES;

// Type for category names
export type TemplateCategoryName = typeof TEMPLATE_CATEGORIES[TemplateCategoryIndex];

// Helper function to get category name from index
export const getCategoryName = (categoryIndex: number): string => {
    return TEMPLATE_CATEGORIES[categoryIndex as TemplateCategoryIndex] || 'Unknown';
};

// Helper function to get category index from name
export const getCategoryIndex = (categoryName: string): number | null => {
    const entry = Object.entries(TEMPLATE_CATEGORIES).find(([, name]) => name === categoryName);
    return entry ? parseInt(entry[0]) : null;
};

// Helper function to get all categories as options
export const getCategoryOptions = () => {
    return Object.entries(TEMPLATE_CATEGORIES).map(([index, name]) => ({
        value: parseInt(index),
        label: name,
    }));
};

export interface Template {
    id: number;
    name: string;
    subject: string;
    template: string;
    parameters: string;
    category: number; // Stores category index (1-6)
}