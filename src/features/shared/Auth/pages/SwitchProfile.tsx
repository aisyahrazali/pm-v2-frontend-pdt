import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { Header } from "../../../../components/custom/authentication/Header";
import { LoginAsForm } from "../components/LoginAsForm";
import { ProfileService } from "../services/Profile.Service";
import type { Profile } from "../types/Profile.Type";

export const SwitchProfile = () => {
    // Different scenarios for testing:
    // Scenario 1: Profile 1 is both primary and current
    // const [primaryProfileId, setPrimaryProfileId] = useState<string>('1');
    // const [currentLoggedInProfileId] = useState<string>('1');

    // Scenario 2: Profile 1 is primary, Profile 2 is current (default)
    const [primaryProfileId, setPrimaryProfileId] = useState<string>('1');
    const [currentLoggedInProfileId] = useState<string>('2');

    // Scenario 3: No primary profile, Profile 2 is current
    // const [primaryProfileId, setPrimaryProfileId] = useState<string>('');
    // const [currentLoggedInProfileId] = useState<string>('2');

    // Add the profiles state at component level
    const [profiles, setProfiles] = useState<Profile[]>([]);

    // Fetch profiles when component mounts
    useEffect(() => {
        console.log("Component mounted - fetching profiles...");

        ProfileService.getProfiles()
            .then(async (data) => {
                setProfiles(data);
                console.log("Fetched profiles:", data);

                // If profiles exist, automatically set the first profile
                if (data && data.length > 0) {
                    try {
                        console.log("Setting first profile with ID:", data[0].id);
                        const setProfileResponse = await ProfileService.setProfile({
                            profile_id: data[0].id
                        });
                        console.log("Profile set successfully:", setProfileResponse);
                    } catch (setProfileError) {
                        console.error("Error setting profile:", setProfileError);
                    }
                }
            })
            .catch((err) => {
                console.error("Error fetching profiles:", err);
                console.error("ProfileService error details:", err.message, err.stack);
            })
            .finally(() => {
                console.log("Profile fetching completed");
            });
    }, []);

    const showLogin = () => {
        // Implementation for showing login
    };

    const handleLoginAsComplete = () => {
        // Implementation for login completion
        try {
            // Remove the hooks from here as they should be at component level
            console.log("Login completed with profiles:", profiles);
        } catch (error) {
            console.error("Navigation error:", error);
        }
    };

    const handleSetPrimaryProfile = (profileId: string) => {
        setPrimaryProfileId(profileId);
        // Find the selected profile and log it
        const selectedProfile = profiles.find(profile => profile.id === profileId);
        console.log("Selected profile:", selectedProfile);
        console.log("All profiles:", profiles);
    };

    return (
        <div className="h-screen bg-[rgba(255,255,255,1)] flex flex-col overflow-hidden">
            <Header />

            <main className="flex flex-col flex-1 overflow-hidden">
                <div className="w-full bg-white flex items-center justify-center rounded-t-[100px] sm:rounded-t-[150px] md:rounded-t-[200px] mt-4 sm:mt-6 md:mt-8 flex-1 overflow-hidden">
                    <LoginAsForm
                        onCancel={showLogin}
                        onComplete={handleLoginAsComplete}
                        primaryProfileId={primaryProfileId}
                        currentLoggedInProfileId={currentLoggedInProfileId}
                        onSetPrimaryProfile={handleSetPrimaryProfile}
                    />
                </div>
            </main>

            <Toaster position="top-right" />
        </div>
    );
}