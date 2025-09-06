import { NavLink } from "react-router-dom";

const tabs = [
    { name: "Doctors", path: "/user/doctors" },
    { name: "Pharmacy", path: "/user/pharmacy" },
    { name: "Front Desk", path: "/user/front-desk" },
    { name: "Admin", path: "/user/admin" },
];

export default function TabbedNavigation() {
    return (
        <div className="bg-white border-b">
            <div className="flex space-x-8 px-6 py-4">
                {tabs.map((tab) => (
                    <NavLink
                        key={tab.name}
                        to={tab.path}
                        className={({ isActive }) =>
                            `text-sm font-medium pb-2 border-b-2 transition-all ${
                                isActive
                                    ? "border-[#4AA7AC] text-[#4AA7AC]"
                                    : "border-transparent text-gray-600 hover:text-[#4AA7AC] hover:border-[#4AA7AC]"}`
                        }
                    >
                        {tab.name}
                    </NavLink>
                ))}
            </div>
        </div>
    );
}
