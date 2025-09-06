// src/routes/ProtectedRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { checkAccountApproval } from "../../services/hospitalService.ts";

const ProtectedRoute = () => {
    const token = Cookies.get("authToken");
    const savedUser = Cookies.get("currentUser");
    const [approval, setApproval] = useState<boolean | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const pricingPlanURL = import.meta.env.VITE_LANDING_PRICING_PLAN;


    useEffect(() => {
        const fetchApprovalStatus = async (): Promise<void> => {
            try {
                setIsLoading(true);
                const response = await checkAccountApproval();
                console.log('checkAccountApproval response:', response);

                const approvalStatus = response?.approval === true;
                setApproval(approvalStatus);
                Cookies.set("userApproval", String(approvalStatus));
            } catch (error) {
                console.error('Failed to check account approval:', error);
                setApproval(false);
                Cookies.set("userApproval", "false");
            } finally {
                setIsLoading(false);
            }
        };

        // Only fetch if we have a token
        if (token) {

            if (savedUser) {
                const loggedUser : any = JSON.parse(savedUser);

                if(!loggedUser.isPlanActive){
                    window.location.href = `${pricingPlanURL}#/home/process/emedilk/pricing&plans`;
                }else {
                    fetchApprovalStatus();
                }
            }

        } else {
            setIsLoading(false);
            setApproval(false);
        }
    }, [token,savedUser,pricingPlanURL]);



    // Show loading state while checking approval
    if (isLoading) {
        return <div>Loading...</div>; // You can replace this with a proper loading component
    }

    let isAuthenticated = false;

    try {
        const currentUser = savedUser ? JSON.parse(savedUser) : null;
        isAuthenticated =
            !!token &&
            approval === true &&
            currentUser?.isPlanActive === true;
    } catch (error) {
        console.error("Error parsing currentUser cookie:", error);
        isAuthenticated = false;
    }

    return isAuthenticated ? <Outlet /> : <Navigate to="/verifying" replace />;
};

export default ProtectedRoute;