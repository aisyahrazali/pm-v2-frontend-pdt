import apiClient from "../../../../utils/apiClient";
import type { Profile, ProfileListResponse } from "../types/Profile.Type";


// ==========================================
// PROFILE SERVICE
// ==========================================
export const ProfileService = {
    async getProfiles(): Promise<Profile[]> {
        const response = await apiClient.get<ProfileListResponse>("/user/profiles");
        console.log("Fetched profiles:", response.data.data.profiles[0].id);

        return response.data.data.profiles;
    },

    async setProfile(profileData: { profile_id: string }): Promise<Profile> {
        const response = await apiClient.post<Profile>("/user/set-profile", profileData);
        return response.data;
    },
};
