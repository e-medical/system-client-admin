import { useState, useEffect } from 'react';
import type { InitialHookStatus } from '@react-buddy/ide-toolbox';

export const useInitial: () => InitialHookStatus = () => {
    const [status, setStatus] = useState<InitialHookStatus>({
        loading: false,
        error: false,
    });

    useEffect(() => {
        // Example async operation (e.g., mock API call)
        const fetchData = async () => {
            setStatus({ loading: true, error: false });
            try {
                // Simulate an async operation (e.g., fetching data)
                await new Promise((resolve) => setTimeout(resolve, 1000));
                setStatus({ loading: false, error: false });
            } catch (error) {
                console.error('Error fetching data:', error); // or handle it differently
                setStatus({ loading: false, error: true });
            }
        };

        fetchData();
    }, []);

    return status;
};