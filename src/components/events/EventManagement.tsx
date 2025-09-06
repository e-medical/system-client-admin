import React, { useState, useCallback, useMemo, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
    getAllEvents,
    createEvent,
    updateEvent,
    deleteEvent,
} from '../../services/eventService.ts';
import type {
    CreateEventDto,
    Event,
    EventQueryParams,
} from '../../services/eventService.ts';

// Interfaces
interface Department {
    id: string;
    name: string;
    color: string;
}

interface FormData {
    title: string;
    description: string;
    startTime: string;
    endTime: string;
    department: string;
    eventType: 'meeting' | 'appointment' | 'surgery' | 'training' | 'conference' | 'other' | '';
    priority: 'low' | 'medium' | 'high' | 'urgent' | '';
    location: string;
}

interface ApiEvent {
    id: string;
    date: string;
    title: string;
    description?: string;
    startTime: string;
    endTime: string;
    department: string;
    eventType?: string;
    priority?: string;
    location?: string;
    attachments?: unknown[];
    attendees?: unknown[];
    createdAt?: string;
    createdBy?: { id: string; name: string; email: string };
    hospitalBranch?: unknown;
    isActive?: boolean;
    isRecurring?: boolean;
    propertyId?: string;
    recurringPattern?: unknown;
    reminderSettings?: { enabled: boolean; reminderTime: number };
    status?: string;
}

// Department configuration
const DEPARTMENTS: Department[] = [
    { id: 'doctor', name: 'Doctor', color: '#3b82f6' },
    { id: 'frontdesk', name: 'Front Desk', color: '#10b981' },
    { id: 'patient', name: 'Patients', color: '#f59e0b' },
    { id: 'pharmacy', name: 'Pharmacy', color: '#ef4444' },
];

