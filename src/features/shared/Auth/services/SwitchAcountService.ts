/**
 * SwitchAccount Service
 * 
 * This service handles fetching user profiles for account switching functionality.
 * It communicates with the API endpoint to retrieve user profile data.
 */

import { api, handleApiError, type ApiResponse } from '../../../../utils/apiClient';

// ====================================
// TYPES & INTERFACES
// ====================================

/**
 * Interface for individual user profile data from table1
 */
export interface UserProfile {
  id: string;
  col1: string;
  col2_id: string;
  col3: string;
  col4_id: string | null;
  col5_id: string | null;
  is_1: string;
}

/**
 * Interface for the API response data structure
 */
export interface UserProfilesData {
  table1: UserProfile[];
}

/**
 * Interface for the complete API response
 */
export interface UserProfilesResponse extends ApiResponse<UserProfilesData> {
  status: boolean;
  message: string;
  data: UserProfilesData;
}

/**
 * Interface for request options (if needed for future expansion)
 */
export interface GetUserProfilesOptions {
  timeout?: number;
  includeInactive?: boolean;
}

// ====================================
// SERVICE CLASS
// ====================================

/**
 * SwitchAccountService class for handling user profile operations
 */
export class SwitchAccountService {
  
  /**
   * Base endpoint for user profiles
   */
  private static readonly ENDPOINT = '/user/profiles';

  /**
   * Default timeout for API requests (in milliseconds)
   */
  private static readonly DEFAULT_TIMEOUT = 10000; // 10 seconds

  /**
   * Fetches user profiles from the API
   * 
   * @param options - Optional configuration for the request
   * @returns Promise<UserProfilesResponse> - The user profiles data
   * @throws Error if the API request fails
   */
  static async getUserProfiles(options: GetUserProfilesOptions = {}): Promise<UserProfilesResponse> {
    try {
      const config = {
        timeout: options.timeout || this.DEFAULT_TIMEOUT,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Platform': 'WEB',
        },
      };

      console.log(`Fetching user profiles from: ${this.ENDPOINT}`);
      
      // Make the API call using the shared api client
      const response: UserProfilesResponse = await api.get(this.ENDPOINT, config);

      // Validate response structure
      if (!response.status) {
        throw new Error(response.message || 'Failed to fetch user profiles');
      }

      if (!response.data || !response.data.table1) {
        throw new Error('Invalid response structure: missing table1 data');
      }

      console.log(`Successfully fetched ${response.data.table1.length} user profiles`);
      
      return response;
    } catch (error) {
      console.error('Error fetching user profiles:', error);
      
      // Use the shared error handler to maintain consistency
      return handleApiError(error) as UserProfilesResponse;
    }
  }

  /**
   * Fetches user profiles and returns only the table1 data
   * 
   * @param options - Optional configuration for the request
   * @returns Promise<UserProfile[]> - Array of user profiles
   */
  static async getUserProfilesData(options: GetUserProfilesOptions = {}): Promise<UserProfile[]> {
    try {
      const response = await this.getUserProfiles(options);
      
      if (!response.status || !response.data?.table1) {
        throw new Error('Failed to retrieve user profiles data');
      }

      return response.data.table1;
    } catch (error) {
      console.error('Error getting user profiles data:', error);
      throw error;
    }
  }

  /**
   * Fetches a specific user profile by ID
   * 
   * @param profileId - The ID of the profile to fetch
   * @param options - Optional configuration for the request
   * @returns Promise<UserProfile | null> - The user profile or null if not found
   */
  static async getUserProfileById(
    profileId: string, 
    options: GetUserProfilesOptions = {}
  ): Promise<UserProfile | null> {
    try {
      const profiles = await this.getUserProfilesData(options);
      
      const profile = profiles.find(p => p.id === profileId);
      return profile || null;
    } catch (error) {
      console.error(`Error fetching user profile with ID ${profileId}:`, error);
      throw error;
    }
  }

  /**
   * Fetches active user profiles (where is_1 !== 'N')
   * 
   * @param options - Optional configuration for the request
   * @returns Promise<UserProfile[]> - Array of active user profiles
   */
  static async getActiveUserProfiles(options: GetUserProfilesOptions = {}): Promise<UserProfile[]> {
    try {
      const profiles = await this.getUserProfilesData(options);
      
      // Filter for active profiles (assuming is_1 !== 'N' means active)
      const activeProfiles = profiles.filter(profile => profile.is_1 !== 'N');
      
      console.log(`Found ${activeProfiles.length} active profiles out of ${profiles.length} total`);
      
      return activeProfiles;
    } catch (error) {
      console.error('Error fetching active user profiles:', error);
      throw error;
    }
  }

  /**
   * Health check method to verify the service is working
   * 
   * @returns Promise<boolean> - True if service is healthy
   */
  static async healthCheck(): Promise<boolean> {
    try {
      const response = await this.getUserProfiles({ timeout: 5000 });
      return response.status === true;
    } catch (error) {
      console.warn('SwitchAccountService health check failed:', error);
      return false;
    }
  }

  /**
   * Utility method to validate user profile data structure
   * 
   * @param profile - The profile to validate
   * @returns boolean - True if valid
   */
  static validateUserProfile(profile: any): profile is UserProfile {
    return (
      typeof profile === 'object' &&
      typeof profile.id === 'string' &&
      typeof profile.col1 === 'string' &&
      typeof profile.col2_id === 'string' &&
      typeof profile.col3 === 'string' &&
      (profile.col4_id === null || typeof profile.col4_id === 'string') &&
      (profile.col5_id === null || typeof profile.col5_id === 'string') &&
      typeof profile.is_1 === 'string'
    );
  }
}

// ====================================
// LEGACY FUNCTION EXPORTS (for backward compatibility)
// ====================================

/**
 * Legacy function export for getUserProfiles
 * @deprecated Use SwitchAccountService.getUserProfiles() instead
 */
export const getUserProfiles = SwitchAccountService.getUserProfiles.bind(SwitchAccountService);

/**
 * Legacy function export for getUserProfilesData
 * @deprecated Use SwitchAccountService.getUserProfilesData() instead
 */
export const getUserProfilesData = SwitchAccountService.getUserProfilesData.bind(SwitchAccountService);

/**
 * Legacy function export for getUserProfileById
 * @deprecated Use SwitchAccountService.getUserProfileById() instead
 */
export const getUserProfileById = SwitchAccountService.getUserProfileById.bind(SwitchAccountService);

/**
 * Legacy function export for getActiveUserProfiles
 * @deprecated Use SwitchAccountService.getActiveUserProfiles() instead
 */
export const getActiveUserProfiles = SwitchAccountService.getActiveUserProfiles.bind(SwitchAccountService);

// ====================================
// DEFAULT EXPORT
// ====================================

export default SwitchAccountService;