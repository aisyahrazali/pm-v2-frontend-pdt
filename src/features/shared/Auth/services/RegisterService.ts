const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.ineighbour.my';


export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    mobile: string;
}

export interface RegisterResponse {
    success: boolean;
    message: string;
    data?: unknown;
}

export const RegisterService = {
    async registerUser(userData: RegisterRequest): Promise<RegisterResponse> {
        try {
            const response = await fetch(`${BASE_URL}/api/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || `HTTP error! status: ${response.status}`);
            }

            return {
                success: true,
                message: result.message || "Registration successful",
                data: result.data
            };
        } catch (error) {
            console.error("Error registering user:", error);
            return {
                success: false,
                message: error instanceof Error ? error.message : "Registration failed"
            };
        }
    },
};

export default RegisterService;
