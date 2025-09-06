import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { updateUserDetails, type UpdateUserRequest } from '../../services/userService.ts';

interface PersonalInformationsProps {
    profile: {
        firstName: string;
        lastName: string;
        email: string;
        birthday: string;
        phone: string;
        gender: string;
        editableFields: {
            firstName: boolean;
            lastName: boolean;
            email: boolean;
            birthday: boolean;
            phone: boolean;
            gender: boolean;
        };
    };
    onChange: (field: string, value: string) => void;
    onReload: () => void;
}

// Helper function to format date for HTML date input
const formatDateForInput = (dateString: string): string => {
    if (!dateString) return '';

    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return '';

        // Format as YYYY-MM-DD for HTML date input
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    } catch (error) {
        console.error('Error formatting date:', error);
        return '';
    }
};

// Helper function to validate phone number
const validatePhoneNumber = (phone: string): boolean => {
    if (!phone) return true; // Empty is valid (optional field)
    // Allow only digits, spaces, hyphens, parentheses, and plus sign
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return /^\+?\d{10,15}$/.test(cleanPhone);
};

// Helper function to check if phone input contains only valid characters
const isValidPhoneInput = (phone: string): boolean => {
    if (!phone) return true;
    // Allow digits, spaces, hyphens, parentheses, and plus sign
    return /^[\d\s\-\(\)\+]*$/.test(phone);
};

export default function PersonalInformations({ profile, onChange, onReload }: PersonalInformationsProps) {
    // Initialize formData with profile values
    const [formData, setFormData] = useState({
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email,
        birthday: formatDateForInput(profile.birthday), // Format birthday for date input
        phone: profile.phone,
        gender: profile.gender,
    });
    const [isSaveDisabled, setIsSaveDisabled] = useState(true);
    const [saving, setSaving] = useState(false);

    // Sync formData with profile prop changes
    useEffect(() => {
        setFormData({
            firstName: profile.firstName,
            lastName: profile.lastName,
            email: profile.email,
            birthday: formatDateForInput(profile.birthday), // Format birthday for date input
            phone: profile.phone,
            gender: profile.gender,
        });
        console.log('Profile prop received:', profile);
        console.log('FormData updated to:', {
            firstName: profile.firstName,
            lastName: profile.lastName,
            email: profile.email,
            birthday: formatDateForInput(profile.birthday),
            phone: profile.phone,
            gender: profile.gender,
        });
    }, [profile]);

    // Track changes to enable/disable Save button
    useEffect(() => {
        const hasChanges = Object.entries(formData).some(([field, value]) => {
            // Special handling for birthday comparison
            if (field === 'birthday') {
                const originalFormatted = formatDateForInput(profile.birthday);
                return profile.editableFields[field as keyof typeof profile.editableFields] &&
                    value !== originalFormatted;
            }
            return (
                profile.editableFields[field as keyof typeof profile.editableFields] &&
                value !== profile[field as keyof typeof profile]
            );
        });
        setIsSaveDisabled(!hasChanges);
    }, [formData, profile]);

    const handleInputChange = (field: string, value: string) => {
        if (!profile.editableFields[field as keyof typeof profile.editableFields]) {
            toast.error(`Cannot edit ${fieldLabels[field]}.`);
            return;
        }

        // Handle phone number validation
        if (field === 'phone') {
            // First check if input contains valid characters
            if (!isValidPhoneInput(value)) {
                toast.error('Phone number can only contain digits, spaces, hyphens, parentheses, and plus sign.');
                return;
            }
            // Only validate format if the field is not empty and user seems to be done typing
            // We'll validate the complete format on save instead of during typing
        }

        // Birthday validation
        if (field === 'birthday' && value && new Date(value) > new Date()) {
            toast.error('Birthday cannot be in the future.');
            return;
        }

        setFormData({ ...formData, [field]: value });
        onChange(field, value);
    };

    const handleSave = async () => {
        if (isSaveDisabled) {
            toast('No changes to save.');
            return;
        }

        // Validate phone number format before saving
        if (formData.phone && !validatePhoneNumber(formData.phone)) {
            toast.error('Please enter a valid phone number (10-15 digits).');
            return;
        }

        setSaving(true);
        try {
            const updateData: { [key: string]: string } = {};
            Object.entries(formData).forEach(([field, value]) => {
                let hasChanged = false;

                if (field === 'birthday') {
                    // Special handling for birthday comparison
                    const originalFormatted = formatDateForInput(profile.birthday);
                    hasChanged = profile.editableFields[field as keyof typeof profile.editableFields] &&
                        value !== originalFormatted;
                } else {
                    hasChanged = profile.editableFields[field as keyof typeof profile.editableFields] &&
                        value !== profile[field as keyof typeof profile];
                }

                if (hasChanged) {
                    updateData[field] = value;
                }
            });

            // Map formData to UpdateUserRequest
            const requestData: UpdateUserRequest = {
                firstName: updateData.firstName,
                lastName: updateData.lastName,
                dob: updateData.birthday,
                contact: updateData.phone,
                gender: updateData.gender,
            };

            // Remove undefined fields
            Object.keys(requestData).forEach((key) =>
                requestData[key as keyof UpdateUserRequest] === undefined &&
                delete requestData[key as keyof UpdateUserRequest]
            );

            if (Object.keys(requestData).length > 0) {
                await updateUserDetails(requestData);
                toast.success('Changes saved successfully.');
                onReload();
            } else {
                toast('No changes to save.');
            }
        } catch (error) {
            console.error('Failed to update user details:', error);
            toast.error('Failed to save changes.');
        } finally {
            setSaving(false);
        }
    };

    const fieldLabels = {
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email',
        birthday: 'Birthday',
        phone: 'Phone Number',
        gender: 'Gender',
    };

    return (
        <div>
            <div className="grid grid-cols-1 border-b pb-10 sm:grid-cols-2 gap-4">
                {Object.entries(formData).map(([key, value]) => (
                    <div className="flex flex-col" key={key}>
                        <label className="text-sm font-medium mb-1">{fieldLabels[key]}</label>
                        <div className="flex items-center border rounded px-2">
                            {key === 'gender' ? (
                                <select
                                    className="w-full py-2 outline-none bg-transparent"
                                    value={value || ''}
                                    disabled={!profile.editableFields[key as keyof typeof profile.editableFields]}
                                    onChange={(e) => handleInputChange(key, e.target.value)}
                                    aria-label={fieldLabels[key]}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            ) : (
                                <input
                                    type={key === 'birthday' ? 'date' : key === 'phone' ? 'tel' : 'text'}
                                    className="w-full py-2 outline-none bg-transparent"
                                    value={value || ''}
                                    readOnly={!profile.editableFields[key as keyof typeof profile.editableFields]}
                                    onChange={(e) => handleInputChange(key, e.target.value)}
                                    aria-label={fieldLabels[key]}
                                    placeholder={key === 'phone' ? 'e.g. +1 234 567 8900 or 1234567890' : ''}
                                />
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {/* Action Buttons */}
            <div className="flex justify-end gap-2 mt-4">
                <button
                    className={`px-4 py-2 text-sm text-white rounded ${
                        isSaveDisabled || saving
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-teal-500 hover:bg-teal-700'
                    }`}
                    onClick={handleSave}
                    disabled={isSaveDisabled || saving}
                >
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </div>
    );
}