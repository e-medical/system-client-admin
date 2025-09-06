import { useState, useEffect } from 'react';
import { Switch } from '@mui/material';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import { getHospitalById, toggleSystemStatus } from '../../services/hospitalService';

export default function ProductsOverview() {
    const [activeSystems, setActiveSystems] = useState<{ system: string; isActive: boolean }[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Get hospital ID from cookie
    const currentUserString = Cookies.get('currentUser');
    let hospitalId = '';
    if (currentUserString) {
        try {
            const currentUser = JSON.parse(currentUserString);
            hospitalId = currentUser?.hospital?._id || '';
            console.log('currentUser:', currentUser);
            console.log('hospitalId:', hospitalId);
        } catch (error) {
            console.error('Failed to parse currentUser cookie:', error);
        }
    }

    // Fetch hospital data
    const fetchHospitalData = async () => {
        if (!hospitalId) {
            console.error('No hospital ID found in cookie');
            setError('No hospital ID found');
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const response = await getHospitalById(hospitalId);
            console.log('Hospital Response:', response);
            const systems = response.data.pricingPlan.activeSystems || [];
            console.log('Active Systems:', systems);
            setActiveSystems(systems);
            console.log('Updated Active Systems State:', systems);
        } catch (err: any) {
            console.error('Error fetching hospital data:', err.message || 'Failed to fetch hospital data');
            setError(err.message || 'Failed to fetch hospital data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHospitalData();
    }, [hospitalId]);

    const toggleSystem = async (systemName: string) => {
        if (!hospitalId) {
            toast.error('No hospital ID found');
            console.error('Toggle Error: No hospital ID found');
            return;
        }

        const system = activeSystems.find((s) => s.system === systemName);
        if (!system) {
            toast.error(`System ${systemName} not found`);
            console.error('Toggle Error: System not found:', systemName);
            return;
        }

        const newIsActive = !system.isActive;

        try {
            const response = await toggleSystemStatus({
                hospitalId,
                system: systemName,
                isActive: newIsActive,
            });
            console.log('Toggle Response:', response);

            if (response.success) {
                setActiveSystems((prev) =>
                    prev.map((s) =>
                        s.system === systemName ? { ...s, isActive: newIsActive } : s
                    )
                );
                console.log(`Toggled ${systemName} to ${newIsActive}`);
                toast.success(response.message || `${systemName} ${newIsActive ? 'activated' : 'deactivated'} successfully.`);
            } else {
                toast.error(response.message || `Failed to toggle ${systemName}`);
                console.error('Toggle Error:', response.message || `Failed to toggle ${systemName}`);
            }
        } catch (err: any) {
            toast.error(err?.response?.data?.message || `Failed to toggle ${systemName}`);
            console.error('Error toggling system:', err.message || `Failed to toggle ${systemName}`);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-md font-semibold mb-6">Product Overview</h2>
            {loading ? (
                <div className="text-gray-600">Loading...</div>
            ) : error ? (
                <div className="text-red-600">{error}</div>
            ) : activeSystems.length === 0 ? (
                <div className="text-gray-600">No systems available</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {activeSystems.map((system) => (
                        <div
                            key={system.system}
                            className={`border rounded-lg p-4 ${
                                system.isActive ? 'bg-white' : 'bg-gray-100 opacity-50'
                            }`}
                        >
                            <div className="flex justify-between items-center h-[15vh]">
                                <span className="font-medium">{system.system}</span>
                                <Switch
                                    checked={system.isActive}
                                    onChange={() => toggleSystem(system.system)}
                                    color="success"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}