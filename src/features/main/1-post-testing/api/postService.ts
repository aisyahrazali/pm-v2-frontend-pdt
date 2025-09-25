import axios from "axios";
import type { Post } from "../types/Post";
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.ineighbour.my';

export const getPosts = () => axios.get<Post[]>(`${BASE_URL}/posts`);

export const createPost = (data: Omit<Post, 'id'> | FormData) => {
    const config = data instanceof FormData ? {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    } : {};
    
    return axios.post<Post>(`${BASE_URL}/posts`, data, config);
};

export const getPost = (id: number | string) => axios.get<Post>(`${BASE_URL}/posts/${id}`);

export const updatePost = (id: number | string, data: Omit<Post, 'id'> | FormData) => {
    const config = data instanceof FormData ? {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    } : {};
    
    return axios.put<Post>(`${BASE_URL}/posts/${id}`, data, config);
};

export const deletePost = (id: number | string) => axios.delete(`${BASE_URL}/posts/${id}`);


// import axios from "axios";
// import type { Post } from "../types/Post";


// interface ApiResponse {
//     message: string;
//     timestamp: string;
// }

// export const getApiStatus = async (): Promise<ApiResponse> => {
//     try {
//         const response = await axios.get<ApiResponse>(BASE_URL);
//         return response.data;
//     } catch (error) {
//         console.error('Error fetching API status:', error);
//         throw error;
//     }
// };