const EventManagement: React.FC = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [selectedDate, setSelectedDate] = useState(() => {
        const today = new Date();
        return today.toISOString().split('T')[0]; // Default to today
    });
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [departmentFilter, setDepartmentFilter] = useState<string>('all');
    const [isLoading, setIsLoading] = useState(false);

    // Modal states
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [viewModalOpen, setViewModalOpen] = useState(false);

    // Form states
    const [formData, setFormData] = useState<FormData>({
        title: '',
        description: '',
        startTime: '',
        endTime: '',
        department: '',
        eventType: '',
        priority: '',
        location: '',
    });

    // Transform API response to match Event interface
    const transformEvent = useCallback((apiEvent: ApiEvent): Event => ({
        _id: apiEvent.id,
        eventDate: apiEvent.date,
        title: apiEvent.title,
        description: apiEvent.description,
        startTime: apiEvent.startTime,
        endTime: apiEvent.endTime,
        department: apiEvent.department,
        eventType: apiEvent.eventType as Event['eventType'],
        priority: apiEvent.priority as Event['priority'],
        location: apiEvent.location,
    }), []);

    // Fetch events
    const fetchEvents = useCallback(async () => {
        setIsLoading(true);
        try {
            const queryParams: EventQueryParams = {
                department: departmentFilter !== 'all' ? departmentFilter : undefined,
            };
            const response = await getAllEvents(queryParams);
            if (response.success) {
                // Cast response.data to ApiEvent[] to match transformEvent input
                const transformedEvents = (response.data as unknown as ApiEvent[]).map(transformEvent);
                setEvents(transformedEvents);
            }
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setIsLoading(false);
        }
    }, [departmentFilter, transformEvent]);

    // Fetch events on component mount or when department filter changes
    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    // Filter events by department
    const filteredEvents = useMemo(() => {
        if (departmentFilter === 'all') return events;
        return events.filter(event => event.department === departmentFilter);
    }, [events, departmentFilter]);

    // Get department info
    const getDepartment = useCallback((departmentId: string) => {
        return DEPARTMENTS.find(dept => dept.id === departmentId) || DEPARTMENTS[0];
    }, []);

    // Reset form data
    const resetForm = useCallback(() => {
        setFormData({
            title: '',
            description: '',
            startTime: '',
            endTime: '',
            department: '',
            eventType: '',
            priority: '',
            location: '',
        });
    }, []);

    // Handle form input changes
    const handleInputChange = useCallback((field: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    }, []);

    // Handle date click
    const handleDateClick = useCallback((dateStr: string) => {
        setSelectedDate(dateStr);
        resetForm();
        setAddModalOpen(true);
    }, [resetForm]);

    // Handle event click
    const handleEventClick = useCallback((eventId: string) => {
        const event = events.find(e => e._id === eventId);
        if (event) {
            setSelectedEvent(event);
            setFormData({
                title: event.title,
                description: event.description || '',
                startTime: event.startTime,
                endTime: event.endTime,
                department: event.department,
                eventType: event.eventType || '',
                priority: event.priority || '',
                location: event.location || '',
            });
            setViewModalOpen(true);
        }
    }, [events]);

    // Add new event
    const addEvent = useCallback(async () => {
        if (!formData.title.trim() || !formData.startTime || !formData.department) {
            toast.error('Please fill in all required fields (Title, Start Time, Department)');
            return;
        }
        setIsLoading(true);
        try {
            const newEvent: CreateEventDto = {
                title: formData.title,
                description: formData.description || undefined,
                department: formData.department,
                eventDate: selectedDate,
                startTime: formData.startTime,
                endTime: formData.endTime || formData.startTime,
                eventType: formData.eventType || undefined,
                priority: formData.priority || undefined,
                location: formData.location || undefined,
            };
            const response = await createEvent(newEvent);
            if (response.success) {
                await fetchEvents(); // Reload events from API
                setAddModalOpen(false);
                resetForm();
                toast.success(response.message || 'Event created successfully');
            } else {
                toast.error(response.message || 'Failed to create event');
            }
        } catch (error) {
            console.error('Error creating event:', error);
            toast.error('Error creating event');
        } finally {
            setIsLoading(false);
        }
    }, [formData, selectedDate, resetForm, fetchEvents]);

    // Update existing event
    const updateEventHandler = useCallback(async () => {
        if (!selectedEvent || !formData.title.trim() || !formData.startTime || !formData.department) {
            toast.error('Please fill in all required fields (Title, Start Time, Department)');
            return;
        }
        setIsLoading(true);
        try {
            const updateData: CreateEventDto = {
                title: formData.title,
                description: formData.description || undefined,
                department: formData.department,
                eventDate: selectedDate,
                startTime: formData.startTime,
                endTime: formData.endTime || formData.startTime,
                eventType: formData.eventType || undefined,
                priority: formData.priority || undefined,
                location: formData.location || undefined,
            };
            const response = await updateEvent(selectedEvent._id, updateData);
            if (response.success) {
                await fetchEvents(); // Reload events from API
                setEditModalOpen(false);
                setViewModalOpen(false);
                resetForm();
                toast.success(response.message || 'Event updated successfully');
            } else {
                toast.error(response.message || 'Failed to update event');
            }
        } catch (error) {
            console.error('Error updating event:', error);
            toast.error('Error updating event');
        } finally {
            setIsLoading(false);
        }
    }, [selectedEvent, formData, selectedDate, resetForm, fetchEvents]);

    // Delete event
    const deleteEventHandler = useCallback(async () => {
        if (!selectedEvent) return;
        if (window.confirm('Are you sure you want to delete this event?')) {
            setIsLoading(true);
            try {
                const response = await deleteEvent(selectedEvent._id);
                if (response.success) {
                    await fetchEvents(); // Reload events from API
                    setEditModalOpen(false);
                    setViewModalOpen(false);
                    resetForm();
                    toast.success(response.message || 'Event deleted successfully');
                } else {
                    toast.error(response.message || 'Failed to delete event');
                }
            } catch (error) {
                console.error('Error deleting event:', error);
                toast.error('Error deleting event');
            } finally {
                setIsLoading(false);
            }
        }
    }, [selectedEvent, resetForm, fetchEvents]);

    // Handle escape key to close modals
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setAddModalOpen(false);
                setEditModalOpen(false);
                setViewModalOpen(false);
            }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    return (
        <div className="min-h-screen px-4 py-8 bg-gradient-to-b from-blue-50 to-indigo-100">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Event Management Calendar</h1>
                    <p className="text-gray-600">Organize and manage department events efficiently</p>
                </div>
                {/* Statistics */}
                <div className="mb-5 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white border rounded-lg shadow-md p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Events</h3>
                        <p className="text-3xl font-bold text-blue-600">{events.length}</p>
                    </div>
                    <div className="bg-white border rounded-lg shadow-md p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Active Departments</h3>
                        <p className="text-3xl font-bold text-green-600">{new Set(events.map(e => e.department)).size}</p>
                    </div>
                    <div className="bg-white border rounded-lg shadow-md p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">This Month</h3>
                        <p className="text-3xl font-bold text-purple-600">{events.filter(e => e.eventDate && e.eventDate.startsWith(new Date().toISOString().slice(0, 7))).length}</p>
                    </div>
                </div>
                {/* Controls */}
                <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        {/* Department Filter */}
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-gray-700">Filter by Department:</label>
                            <select
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="all">All Departments</option>
                                {DEPARTMENTS.map(dept => (
                                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                                ))}
                            </select>
                        </div>
                        {/* Legend */}
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-medium text-gray-700">Departments:</span>
                            {DEPARTMENTS.map(dept => (
                                <div key={dept.id} className="flex items-center gap-1">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                                    <span className="text-xs text-gray-600">{dept.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Calendar */}
                <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                    <div className="p-6">
                        {isLoading ? (
                            <div className="text-center">Loading events...</div>
                        ) : (
                            <SimpleCalendar
                                events={filteredEvents}
                                onDateClick={handleDateClick}
                                onEventClick={handleEventClick}
                                getDepartment={getDepartment}
                            />
                        )}
                    </div>
                </div>
                {/* Add Event Modal */}
                {addModalOpen && (
                    <Modal title="Add New Event" onClose={() => setAddModalOpen(false)}>
                        <EventForm
                            formData={formData}
                            onChange={handleInputChange}
                            selectedDate={selectedDate}
                        />
                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setAddModalOpen(false)}
                                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
                                disabled={isLoading}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={addEvent}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Adding...' : 'Add Event'}
                            </button>
                        </div>
                    </Modal>
                )}
                {/* View Event Modal */}
                {viewModalOpen && selectedEvent && (
                    <Modal title="Event Details" onClose={() => setViewModalOpen(false)}>
                        <EventDetails event={selectedEvent} department={getDepartment(selectedEvent.department)} />
                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={deleteEventHandler}
                                className="h-10 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Deleting...' : 'Delete'}
                            </button>
                            <button
                                onClick={() => { setViewModalOpen(false); setEditModalOpen(true); }}
                                className="px-4 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600"
                                disabled={isLoading}
                            >
                                Edit
                            </button>
                        </div>
                    </Modal>
                )}
                {/* Edit Event Modal */}
                {editModalOpen && selectedEvent && (
                    <Modal title="Edit Event" onClose={() => setEditModalOpen(false)}>
                        <EventForm
                            formData={formData}
                            onChange={handleInputChange}
                            selectedDate={selectedEvent.eventDate}
                        />
                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setEditModalOpen(false)}
                                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
                                disabled={isLoading}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={updateEventHandler}
                                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </Modal>
                )}
            </div>
        </div>
    );
};

