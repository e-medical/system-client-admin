import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import ProfileSection from '../components/profile/ProfileSection.tsx';
import PersonalInformations from '../components/profile/PersonalInformations.tsx';
import CompanyProfile from '../components/profile/CompanyProfile.tsx';
import CompanyInfomation from '../components/profile/CompanyInfomation.tsx';
import { getUserDetails } from '../services/userService.ts';
import { getHospitalById } from '../services/hospitalService.ts';

// Define interfaces (unchanged)
interface ILogo {
    url: string;
    publicId?: string;
    alt?: string;
}

interface User {
    activeStatus: boolean;
    avatarUrl: string;
    createdAt: string;
    emailVerified: boolean;
    firstName: string;
    lastName: string;
    hospital: string; // Hospital ID
    isAccountNonExpired: boolean;
    isAccountNonLocked: boolean;
    isCredentialsNonExpired: boolean;
    isPlanActive: boolean;
    lastLogin: string;
    dob: string;
    contact: string;
    gender: string;
    roles: string[];
    twoFactorEnabled: boolean;
    updatedAt: string;
    userEmail: string;
    _id: string;
}

interface Hospital {
    accountType: string;
    addOnRequests: any[];
    address: string;
    adminContact: string;
    adminEmail: string;
    adminName: string;
    applicationUserId: {
        firstName: string;
        lastName: string;
        roles: string[];
        userEmail: string;
        _id: string;
    };
    businessName: string;
    createdAt: string;
    disabled: boolean;
    hospitalType: string;
    pricingPlan: {
        activeSystems: { isActive: boolean; system: string }[];
        addOns: any[];
        basePrice: number;
        billingType: string;
        paymentSlip: { key: string; url: string };
        paymentType: string;
        planId: {
            name: string;
            staticFeatures: string[];
            subFeatures: string[];
            _id: string;
        };
    };
    propertyId: string;
    status: boolean;
    updatedAt: string;
    _id: string;
    logo?: ILogo;
}

export default function Setting() {
    const [userDetails, setUserDetails] = useState<User | null>(null);
    const [hospitalDetails, setHospitalDetails] = useState<Hospital | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (field: string, value: string) => {
        console.log(`Field ${field} updated to: ${value}`);
    };

    const reloadData = async () => {
        setLoading(true);
        setError(null);
        const currentUserString = Cookies.get('currentUser');
        let hospitalId = '';
        if (currentUserString) {
            try {
                const currentUser = JSON.parse(currentUserString);
                hospitalId = currentUser?.hospital?._id || '';
                console.log('currentUser', currentUser);
                console.log('hospitalId', hospitalId);
            } catch (error) {
                console.error('Failed to parse currentUser cookie:', error);
                setError('Failed to load user data. Please try again.');
            }
        }

        try {
            const userResponse: any = await getUserDetails();
            setUserDetails(userResponse.data);
            console.log('User Details:', userResponse.data);
        } catch (error) {
            console.error('Failed to fetch user details:', error);
            setError('Failed to fetch user details. Please try again.');
        }

        if (hospitalId) {
            try {
                const hospitalResponse: any = await getHospitalById(hospitalId);
                setHospitalDetails(hospitalResponse.data);
                console.log('Hospital Details:', hospitalResponse.data);
            } catch (error) {
                console.error('Failed to fetch hospital details:', error);
                setError('Failed to fetch hospital details. Please try again.');
            }
        } else {
            console.log('No hospitalId found, skipping getHospitalById call');
        }
        setLoading(false);
    };

    useEffect(() => {
        reloadData();
    }, []);

    if (loading) {
        return <div className="text-center p-4">Loading...</div>;
    }

    if (error) {
        return (
            <div className="text-center p-4 text-red-500">
                {error}
                <button
                    className="ml-4 px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-700"
                    onClick={reloadData}
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto p-4 bg-white rounded-lg shadow">
            {/* Profile Section */}
            <div className="pb-4 mb-4">
                <h3 className="text-xl font-roboto text-lg mb-2">Profile</h3>
                <p className="text-sm text-gray-500 mb-4">
                    View and edit your personal profile information, including your name and Profile Picture.
                </p>
                <ProfileSection
                    avatarUrl={userDetails?.avatarUrl || '/assets/avatar-sample.png'}
                    userId={userDetails?._id || ''}
                    onReload={reloadData}
                />
            </div>

            {/* Personal Info */}
            <div>
                <h3 className="text-md font-roboto text-lg mb-2">Personal Information</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Manage your information details, including email address, date of birth, mobile number, gender.
                </p>
                <PersonalInformations
                    profile={{
                        firstName: userDetails?.firstName || '',
                        lastName: userDetails?.lastName || '',
                        email: userDetails?.userEmail || '',
                        birthday: userDetails?.dob || '',
                        phone: userDetails?.contact || '',
                        gender: userDetails?.gender || '',
                        editableFields: {
                            firstName: true,
                            lastName: true,
                            email: false,
                            birthday: true,
                            phone: true,
                            gender: true,
                        },
                    }}
                    onChange={handleChange}
                    onReload={reloadData}
                />
            </div>

            {/* Organization Profile */}
            <div className="pt-6 pb-6 mb-4">
                <h3 className="text-xl font-roboto text-lg mb-2">Organization Profile</h3>
                <p className="text-sm text-gray-500 mb-4">
                    View and edit your organization profile information, including organization name and Profile Picture.
                </p>
                <CompanyProfile
                    logo={hospitalDetails?.logo || { url: '/assets/avatar-sample.png' }}
                    hospitalId={hospitalDetails?._id || ''}
                    onReload={reloadData}
                />
            </div>

            {/* Organization Info */}
            <div>
                <h3 className="text-md font-roboto text-lg mb-2">Organization Information</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Manage your information details
                </p>
                <CompanyInfomation
                    hospitalDetails={{
                        businessName: hospitalDetails?.businessName || 'E-medi Health',
                        adminEmail: hospitalDetails?.adminEmail || 'emedihealth@gmail.com',
                        adminContact: hospitalDetails?.adminContact || '0771234567',
                        address: hospitalDetails?.address || 'Galle rd, Panadura',
                        editableFields: {
                            businessName: true,
                            adminEmail: false, // Email typically not editable
                            adminContact: true,
                            address: true,
                        },
                    }}
                    onReload={reloadData}
                />
            </div>
        </div>
    );
}