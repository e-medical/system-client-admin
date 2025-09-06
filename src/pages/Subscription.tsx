import { Outlet } from "react-router-dom";
import SideTabbedNavigation from "../components/SideTabbedNavigation";

const Subscription = () => {
    return (
        <div className="flex flex-col space-y-2">
            <div className="font-bold font-sans text-2xl text-gray-500">
                Billing Management
            </div>

            <div className= "flex justify-start mb-6 space-x-4 ">
                <SideTabbedNavigation />
            </div>


            <div className="p-4">
                <Outlet />
            </div>
        </div>
    );
};

export default Subscription;
