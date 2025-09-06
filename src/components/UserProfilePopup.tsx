import React from 'react';

// Define props for the UserProfilePopup component
interface UserProfilePopupProps {
    isOpen: boolean; // Controls if the popup is visible
    onClose: () => void; // Function to call when the popup should close
    onSettingsClick: () => void;
    onLogoutClick: ( ) => void;
    avatarUrl: string; // Add avatarUrl prop for the user's profile picture
    userName: string; // Pass full name directly
    userEmail: string; // Pass email directly
}

const UserProfilePopup: React.FC<UserProfilePopupProps> = ({
                                                               isOpen,
                                                               onClose,
                                                               onSettingsClick,
                                                               onLogoutClick,
                                                               avatarUrl,
                                                               userName,
                                                               userEmail,

                                                           }) => {
    // If the popup is not open, don't render anything
    if (!isOpen) {
        return null;
    }

    // Handle clicks outside the modal to close it
    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 bg-gray-600 bg-opacity-0 flex justify-end items-start z-50 p-4"
            onClick={handleOverlayClick}
        >
            <div
                className="bg-white rounded-lg shadow-xl w-full max-w-xs mt-16 mr-4 transform transition-transform duration-300 ease-out scale-100 opacity-100"
                onClick={(e) => e.stopPropagation()}
            >
                {/* User Info Section */}
                <div className="flex items-center p-4 border-b border-gray-200">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                        <img
                            src={avatarUrl}
                            alt="User Avatar"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.currentTarget.src = '/assets/avatar-sample.png';
                            }}
                        />
                    </div>
                    <div className="ml-4 flex-1 min-w-0">
                        <p className="text-lg font-semibold text-gray-800 truncate">{userName}</p>
                        {userEmail && (
                            <p className="text-xs text-gray-400 truncate">{userEmail}</p>
                        )}
                        {/*{userRoles && (*/}
                        {/*    <p className="text-xs text-blue-600 font-medium mt-1">{userRoles}</p>*/}
                        {/*)}*/}
                    </div>
                </div>

                {/* Menu Items */}
                <div className="p-2">
                    <button
                        onClick={() => {
                            onSettingsClick();
                            onClose();
                        }}
                        className="w-full flex items-center p-3 rounded-md text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6 mr-3 text-teal-600"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.004c.55 0 1.02.398 1.11.94l.17.992c.088.51.48.932.99.992l.992.17c.542.09.94.56.94 1.11v1.004c0 .55-.398 1.02-.94 1.11l-.992.17c-.51.088-.932.48-.992.99l-.17.992c-.09.542-.56.94-1.11.94h-1.004c-.55 0-1.02-.398-1.11-.94l-.17-.992c-.088-.51-.48-.932-.99-.992l-.992-.17c-.542-.09-.94-.56-.94-1.11V12.04c0-.55.398-1.02.94-1.11l.992-.17c.51-.088.932-.48.992-.99l.17-.992z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M18 12a6 6 0 11-12 0 6 6 0 0112 0z"
                            />
                        </svg>
                        Settings
                    </button>

                    <button
                        onClick={() => {
                            onLogoutClick();
                            onClose();
                        }}
                        className="w-full flex items-center p-3 rounded-md text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 mt-1"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6 mr-3 text-gray-600"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
                            />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserProfilePopup;