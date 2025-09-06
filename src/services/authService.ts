import api from '../utill/interceptor/axios.ts';

export interface CurrentUser {
    id: string;
    email: string;
    roles: string[];
    [key: string]: any; // in case more fields exist
}

export interface CurrentUserResponse {
    message: string;
    user: CurrentUser;
}

export const getCurrentUser = async (): Promise<CurrentUserResponse> => {
    const response = await api.get('/auth/get-user-data');
    return response.data;
};