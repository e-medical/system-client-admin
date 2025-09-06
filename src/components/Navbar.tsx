import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import UserProfilePopup from './UserProfilePopup';
import { getUserDetails } from '../services/userService.ts';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store/store';
import { resetUserReload } from '../store/userSlice';
import Cookies from 'js-cookie';

interface User {
    activeStatus: boolean;
    avatarUrl: string;
    createdAt: string;
    emailVerified: boolean;
    firstName: string;
    lastName: string;
    hospital: string;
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

const formatPageTitle = (path: string) => {
    const cleaned = path.replace('/', '');
    if (!cleaned) return 'Dashboard';
    return cleaned
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
        .replace(/^\w/, (c) => c.toUpperCase());
};

const Navbar: React.FC = () => {
    const location = useLocation();
    const pageTitle = formatPageTitle(location.pathname);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [userDetails, setUserDetails] = useState<User | null>(null);

    const shouldReloadUser = useSelector((state: RootState) => state.user.shouldReloadUser);
    const dispatch = useDispatch<AppDispatch>();

    const fetchUserDetails = async () => {
        try {
            const userResponse: any = await getUserDetails();
            setUserDetails(userResponse.data);
        } catch (error) {
            console.error('Failed to fetch user details:', error);
        }
    };

    useEffect(() => {
        fetchUserDetails();
    }, []);

    useEffect(() => {
        if (shouldReloadUser) {
            fetchUserDetails();
            dispatch(resetUserReload());
        }
    }, [shouldReloadUser, dispatch]);

    const currentUser = userDetails
        ? {
            name: `${userDetails.firstName} ${userDetails.lastName}`,
            id: userDetails._id,
            email: userDetails.userEmail,
            avatarUrl: userDetails.avatarUrl || '/assets/avatar-sample.png',
            roles: userDetails.roles?.join(', ') || '',
        }
        : {
            name: 'User Name',
            id: 'User ID',
            email: 'user@example.com',
            avatarUrl: '/assets/avatar-sample.png',
            roles: '',
        };

    const handleMouseEnter = () => setIsPopupOpen(true);
    const handleMouseLeave = () => setIsPopupOpen(false);

    const handleSettingsClick = () => {
        console.log('Settings clicked!');
        window.location.href = '/setting';
    };

    const handleLogoutClick = () => {
        console.log('Logging out...');
        Cookies.remove('authToken'); // ✅ Remove the token
        window.location.href = '/verifying'; // ✅ Redirect to login page
    };

    return (
        <div className="px-3 sm:px-5 md:px-8 py-2 sticky top-0 z-40 bg-white shadow-sm w-full">
            <div className="flex flex-wrap justify-between items-center gap-3">
                <p className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
                    Pages / <span className="font-medium text-gray-700">{pageTitle}</span>
                </p>

                <div className="flex items-center space-x-3">
                    <div
                        className="relative flex items-center space-x-2 cursor-pointer p-1 rounded-md transition duration-200 hover:bg-gray-100"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    >
                        <img
                            src={currentUser.avatarUrl}
                            alt="Avatar"
                            className="w-9 h-9 rounded-full"
                            onError={(e) => {
                                e.currentTarget.src = '/assets/avatar-sample.png';
                            }}
                        />
                        <div className="text-xs hidden sm:block leading-tight">
                            <p className="font-semibold text-gray-800">{currentUser.name}</p>
                            <p className="text-gray-500">{currentUser.email}</p>
                        </div>

                        {isPopupOpen && (
                            <div className="absolute top-full right-0 mt-2 z-50">
                                <UserProfilePopup
                                    isOpen={isPopupOpen}
                                    onClose={handleMouseLeave}
                                    onSettingsClick={handleSettingsClick}
                                    onLogoutClick={handleLogoutClick}
                                    avatarUrl={currentUser.avatarUrl}
                                    userName={currentUser.name}
                                    userEmail={currentUser.email}
                                />
                            </div>
                        )}
                    </div>

                    <div className="relative cursor-pointer">
                        <NavLink to="/notification" className="relative flex items-center">
                            {/* Notification icon can be placed here */}
                        </NavLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
