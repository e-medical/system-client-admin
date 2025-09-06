
import DashboardHeader from "../components/DashboardHeader.tsx";
import EventManagement from "../components/events/EventManagement.tsx";


const Events = () => {
    return (
        <div className="flex flex-col space-y-2">
            <div className="font-bold font-sans text-2xl text-gray-500">Events</div>
            {/* Header */}
            <DashboardHeader />

            <div className="p-1 mt-[-20px]">
                <EventManagement />
            </div>
        </div>
    );
};

export default Events;
