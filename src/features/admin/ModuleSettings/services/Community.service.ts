import type { Community } from "../types/Community.types";
import { communityData } from "../data/Community.dataMock";

// Type for mock data structure
interface MockCommunity extends Omit<Community, 'id'> {
    id: string;
}

// Convert mock data to match Community type (string id to number id)
const convertCommunityData = (communityData: MockCommunity): Community => ({
    ...communityData,
    id: parseInt(communityData.id, 10)
});

// Simulate API response structure
const createMockResponse = <T>(data: T) => ({
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: {}
});

// Simulate async API calls with Promise
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const getCommunities = async () => {
    await delay();
    const convertedData = communityData.map(convertCommunityData);
    return createMockResponse(convertedData);
};

export const createCommunity = async (data: Omit<Community, 'id'> | FormData) => {
    await delay();
    
    // Extract data from FormData if needed
    let communityFormData: Partial<Community>;
    if (data instanceof FormData) {
        communityFormData = {
            name: data.get('name') as string,
            country_id: data.get('country_id') as string,
            timezone_id: data.get('timezone_id') as string,
        };
    } else {
        communityFormData = data;
    }

    // Create new community with mock ID
    const newCommunity: Community = {
        id: communityData.length + 1,
        name: communityFormData.name || '',
        country_id: communityFormData.country_id || '',
        timezone_id: communityFormData.timezone_id || '',
    };

    // In a real scenario, this would save to database
    // For mock purposes, we'll just return the created community
    return createMockResponse(newCommunity);
};

export const getCommunity = async (id: number | string) => {
    await delay();
    
    const community = communityData.find(community => community.id === String(id));
    if (!community) {
        throw new Error(`Community with id ${id} not found`);
    }
    
    const convertedCommunity = convertCommunityData(community);
    return createMockResponse(convertedCommunity);
};

export const updateCommunity = async (id: number | string, data: Omit<Community, 'id'> | FormData) => {
    await delay();
    
    const community = communityData.find(community => community.id === String(id));
    if (!community) {
        throw new Error(`Community with id ${id} not found`);
    }

    // Extract data from FormData if needed
    let updateData: Partial<Community>;
    if (data instanceof FormData) {
        updateData = {
            name: data.get('name') as string,
            country_id: data.get('country_id') as string,
            timezone_id: data.get('timezone_id') as string,
        };
    } else {
        updateData = data;
    }

    // Create updated community
    const convertedCommunity = convertCommunityData(community);
    const updatedCommunity: Community = {
        ...convertedCommunity,
        ...updateData,
        id: convertedCommunity.id, // Ensure id remains as number
    };

    // In a real scenario, this would update the database
    // For mock purposes, we'll just return the updated community
    return createMockResponse(updatedCommunity);
};

export const deleteCommunity = async (id: number | string) => {
    await delay();
    
    const community = communityData.find(community => community.id === String(id));
    if (!community) {
        throw new Error(`Community with id ${id} not found`);
    }

    // In a real scenario, this would delete from database
    // For mock purposes, we'll just return success
    return createMockResponse({ message: 'Community deleted successfully' });
};
