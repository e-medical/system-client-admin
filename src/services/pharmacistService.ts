import api from '../utill/interceptor/axios.ts';

// Interfaces
export interface Pharmacist {
    id: string;
    _id:string;
    firstName: string;
    lastName: string;
    email: string;
    contactNumber: string;
    hospitalBranchId?: string;
    propertyId?: string;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
    applicationUserId?: {
        userEmail: string;
        roles: string[];
    };
}

export interface PharmacistResponse {
    success: boolean;
    data: Pharmacist[];
}

export interface SinglePharmacistResponse {
    success: boolean;
    message?: string;
    data?: Pharmacist;
}

// DTOs
export interface CreatePharmacistDto {
    firstName: string;
    lastName: string;
    email: string;
    contactNumber: string;
    hospitalBranchId: string;
}

export interface UpdatePharmacistDto {
    firstName?: string;
    lastName?: string;
    email?: string;
    contactNumber?: string;
    hospitalBranchId?: string;
    isActive?: boolean;
}

// API Calls

// 1. Get all pharmacists
export const getAllPharmacists = async (): Promise<PharmacistResponse> => {
    const response = await api.get('/pharmacists');
    return response.data;
};

// 2. Get pharmacist by ID
export const getPharmacistById = async (id: string): Promise<SinglePharmacistResponse> => {
    const response = await api.get(`/pharmacists/${id}`);
    return response.data;
};

// 3. Create pharmacist
export const createPharmacist = async (
    pharmacistData: CreatePharmacistDto
): Promise<SinglePharmacistResponse> => {
    const response = await api.post('/pharmacists/create', pharmacistData);
    return response.data;
};

// 4. Update pharmacist
export const updatePharmacist = async (
    id: string,
    updateData: UpdatePharmacistDto
): Promise<SinglePharmacistResponse> => {
    const response = await api.put(`/pharmacists/${id}`, updateData);
    return response.data;
};

// 5. Delete pharmacist
export const deletePharmacist = async (id: string): Promise<SinglePharmacistResponse> => {
    const response = await api.delete(`/pharmacists/${id}`);
    return response.data;
};

// 6. Toggle pharmacist status
export const togglePharmacistStatus = async (id: string): Promise<SinglePharmacistResponse> => {
    const response = await api.patch(`/pharmacists/status/${id}`);
    return response.data;
};
