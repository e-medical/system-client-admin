import api from '../utill/interceptor/axios.ts';

// Interfaces
export interface Appointment {
    _id: string;
    patientId: string;
    doctorId: string;
    hospitalBranchId: string;
    appointmentDate: string;
    appointmentTime: string;
    status: string;
    channelNumber: string;
    verifiedBy: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface AppointmentResponse {
    success: boolean;
    data: Appointment[];
}

export interface SingleAppointmentResponse {
    success: boolean;
    message?: string;
    data?: Appointment;
}

// DTOs
export interface CreateAppointmentDto {
    patientId: string;
    doctorId: string;
    hospitalBranchId: string;
    appointmentDate: string;
    appointmentTime: string;
    verifiedBy: string;
}

export interface UpdateAppointmentDto {
    appointmentDate?: string;
    appointmentTime?: string;
    doctorId?: string;
    hospitalBranchId?: string;
    status?: string;
    verifiedBy?: string;
}

// API Calls

// 1. Create appointment
export const createAppointment = async (
    appointmentData: CreateAppointmentDto
): Promise<SingleAppointmentResponse> => {
    const response = await api.post('/appointments/create', appointmentData);
    return response.data;
};

// 2. Get all appointments
export const getAppointments = async (): Promise<AppointmentResponse> => {
    const response = await api.get('/appointments');
    return response.data;
};

// 3. Get appointment by ID
export const getAppointmentById = async (id: string): Promise<SingleAppointmentResponse> => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
};

// 4. Update appointment
export const updateAppointment = async (
    id: string,
    updateData: UpdateAppointmentDto
): Promise<SingleAppointmentResponse> => {
    const response = await api.put(`/appointments/${id}`, updateData);
    return response.data;
};

// 5. Cancel/Delete appointment
export const deleteAppointment = async (id: string): Promise<SingleAppointmentResponse> => {
    const response = await api.delete(`/appointments/${id}`);
    return response.data;
};

// 6. Change appointment status
export const changeAppointmentStatus = async (
    appointmentId: string,
    status: string
): Promise<SingleAppointmentResponse> => {
    const response = await api.get(`/appointments/change-status?appointmentId=${appointmentId}&status=${status}`);
    return response.data;
};

// 7. Generate channel number
export const generateChannelNumber = async (
    doctorId: string,
    appointmentDate: string
): Promise<{ success: boolean; channelNumber: string }> => {
    const response = await api.get(`/appointments/generate-channel-no?doctorId=${doctorId}&appointmentDate=${appointmentDate}`);
    return response.data;
};

// 8. Get doctor schedule
export const getDoctorSchedule = async (doctorId: string): Promise<AppointmentResponse> => {
    const response = await api.get(`/appointments/doctor/${doctorId}/schedule`);
    return response.data;
};

// 9. Get appointment stats
export const getAppointmentStats = async (): Promise<{
    success: boolean;
    data: {
        totalAppointments: number;
        completed: number;
        cancelled: number;
        pending: number;
    };
}> => {
    const response = await api.get('/appointments/stats/overview');
    return response.data;
};

// 10. Get upcoming appointments by doctor and date
export const getUpcomingAppointments = async (
    doctorId: string,
    date: string,
    hospitalBranchId?: string
): Promise<AppointmentResponse> => {
    const query = new URLSearchParams({
        doctorId,
        date,
        ...(hospitalBranchId && { hospitalBranchId })
    });

    const response = await api.get(`/appointments/upcoming?${query.toString()}`);
    return response.data;
};