// Simple Calendar Component
const SimpleCalendar: React.FC<{
    events: Event[];
    onDateClick: (date: string) => void;
    onEventClick: (eventId: string) => void;
    getDepartment: (id: string) => Department;
}> = ({ events, onDateClick, onEventClick, getDepartment }) => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const [viewMonth, setViewMonth] = useState(currentMonth);
    const [viewYear, setViewYear] = useState(currentYear);

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
    ];

    const days: (number | null)[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) days.push(day);

    const getEventsForDate = (day: number) => {
        const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return events.filter(event => event.eventDate === dateStr);
    };

    const navigateMonth = (direction: 'prev' | 'next') => {
        if (direction === 'prev') {
            if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
            else setViewMonth(viewMonth - 1);
        } else {
            if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
            else setViewMonth(viewMonth + 1);
        }
    };

    return (
        <div className="calendar">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => navigateMonth('prev')} className="p-2 rounded-md hover:bg-gray-100">←</button>
                <h2 className="text-2xl font-bold text-gray-800">{monthNames[viewMonth]} {viewYear}</h2>
                <button onClick={() => navigateMonth('next')} className="p-2 rounded-md hover:bg-gray-100">→</button>
            </div>
            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-2 text-center font-semibold text-gray-600">{day}</div>
                ))}
            </div>
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                    if (day === null) return <div key={`pad-${index}-${viewMonth}-${viewYear}`} className="h-24"></div>;
                    const dayEvents = getEventsForDate(day);
                    const isToday = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
                    return (
                        <div
                            key={`day-${viewYear}-${viewMonth + 1}-${day}`}
                            className={`h-24 border border-gray-200 p-1 cursor-pointer hover:bg-gray-50 ${isToday ? 'bg-blue-50 border-blue-300' : 'bg-white'}`}
                            onClick={() => {
                                const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                onDateClick(dateStr);
                            }}
                        >
                            <div className={`text-sm font-medium ${isToday ? 'text-blue-600' : 'text-gray-900'}`}>{day}</div>
                            <div className="mt-1 space-y-1">
                                {dayEvents.slice(0, 2).map(event => {
                                    const dept = getDepartment(event.department);
                                    return (
                                        <div
                                            key={event._id}
                                            className="text-xs p-1 rounded truncate cursor-pointer hover:opacity-80"
                                            style={{ backgroundColor: `${dept.color}20`, borderLeft: `3px solid ${dept.color}` }}
                                            onClick={(e) => { e.stopPropagation(); onEventClick(event._id); }}
                                        >
                                            {event.title}
                                        </div>
                                    );
                                })}
                                {dayEvents.length > 2 && <div className="text-xs text-gray-500">+{dayEvents.length - 2} more</div>}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// Modal Component
const Modal: React.FC<{ title: string; children: React.ReactNode; onClose: () => void }> = ({ title, children, onClose }) => {
    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 text-2xl"
                        >
                            ×
                        </button>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
};

// Event Form Component
const EventForm: React.FC<{
    formData: FormData;
    onChange: (field: keyof FormData, value: string) => void;
    selectedDate: string;
}> = ({ formData, onChange, selectedDate }) => {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                    type="text"
                    value={selectedDate}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => onChange('title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter event title"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                <select
                    value={formData.department}
                    onChange={(e) => onChange('department', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Select Department</option>
                    {DEPARTMENTS.map(dept => (
                        <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time *</label>
                <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => onChange('startTime', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => onChange('endTime', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
                <select
                    value={formData.eventType}
                    onChange={(e) => onChange('eventType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Select Event Type</option>
                    {['meeting', 'appointment', 'surgery', 'training', 'conference', 'other'].map(type => (
                        <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                    value={formData.priority}
                    onChange={(e) => onChange('priority', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Select Priority</option>
                    {['low', 'medium', 'high', 'urgent'].map(priority => (
                        <option key={priority} value={priority}>{priority.charAt(0).toUpperCase() + priority.slice(1)}</option>
                    ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => onChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter event location"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => onChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter event description"
                />
            </div>
        </div>
    );
};

// Event Details Component
const EventDetails: React.FC<{ event: Event; department: Department }> = ({ event, department }) => {
    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-lg font-semibold text-gray-800">{event.title}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-600">Date</label>
                    <p className="text-gray-800">{event.eventDate}</p>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600">Time</label>
                    <p className="text-gray-800">{event.startTime} - {event.endTime}</p>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600">Department</label>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: department.color }} />
                    <p className="text-gray-800">{department.name}</p>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600">Event Type</label>
                <p className="text-gray-800">{event.eventType ? event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1) : 'Not specified'}</p>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600">Priority</label>
                <p className="text-gray-800">{event.priority ? event.priority.charAt(0).toUpperCase() + event.priority.slice(1) : 'Not specified'}</p>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600">Location</label>
                <p className="text-gray-800">{event.location || 'Not specified'}</p>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600">Description</label>
                <p className="text-gray-800">{event.description || 'No description provided'}</p>
            </div>
        </div>
    );
};

export default EventManagement;