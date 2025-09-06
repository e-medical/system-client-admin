import api from '../utill/interceptor/axios';

// Define types for user data
export interface User {
    _id: string;
    firstName: string;
    lastName: string;
    contact: string;
    gender: string;
    dob: string;
    userEmail: string;
    roles: string[];
}

export interface UpdateUserRequest {
    firstName?: string;
    lastName?: string;
    contact?: string;
    gender?: string;
    dob?: string;
}

export interface UserResponse {
    success: boolean;
    data: User;
    message?: string;
}

export interface AvatarUploadResponse {
    success: boolean;
    message: string;
    data?: {
        avatarUrl: string;
    };
}

// Get user details
export const getUserDetails = async (): Promise<UserResponse> => {
    const response = await api.get('/users/get-user-detail');
    return response.data;
};

// Update user details
export const updateUserDetails = async (data: UpdateUserRequest): Promise<UserResponse> => {
    const response = await api.put('/users/update', data);
    return response.data;
};

// Upload user avatar
export const uploadUserAvatar = async (userId: string, avatar: File): Promise<AvatarUploadResponse> => {
    const formData = new FormData();
    formData.append('avatar', avatar);
    const response = await api.patch(`/users/avatar/${userId}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};