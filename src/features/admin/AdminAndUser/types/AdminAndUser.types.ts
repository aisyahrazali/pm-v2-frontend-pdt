export interface Admin{
    id: number;
    username: string;
    email: string;
    role: string;
    created_at: string;
    updated_at: string;
    last_login?: string; // Optional, as it may not always be present
    is_active: boolean;
    is_superuser: boolean;
    is_verified: boolean;
}
