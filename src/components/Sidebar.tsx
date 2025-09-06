import { NavLink, Link } from 'react-router-dom';
import Tooltip from '@mui/material/Tooltip';
import logo from '../../public/assets/logo.png';

const Sidebar = () => {
    const routes = [
        { path: "/dashboard", icon: "dashboard", label: "Dashboard" },
        { path: "/user", icon: "person", label: "User" },
        // { path: "/appoinments", icon: "calendar_month", label: "Appointments" },
        { path: "/events", icon: "event_available", label: "Events" },
        // { path: "/inventory", icon: "deployed_code_account", label: "Inventory" },
        { path: "/prescription", icon: "prescriptions", label: "Prescriptions" },
        { path: "/product", icon: "inventory_2", label: "Products" },
        { path: "/subscription", icon: "view_timeline", label: "Subscription & Plans" },
        { path: "/delete-request", icon: "delete_sweep", label: "Delete Request" },
        { path: "/setting", icon: "manufacturing", label: "Settings" },
    ];

    return (
        <div className="top-0 left-0 flex flex-col items-center h-screen bg-secondary text-white w-[40px] py-4 overflow-hidden">
            {/* Logo */}
            <div className="flex items-center justify-center h-12 mb-3 mt-[-15px]">
                <Link
                    to="/dashboard"
                    className="focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50 focus:rounded-[2px]"
                >
                    <img src={logo} alt="Logo" className="w-6 h-6 cursor-pointer hover:opacity-80" />
                </Link>
            </div>

            {/* Navigation Links with Tooltip */}
            <div className="flex flex-col space-y-6 text-lg">
                {routes.map(({ path, icon, label }) => (
                    <Tooltip key={path} title={label} placement="right" arrow>
                        <NavLink
                            to={path}
                            className={({ isActive }) =>
                                `p-1 w-full h-6 rounded-sm flex justify-center items-center transition-all duration-300 ${
                                    isActive ? 'bg-gray-700' : ''
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <span
                                    className={`material-symbols-outlined text-[20px] ${
                                        isActive ? 'text-gray-700' : 'text-white'
                                    }`}
                                >
                                    {icon}
                                </span>
                            )}
                        </NavLink>
                    </Tooltip>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
