export interface Profile {
    id: string;
    database_id: string;
}


export interface ProfileListResponse {
  status: boolean;
  message: string;
  data: {
    profiles: Profile[];
  };
}