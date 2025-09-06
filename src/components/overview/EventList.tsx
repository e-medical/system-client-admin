import { useState, useEffect } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    Legend,
} from 'recharts';

// Define the shape of the data
interface EventData {
    name: string;
    revenue: number;
}

const EventList = ({ monthlyRevenue }: { monthlyRevenue: { month: string; revenue: number }[] }) => {
    const [data, setData] = useState<EventData[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            // Transform monthlyRevenue into EventData format
            const transformedData = monthlyRevenue.map(item => ({
                name: item.month.substring(0, 3), // Use first 3 letters (e.g., 'Jan') to match original XAxis
                revenue: item.revenue,
            }));
            setData(transformedData);
        } catch (err) {
            setError('Failed to process revenue data');
            console.error('Error processing revenue data:', err);
        }
    }, [monthlyRevenue]);

    if (error) {
        return (
            <div className="p-6 bg-white rounded shadow-sm">
                <p className="text-red-500">{error}</p>
                <button
                    onClick={() => setError(null)} // Retry by re-processing data
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="p-6 bg-white rounded shadow-sm w-full">
            <div className="flex justify-between items-center mb-4">
                {/* Optional: Add title or controls here if needed */}
            </div>

            <div className="w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Legend />
                        <Bar dataKey="revenue" fill="#3498db" /> {/* Single bar for the selected year */}
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default EventList;