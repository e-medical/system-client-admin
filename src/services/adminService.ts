import api from '../utill/interceptor/axios.ts';

// Interfaces
export interface Admin {
    _id: string;
    firstName: string;
    lastName?: string;
    email: string;
    userEmail:string;
    activeStatus: boolean;
    createdAt?: string;
    updatedAt?: string;
    roles?: string[];
}

export interface AdminResponse {
    success: boolean;
    data: Admin[];
}

export interface SingleAdminResponse {
    success: boolean;
    message?: string;
    data?: Admin;
}

// DTOs
export interface CreateAdminDto {
    firstName: string;
    lastName?: string;
    email: string;
}

export interface UpdateAdminDto {
    firstName?: string;
    lastName?: string;
    email?: string;
    activeStatus?: boolean;
}

// API Calls

// 1. Get all admins
export const getAllAdmins = async (): Promise<AdminResponse> => {
    const response = await api.get('/admins');
    return response.data;
};

// 2. Create admin
export const createAdmin = async (adminData: CreateAdminDto): Promise<SingleAdminResponse> => {
    const response = await api.post('/admins', adminData);
    return response.data;
};

// 3. Toggle admin status
export const toggleAdminStatus = async (id: string): Promise<SingleAdminResponse> => {
    const response = await api.patch(`/admins/${id}/toggle-status`);
    return response.data;
};
