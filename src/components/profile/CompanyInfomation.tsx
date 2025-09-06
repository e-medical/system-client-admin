import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { updateHospitalDetails, type UpdateHospitalDetailsRequest } from '../../services/hospitalService.ts';

// Define the shape of the props
interface HospitalDetails {
    businessName: string;
    adminEmail: string;
    adminContact: string;
    address: string;
    editableFields: {
        businessName: boolean;
        adminEmail: boolean;
        adminContact: boolean;
        address: boolean;
    };
}

interface CompanyInfomationProps {
    hospitalDetails: HospitalDetails;
    onReload: () => void;
}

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

// Helper function to validate email format
const validateEmail = (email: string): boolean => {
    if (!email) return true; // Empty is valid (optional field)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export default function CompanyInfomation({ hospitalDetails, onReload }: CompanyInfomationProps) {
    const [formData, setFormData] = useState({
        businessName: hospitalDetails.businessName,
        adminEmail: hospitalDetails.adminEmail,
        adminContact: hospitalDetails.adminContact,
        address: hospitalDetails.address,
    });
    const [isSaveDisabled, setIsSaveDisabled] = useState(true);
    const [saving, setSaving] = useState(false);

    // Sync formData with hospitalDetails prop changes
    useEffect(() => {
        setFormData({
            businessName: hospitalDetails.businessName,
            adminEmail: hospitalDetails.adminEmail,
            adminContact: hospitalDetails.adminContact,
            address: hospitalDetails.address,
        });
        console.log('HospitalDetails prop received:', hospitalDetails);
        console.log('FormData updated to:', {
            businessName: hospitalDetails.businessName,
            adminEmail: hospitalDetails.adminEmail,
            adminContact: hospitalDetails.adminContact,
            address: hospitalDetails.address,
        });
    }, [hospitalDetails]);

    // Track changes to enable/disable Save button
    useEffect(() => {
        const hasChanges = Object.entries(formData).some(([field, value]) => {
            return (
                hospitalDetails.editableFields[field as keyof typeof hospitalDetails.editableFields] &&
                value !== hospitalDetails[field as keyof typeof hospitalDetails]
            );
        });
        setIsSaveDisabled(!hasChanges);
    }, [formData, hospitalDetails]);

    const handleInputChange = (field: keyof typeof formData, value: string) => {
        if (!hospitalDetails.editableFields[field as keyof typeof hospitalDetails.editableFields]) {
            toast.error(`Cannot edit ${fieldLabels[field]}.`);
            return;
        }

        // Handle phone number validation
        if (field === 'adminContact') {
            // First check if input contains valid characters
            if (!isValidPhoneInput(value)) {
                toast.error('Phone number can only contain digits, spaces, hyphens, parentheses, and plus sign.');
                return;
            }
            // Only validate format on save instead of during typing
        }

        // Business name validation - only show error if field is not empty and too short
        if (field === 'businessName' && value.trim() && value.trim().length < 2) {
            toast.error('Business name must be at least 2 characters long.');
            return;
        }

        // Address validation - only show error if field is not empty and too short
        if (field === 'address' && value.trim() && value.trim().length < 5) {
            toast.error('Address must be at least 5 characters long.');
            return;
        }

        setFormData({ ...formData, [field]: value });
    };

    const handleSave = async () => {
        if (isSaveDisabled) {
            toast('No changes to save.');
            return;
        }

        // Validate fields before saving
        if (formData.adminContact && !validatePhoneNumber(formData.adminContact)) {
            toast.error('Please enter a valid phone number (10-15 digits).');
            return;
        }

        if (formData.adminEmail && !validateEmail(formData.adminEmail)) {
            toast.error('Please enter a valid email address.');
            return;
        }

        if (formData.businessName && formData.businessName.trim().length < 2) {
            toast.error('Business name must be at least 2 characters long.');
            return;
        }

        if (formData.address && formData.address.trim().length < 5) {
            toast.error('Address must be at least 5 characters long.');
            return;
        }

        setSaving(true);
        try {
            const updateData: { [key: string]: string } = {};
            Object.entries(formData).forEach(([field, value]) => {
                if (
                    hospitalDetails.editableFields[field as keyof typeof hospitalDetails.editableFields] &&
                    value !== hospitalDetails[field as keyof typeof hospitalDetails]
                ) {
                    updateData[field] = value;
                }
            });

            // Map formData to UpdateHospitalDetailsRequest
            const requestData: UpdateHospitalDetailsRequest = {
                businessName: updateData.businessName,
                adminContact: updateData.adminContact,
                address: updateData.address,
            };

            // Remove undefined fields
            Object.keys(requestData).forEach((key) =>
                requestData[key as keyof UpdateHospitalDetailsRequest] === undefined &&
                delete requestData[key as keyof UpdateHospitalDetailsRequest]
            );

            if (Object.keys(requestData).length > 0) {
                await updateHospitalDetails(requestData);
                toast.success('Changes saved successfully.');
                onReload();
            } else {
                toast('No changes to save.');
            }
        } catch (error) {
            console.error('Failed to update hospital details:', error);
            toast.error('Failed to save changes.');
        } finally {
            setSaving(false);
        }
    };

    const fieldLabels: Record<keyof typeof formData, string> = {
        businessName: 'Business Name',
        adminEmail: 'Admin Email',
        adminContact: 'Admin Contact',
        address: 'Address',
    };

    return (
        <div>
            <div className="grid grid-cols-1 border-b pb-10 sm:grid-cols-2 gap-4">
                {Object.entries(formData).map(([key, value]) => (
                    <div className="flex flex-col" key={key}>
                        <label className="text-sm font-medium mb-1">{fieldLabels[key as keyof typeof formData]}</label>
                        <div className="flex items-center border rounded px-2">
                            <input
                                type={key === 'adminEmail' ? 'email' : key === 'adminContact' ? 'tel' : 'text'}
                                className="w-full py-2 outline-none bg-transparent"
                                value={value}
                                readOnly={!hospitalDetails.editableFields[key as keyof typeof hospitalDetails.editableFields]}
                                onChange={(e) => handleInputChange(key as keyof typeof formData, e.target.value)}
                                aria-label={fieldLabels[key as keyof typeof formData]}
                                placeholder={
                                    key === 'adminContact'
                                        ? 'e.g. +1 234 567 8900 or 1234567890'
                                        : key === 'adminEmail'
                                            ? 'e.g. admin@hospital.com'
                                            : key === 'businessName'
                                                ? 'e.g. ABC Hospital'
                                                : key === 'address'
                                                    ? 'e.g. 123 Main St, City, State'
                                                    : ''
                                }
                            />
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