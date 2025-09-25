import axios from "axios";

// API base URL configuration
const getApiBaseUrl = () => {
  // In development, use /api proxy which will be rewritten to https://apiv2.timetecbuilding.com
  if (import.meta.env.DEV) {
    return "/api";
  }
  // In production, use the full URL
  return "https://apiv2.timetecbuilding.com";
};

const API_BASE_URL = getApiBaseUrl();

// Simple ping request
export const pingServer = async () => {
  try {
    // /api/ping will be proxied to https://apiv2.timetecbuilding.com/ping in development
    const endpoint = `${API_BASE_URL}/ping`;
    console.log(`Pinging: ${endpoint}`);
    
    const response = await axios.get(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Platform': 'WEB',
      },
      timeout: 10000 // 10 second timeout
    });
    console.log("Ping response:", response.data);
    return response.data; 
  } catch (error) {
    console.error("Ping failed:", error);
    if (axios.isAxiosError(error)) {
      console.error("Error details:", {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data
      });
    }
    throw error;
  }
};