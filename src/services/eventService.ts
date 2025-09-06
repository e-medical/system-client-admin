import api from '../utill/interceptor/axios.ts';

// Interfaces
export interface Event {
    _id: string;
    title: string;
    description?: string;
    department: string;
    eventDate: string; // ISO date string
    startTime: string;
    endTime: string;
    eventType?: 'meeting' | 'appointment' | 'surgery' | 'training' | 'conference' | 'other';
    priority?: 'low' | 'medium' | 'high' | 'urgent';
    status?: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'postponed';
    location?: string;
    organizer?: string;
    attendees?: string[];
    hospitalBranchId?: string;
    isRecurring?: boolean;
    recurringPattern?: {
        frequency?: 'daily' | 'weekly' | 'monthly';
        interval?: number;
        endDate?: string;
    };
    reminderSettings?: {
        enabled?: boolean;
        reminderTime?: number;
    };
    notes?: string;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

// Response Interfaces
export interface EventResponse {
    success: boolean;
    data: Event[];
    total?: number;
}

export interface SingleEventResponse {
    success: boolean;
    message?: string;
    data?: Event;
}

export interface EventStatsResponse {
    success: boolean;
    data: {
        totalEvents: number;
        completedEvents: number;
        cancelledEvents: number;
        upcomingEvents: number;
    };
}

// DTOs
export interface CreateEventDto {
    title: string;
    description?: string;
    department: string;
    eventDate: string;
    startTime: string;
    endTime: string;
    eventType?: 'meeting' | 'appointment' | 'surgery' | 'training' | 'conference' | 'other';
    priority?: 'low' | 'medium' | 'high' | 'urgent';
    location?: string;
    organizer?: string;
    attendees?: string[];
    hospitalBranchId?: string;
    isRecurring?: boolean;
    recurringPattern?: {
        frequency?: 'daily' | 'weekly' | 'monthly';
        interval?: number;
        endDate?: string;
    };
    reminderSettings?: {
        enabled?: boolean;
        reminderTime?: number;
    };
    notes?: string;
}

export interface UpdateEventDto extends Partial<CreateEventDto> {
    status?: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'postponed';
    isActive?: boolean;
}

export interface EventQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    department?: string;
    eventType?: 'meeting' | 'appointment' | 'surgery' | 'training' | 'conference' | 'other';
    priority?: 'low' | 'medium' | 'high' | 'urgent';
    status?: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'postponed';
    hospitalBranchId?: string;
    isActive?: 'true' | 'false';
    startDate?: string;
    endDate?: string;
    sortBy?: 'createdAt' | 'updatedAt' | 'eventDate' | 'title' | 'department' | 'priority' | 'status';
    sortOrder?: 'asc' | 'desc';
}

// API Calls

// 1. Get all events
export const getAllEvents = async (
    params?: EventQueryParams
): Promise<EventResponse> => {
    const response = await api.get('/events', { params });
    return response.data;
};

// 2. Get event by ID
export const getEventById = async (id: string): Promise<SingleEventResponse> => {
    const response = await api.get(`/events/${id}`);
    return response.data;
};

// 3. Create event
export const createEvent = async (
    eventData: CreateEventDto
): Promise<SingleEventResponse> => {
    const response = await api.post('/events/create', eventData);
    return response.data;
};

// 4. Update event
export const updateEvent = async (
    id: string,
    updateData: UpdateEventDto
): Promise<SingleEventResponse> => {
    const response = await api.put(`/events/${id}`, updateData);
    return response.data;
};

// 5. Delete event
export const deleteEvent = async (id: string): Promise<SingleEventResponse> => {
    const response = await api.delete(`/events/${id}`);
    return response.data;
};

// 6. Get today's events
export const getTodayEvents = async (
    department?: string
): Promise<EventResponse> => {
    const response = await api.get('/events/today', {
        params: department ? { department } : undefined
    });
    return response.data;
};

// 7. Get event stats (admin only)
export const getEventStats = async (): Promise<EventStatsResponse> => {
    const response = await api.get('/events/stats/overview');
    return response.data;
};