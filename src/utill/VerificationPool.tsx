import {useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {getCurrentUser} from "../services/authService.ts";
import Cookies from "js-cookie";
import {checkAccountApproval} from "../services/hospitalService.ts";
// import type { AccountApprovalResponse } from "../services/hospitalService.ts";

const VerificationPool = () => {
    const navigate = useNavigate();
    const pricingPlanURL = import.meta.env.VITE_LANDING_PRICING_PLAN;
    const authURL = import.meta.env.VITE_AUTH_URL;
    const waitingPage = import.meta.env.VITE_APPROVAL_URL;

    useEffect(() => {
        const token = Cookies.get("authToken");
        const userData = Cookies.get("userData");

        // Remove current user data
        Cookies.remove('currentUser',{path: '/', domain: window.location.protocol === 'https:' ? '.emedi.lk' : ''});

        if (!token || !userData) {
            Cookies.set('currentApp', 'CLIENT_ADMIN',{
                path: '/',
                domain: window.location.protocol === 'https:' ? '.emedi.lk' : '',
                secure: window.location.protocol === 'https:',
                sameSite: window.location.protocol === 'https:' ? 'None':"Lax",
                expires:90
            });
            window.location.href = authURL;
            return;
        }

        const fetchApprovalStatus = async (): Promise<boolean | undefined> => {
            try {
                const response = await checkAccountApproval();
                console.log('checkAccountApproval response:', response);
                Cookies.set("userApproval", String(response?.approval),{
                    path: '/',
                    domain: window.location.protocol === 'https:' ? '.emedi.lk' : '',
                    secure: window.location.protocol === 'https:',
                    sameSite: window.location.protocol === 'https:' ? 'None':"Lax",
                    expires:90
                });
                return response?.approval;
            } catch (error) {
                console.error('Failed to check account approval:', error);
                return undefined;
            }
        };

        const fetchUserAndRedirect = async (approvalStatus: boolean | undefined) => {
            try {
                const res = await getCurrentUser();
                console.log('getCurrentUser response:', res);

                if (res?.user) {
                    const userString = JSON.stringify(res.user);

                    // Set cookie with proper options
                    Cookies.set("currentUser", userString, {
                        path: '/',
                        domain: window.location.protocol === 'https:' ? '.emedi.lk' : '',
                        secure: window.location.protocol === 'https:',
                        sameSite: window.location.protocol === 'https:' ? 'None':"Lax",
                        expires:90
                    });

                    // Small delay to ensure cookie is set
                    setTimeout(() => {
                        const savedUser = Cookies.get("currentUser");

                        if (savedUser) {
                            try {
                                const currentUser = JSON.parse(savedUser);
                                if (currentUser.isPlanActive) {
                                    if (approvalStatus === true) {
                                        console.log("User approved. Redirecting to dashboard...");
                                        navigate("/dashboard");
                                    } else if (approvalStatus === false) {
                                        console.log('Account not approved. Redirecting to waiting page...');
                                        window.location.href = `${waitingPage}#/home/process/emedilk/approvelpending`;
                                    } else {
                                        // approvalStatus is undefined (error occurred)
                                        console.log('Could not determine approval status. Redirecting to dashboard...');
                                        navigate("/dashboard");
                                    }
                                } else {
                                    console.log('Plan not active. Redirect to pricing plan');
                                    const pricingURL = `${pricingPlanURL}#/home/process/emedilk/pricing&plans`;
                                    setTimeout(()=>{
                                        window.location.href = pricingURL;
                                    },15000)


                                }
                            } catch (parseError) {
                                console.error("Failed to parse user data:", parseError);
                                window.location.href = authURL;
                            }
                        } else {
                            console.error("User cookie save failed. Redirecting to auth.");
                            window.location.href = authURL;
                        }
                    }, 100);
                } else {
                    console.error("No user data received");
                    window.location.href = authURL;
                }
            } catch (error) {
                console.error("Failed to fetch user:", error);
                window.location.href = authURL;
            }
        };

        // Execute functions in correct order
        const initializeVerification = async () => {
            try {

                const userData = Cookies.get("userData");

                if (userData) {
                    const loggedUser : any = await getCurrentUser();

                    if(loggedUser?.user && !loggedUser.user.isPlanActive){
                        window.location.href = `${pricingPlanURL}#/home/process/emedilk/pricing&plans`;
                    }else {
                        // First, check approval status
                        const approvalStatus = await fetchApprovalStatus();
                        console.log('Approval status:', approvalStatus);

                        // Then, fetch user and redirect based on approval status
                        await fetchUserAndRedirect(approvalStatus);
                    }
                }


            } catch (error) {
                console.error('Verification initialization failed:', error);
                window.location.href = authURL;
            }
        };

        initializeVerification();

    }, [navigate, authURL, pricingPlanURL, waitingPage]); // Added waitingPage to dependencies

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <h1 className="text-2xl font-bold text-gray-800">Verifying your access...</h1>
                <p className="text-gray-600 mt-2">Please wait while we authenticate your session.</p>
            </div>
        </div>
    );
};

export default VerificationPool;