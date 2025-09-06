import EventList from './EventList.tsx';
import { useState, useEffect, useRef } from 'react';
import { getMonthlyRevenueByYear } from '../../services/hospitalService.ts'; // Adjust path

const EventsOverview = () => {
    const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear()); // Current year as default
    const [monthlyRevenue, setMonthlyRevenue] = useState<any[]>([]);
    const selectRef = useRef<HTMLSelectElement>(null);

    // Generate array of years (current year ± 10 years)
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 21 }, (_, i) => currentYear - 10 + i);

    useEffect(() => {
        const fetchRevenue = async () => {
            try {
                const response = await getMonthlyRevenueByYear(selectedYear);
                setMonthlyRevenue(response || []);
                console.log('rev data', response);
            } catch (error) {
                console.error('Error fetching revenue data:', error);
            }
        };
        fetchRevenue();
    }, [selectedYear]);

    const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const year = parseInt(e.target.value);
        console.log('Selected Year:', year);
        setSelectedYear(year);

        // Close the dropdown by setting size back to 1 and blur
        setTimeout(() => {
            if (selectRef.current) {
                selectRef.current.size = 1;
                selectRef.current.blur();
            }
        }, 100);
    };

    const handleSelectFocus = (e: React.FocusEvent<HTMLSelectElement>) => {
        (e.target as HTMLSelectElement).size = 5;
    };

    const handleSelectBlur = (e: React.FocusEvent<HTMLSelectElement>) => {
        (e.target as HTMLSelectElement).size = 1;
    };

    const handleSelectClick = (e: React.MouseEvent<HTMLSelectElement>) => {
        const target = e.target as HTMLSelectElement;
        if (target.size === 1) {
            target.size = 5;
        }
    };

    return (
        <div className="relative p-2 bg-white">
            {/* Top-right year picker */}
            <div className="absolute top-2 right-2 z-10">
                <div className="relative">
                    <select
                        ref={selectRef}
                        value={selectedYear}
                        onChange={handleYearChange}
                        onFocus={handleSelectFocus}
                        onBlur={handleSelectBlur}
                        onClick={handleSelectClick}
                        className="appearance-none border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-8 cursor-pointer"
                        style={{
                            MozAppearance: 'none',
                            WebkitAppearance: 'none',
                        }}
                    >
                        {years.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>

                    {/* Dropdown arrow */}
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                        <svg
                            className="w-4 h-4 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Content Block: Title + Scrollable List */}
            <div className="mr-24 w-[90%] h-[500px]">
                <h2 className="text-[20px] font-semibold mb-3">Revenue Overview</h2>
                <div
                    className="max-h-72 overflow-y-auto border-red-600 pr-1 mt-2 scrollbar-thin scrollbar-track-gray-100 min-h-[450px]"
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: 'transparent transparent'
                    }} // Hide thumb, keep track
                >
                    <EventList monthlyRevenue={monthlyRevenue}/> {/* Pass revenue data */}
                </div>
            </div>
        </div>
    );
};

export default EventsOverview;