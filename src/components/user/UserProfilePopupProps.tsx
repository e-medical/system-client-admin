// components/UserProfilePopup.tsx
import { Settings, LogOut } from "lucide-react";
import avatar from "../../../public/assets/avatar.jpg"; // Adjust the path if needed

const UserProfilePopup = () => {
    const handleSettingsClick = () => {
        console.log("Settings clicked");
        // navigate or do something
    };

    const handleLogoutClick = () => {
        console.log("Logout clicked");
        // perform logout logic
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg w-64 p-4 space-y-4 z-50">
            <div className="flex items-center space-x-3">
                <img
                    src={avatar}
                    alt="Profile"
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                    <p className="font-semibold">Hanska Rathnayaka</p>
                    <p className="text-gray-500 text-xs">hanska@gmail.com</p>
                </div>
            </div>

            <hr className="border-gray-200" />

            <button
                onClick={handleSettingsClick}
                className="flex items-center space-x-2 w-full px-2 py-2 rounded-xl hover:bg-gray-100"
            >
                <Settings size={16} className="text-gray-600" />
                <span>Settings</span>
            </button>

            <button
                onClick={handleLogoutClick}
                className="flex items-center space-x-2 w-full px-2 py-2 rounded-xl hover:bg-gray-100"
            >
                <LogOut size={16} className="text-gray-700" />
                <span>Logout</span>
            </button>
        </div>
    );
};

export default UserProfilePopup;
