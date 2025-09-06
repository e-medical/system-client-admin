import api from '../utill/interceptor/axios';

// Interfaces
export interface Doctor {
    hospitalBranchId:string
    id: string;
    propertyId: string;
    doctorName: string;
    firstName: string;
    lastName: string;
    specialization?: string;
    qualification?: string;
    experience?: number;
    contactNumber?: string;
    email: string;
    slmcNumber?: string;
    channelFee?: number;
    addDigitalTextPrescription: boolean;
    addManualPrescription: boolean;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    hospitalBranch?: {
        id: string;
        name: string;
        location: string;
        contactInfo?: string;
    };
    systemUser?: {
        id: string;
        propertyId?: string;
        name: string;
        email: string;
        roles: string[];
    };
    testimonial?: {
        date: string;
        message: string;
    };
}

export interface DoctorResponse {
    success: boolean;
    data: Doctor[];
    pagination: {
        current: number;
        pages: number;
        total: number;
        limit: number;
    };
}

export interface SingleDoctorResponse {
    success: boolean;
    data: Doctor;
    roleAdded?: boolean;
    systemUserLinked?: boolean;
    systemUserInfo?: {
        id: string;
        name: string;
        email: string;
        roles: string[];
    };
    message?: string;
}

export interface DoctorStatsResponse {
    success: boolean;
    data: {
        total: number;
        active: number;
        inactive: number;
        withSystemAccess: number;
        withoutSystemAccess: number;
        withDoctorRole: number;
        withDigitalPrescription: number;
        withManualPrescription: number;
        withSlmcNumber: number;
        channelFeeStats: {
            average: number;
            minimum: number;
            maximum: number;
        };
        topSpecializations: {
            specialization: string;
            count: number;
        }[];
    };
}

export interface DoctorTestimonialResponse {
    success: boolean;
    message: string;
    data: {
        doctor: {
            id: string;
            propertyId: string;
            doctorName: string;
            testimonial: {
                date: string;
                message: string;
            };
        };
    };
}

export interface DoctorsWithTestimonialsResponse {
    success: boolean;
    message: string;
    data: {
        doctors: Doctor[];
        pagination: {
            currentPage: number;
            totalPages: number;
            totalCount: number;
            hasNextPage: boolean;
            hasPrevPage: boolean;
        };
    };
}

export interface DoctorQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    specialization?: string;
    hospitalBranchId?: string;
    isActive?: boolean;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

export interface CreateDoctorDto {
    firstName: string;
    lastName: string;
    specialization?: string;
    qualification?: string;
    experience?: number;
    contactNumber?: string;
    email: string;
    hospitalBranchId?: string;
    slmcNumber?: string;
    channelFee?: number;
    addDigitalTextPrescription?: boolean;
    addManualPrescription?: boolean;
}

export interface UpdateDoctorDto {
    firstName?: string;
    lastName?: string;
    specialization?: string;
    qualification?: string;
    experience?: number;
    contactNumber?: string;
    email?: string;
    hospitalBranchId?: string;
    slmcNumber?: string;
    channelFee?: number;
    addDigitalTextPrescription?: boolean;
    addManualPrescription?: boolean;
    isActive?: boolean;
}

export interface AddDoctorTestimonialDto {
    applicationUserId: string;
    message: string;
}

// API Calls
export const getAllDoctors = async (
    page = 1,
    limit = 10,
    search = '',
    specialization = '',
    hospitalBranchId = '',
    isActive: boolean | null = null,
    sortBy = 'createdAt',
    sortOrder: 'asc' | 'desc' = 'desc'
): Promise<DoctorResponse> => {
    const params: DoctorQueryParams = {
        page,
        limit,
        search,
        specialization,
        hospitalBranchId,
        sortBy,
        sortOrder,
        ...(isActive !== null && { isActive })
    };

    const response = await api.get('/doctors', { params });
    return response.data;
};

export const getDoctorById = async (id: string): Promise<SingleDoctorResponse> => {
    const response = await api.get(`/doctors/${id}`);
    return response.data;
};

export const createDoctor = async (doctorData: CreateDoctorDto): Promise<SingleDoctorResponse> => {
    const response = await api.post('/doctors/create', doctorData);
    return response.data;
};

export const updateDoctor = async (
    id: string,
    updateData: UpdateDoctorDto
): Promise<SingleDoctorResponse> => {
    const response = await api.put(`/doctors/${id}`, updateData);
    return response.data;
};

export const getDoctorStats = async (): Promise<DoctorStatsResponse> => {
    const response = await api.get('/doctors/stats');
    return response.data;
};

export const deleteDoctor = async (id: string): Promise<SingleDoctorResponse> => {
    const response = await api.delete(`/doctors/${id}`);
    return response.data;
};

export const toggleDoctorStatus = async (id: string): Promise<SingleDoctorResponse> => {
    const response = await api.patch(`/doctors/change-status/${id}`);
    return response.data;
};

export const addDoctorTestimonial = async (
    testimonialData: AddDoctorTestimonialDto
): Promise<DoctorTestimonialResponse> => {
    const response = await api.post('/doctors/testimonial', testimonialData);
    return response.data;
};

export const getDoctorsWithTestimonials = async (
    page = 1,
    limit = 10,
    search = '',
    specialization = '',
    isActive: boolean | null = null,
    sortBy = 'createdAt',
    sortOrder: 'asc' | 'desc' = 'desc'
): Promise<DoctorsWithTestimonialsResponse> => {
    const params: DoctorQueryParams = {
        page,
        limit,
        search,
        specialization,
        sortBy,
        sortOrder,
        ...(isActive !== null && { isActive })
    };

    const response = await api.get('/doctors/testimonials', { params });
    return response.data;
};