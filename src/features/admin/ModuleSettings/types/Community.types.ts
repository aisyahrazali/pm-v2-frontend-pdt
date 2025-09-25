export interface CommunityProps {
  onNavigate?: (page: string, communityId?: string) => void;
}



export interface Community{
    id: number;
    name: string;
    country_id: string;
    timezone_id: string;
}