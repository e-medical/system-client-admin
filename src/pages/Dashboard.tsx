import { useEffect, useState } from "react";
import DashboardHeader from "../components/DashboardHeader.tsx";
import StateCard from "../components/overview/StateCard.tsx";
import EventsOverview from "../components/overview/EventsOverview.tsx";
import UpcomingScheduleCard from "../components/overview/UpcomingSheduleCard.tsx";
import PatientsOverview from "../components/overview/PatientsOverview.tsx";
import { getHospitalMetrics } from "../services/hospitalService.ts";


const Dashboard = () => {
    const [metrics, setMetrics] = useState<any | null>(null);

    useEffect(() => {
        const fetchMetrics = async () => {
            try {
                const data = await getHospitalMetrics();

                if (!data) {
                    console.warn("No data in hospital metrics response");
                    return;
                }


                setMetrics({
                    totalRevenue: data.totalRevenue || 0,
                    totalCompletedAppointments: data.totalCompletedAppointments || 0,
                    totalPatients: data.totalPatients || 0,
                    activeDoctors: data.totalActiveDoctors || 0,
                });
            } catch (error) {
                console.error("Error fetching hospital metrics:", error);
            }
        };

        fetchMetrics();
    }, []);

    return (
        <div className="flex flex-col space-y-2">
            <div className="font-bold font-sans text-2xl text-gray-500">Overview</div>

            {/* Header */}
            <DashboardHeader />

            {/* Row 1: Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-1">
                <StateCard
                    icon="attach_money"
                    label="Total Revenue"
                    value={metrics?.totalRevenue ?? 0}
                    percentage=""
                    tooltipText="Compared to month"
                />
                <StateCard
                    icon="event"
                    label="Total Appointments"
                    value={metrics?.totalCompletedAppointments ?? 0}
                    percentage=""
                    tooltipText="Compared to last week"
                />
                <StateCard
                    icon="clinical_notes"
                    label="Total Patient's"
                    value={metrics?.totalPatients ?? 0}
                    percentage=""
                    tooltipText="Compared to last month"
                />
                <StateCard
                    icon="admin_meds"
                    label="Active Doctor"
                    value={metrics?.activeDoctors ?? 0}
                    percentage=""
                />
            </div>

            {/* Row 2: EventsOverview + UpcomingSchedule */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-1">
                <div className="lg:col-span-3">
                    <div className="h-[500px] border rounded-sm">
                        <EventsOverview />
                    </div>
                </div>

                {/* Right: Upcoming Schedule (1/4 width) */}
                <div className="lg:col-span-1">
                    <div className="h-[500px] overflow-y-auto">
                        <UpcomingScheduleCard />
                    </div>
                </div>
            </div>

            {/* Row 3: Patients Overview */}
            <div className="mt-[-20px]">
                <PatientsOverview />
            </div>
        </div>
    );
};

export default Dashboard;
