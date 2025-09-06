import api from '../utill/interceptor/axios.ts';

// Interfaces
export interface FrontDeskOfficer {
    id: string;
    _id: string;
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

export interface FrontDeskOfficerResponse {
    success: boolean;
    data: FrontDeskOfficer[];
}

export interface SingleFrontDeskOfficerResponse {
    success: boolean;
    message?: string;
    data?: FrontDeskOfficer;
}

// DTOs
export interface CreateFrontDeskOfficerDto {
    firstName: string;
    lastName: string;
    email: string;
    contactNumber: string;
    hospitalBranchId: string;
}

export interface UpdateFrontDeskOfficerDto {
    firstName?: string;
    lastName?: string;
    contactNumber?: string;
    hospitalBranchId?: string;
    isActive?: boolean;
}

// API Calls

// 1. Get all front desk officers
export const getAllFrontDeskOfficers = async (): Promise<FrontDeskOfficerResponse> => {
    const response = await api.get('/front-desk-officers');
    return response.data;
};

// 2. Get front desk officer by ID
export const getFrontDeskOfficerById = async (id: string): Promise<SingleFrontDeskOfficerResponse> => {
    const response = await api.get(`/front-desk-officers/${id}`);
    return response.data;
};

// 3. Create front desk officer
export const createFrontDeskOfficer = async (
    officerData: CreateFrontDeskOfficerDto
): Promise<SingleFrontDeskOfficerResponse> => {
    const response = await api.post('/front-desk-officers/create', officerData);
    return response.data;
};

// 4. Update front desk officer
export const updateFrontDeskOfficer = async (
    id: string,
    updateData: UpdateFrontDeskOfficerDto
): Promise<SingleFrontDeskOfficerResponse> => {
    const response = await api.put(`/front-desk-officers/${id}`, updateData);
    return response.data;
};

// 5. Delete front desk officer
export const deleteFrontDeskOfficer = async (id: string): Promise<SingleFrontDeskOfficerResponse> => {
    const response = await api.delete(`/front-desk-officers/${id}`);
    return response.data;
};

// 6. Toggle front desk officer status
export const toggleFrontDeskOfficerStatus = async (id: string): Promise<SingleFrontDeskOfficerResponse> => {
    const response = await api.patch(`/front-desk-officers/${id}/status`);
    return response.data;
};
