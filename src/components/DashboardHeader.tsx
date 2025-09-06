import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

// UserData interface reused here as well
interface UserData {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    roles: string[];
    emailVerified: boolean;
}

const DashboardHeader: React.FC = () => {
    const [userData, setUserData] = useState<UserData | null>(null);

    // Get greeting message
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    // Get user data from cookies or localStorage
    const getUserDataFromCookies = (): UserData | null => {
        try {
            const possibleCookieNames = ['userData', 'user', 'currentUser', 'authUser'];

            for (const name of possibleCookieNames) {
                const value = Cookies.get(name);
                if (value) {
                    const decoded = decodeURIComponent(value);
                    return JSON.parse(decoded);
                }
            }

            const fromLocal = localStorage.getItem('user');
            if (fromLocal) return JSON.parse(fromLocal);

            return null;
        } catch (error) {
            console.error('Error reading user info:', error);
            return null;
        }
    };

    useEffect(() => {
        const data = getUserDataFromCookies();
        setUserData(data);
    }, []);

    const greeting = getGreeting();
    const userName = userData?.firstName || 'User';

    return (
        <div className="flex items-center justify-between w-full px-1 py-1">
            {/* Left: Greeting */}
            <div>
                <h1 className="text-[20px] font-semibold">{`${greeting} ${userName}!`}</h1>
                <h3 className="text-sm text-gray-500">
                    Here’s what’s happening with your Dashboard today.
                </h3>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center space-x-3 hidden">
                {[
                    {
                        icon: 'calendar_month',
                        label: 'Last Year',
                    },
                    {
                        icon: 'download',
                        label: 'Export',
                        extraClasses: 'bg-secondary text-white hover:bg-secondary',
                    },
                ].map(({ icon, label, extraClasses = '' }, index) => (
                    <button
                        key={index}
                        className={`flex items-center justify-center gap-1 border px-3.5 py-2.5 text-sm transition ${extraClasses} ${
            !extraClasses && 'bg-white hover:bg-gray-100'
        }`}
            >
            <span className="material-symbols-outlined text-[18px]">{icon}</span>
            {label}
            <span className="material-symbols-outlined text-[18px]">keyboard_arrow_down</span>
        </button>
    ))}
</div>
        </div>
    );
};

export default DashboardHeader;
