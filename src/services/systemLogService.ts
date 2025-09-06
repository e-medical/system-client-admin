import api from '../utill/interceptor/axios';

// Define types for system log data
export interface SystemLogUser {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    roles: string[];
}

export interface SystemLogHospital {
    id: string;
    businessName: string;
}

export interface SystemLog {
    id: string;
    user: SystemLogUser | null;
    hospital: SystemLogHospital | null;
    operation: string; // Use string instead of OperationType
    resource: string;
    details: string;
    timestamp: string;
}

export interface SystemLogResponse {
    success: boolean;
    data: SystemLog[];
    pagination: {
        current: number;
        pages: number;
        total: number;
        limit: number;
    };
    message?: string;
}

export interface GetLogsRequest {
    hospitalId?: string;
    operation?: string; // Use string instead of OperationType
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
}

// Get system logs
export const getSystemLogs = async (params: GetLogsRequest = {}): Promise<SystemLogResponse> => {
    const response = await api.get('/system-logs/logs', {
        params: {
            hospitalId: params.hospitalId,
            operation: params.operation,
            startDate: params.startDate,
            endDate: params.endDate,
            page: params.page,
            limit: params.limit,
        },
    });
    return response.data;
};