// hooks/useProfiles.ts
import { useQuery } from "@tanstack/react-query";
import { ProfileService } from "../services/Profile.Service";
import { type Profile } from "../types/Profile.Type";

export const useProfiles = () => {
  return useQuery<Profile[]>({
    queryKey: ["Profiles"],          // cache key
    queryFn: ProfileService.getProfiles, // call API from ProfileService
  });
};