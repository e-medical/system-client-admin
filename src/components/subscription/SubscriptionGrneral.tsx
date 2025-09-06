import { useState, useEffect } from 'react';
import { Download, Check, AlertCircle } from 'lucide-react';
import SubscriptionCard from './SubscriptionCard';
import { getUserPaymentHistory, getMySubscriptionPlan, renewSubscription, type PlanData, type PaymentType } from '../../services/subscriptionService';
import Cookies from 'js-cookie';
import toast from "react-hot-toast";

const SubscriptionGeneral = () => {
    const [billingHistory, setBillingHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [paymentSlip, setPaymentSlip] = useState<File | null>(null);
    const [renewLoading, setRenewLoading] = useState<boolean>(false);
    const [renewError, setRenewError] = useState<string | null>(null);
    const [renewSuccess, setRenewSuccess] = useState<string | null>(null);
    const [planData, setPlanData] = useState<PlanData | null>(null);

    const currentUserString = Cookies.get('currentUser');
    let userId = '';
    if (currentUserString) {
        try {
            const currentUser = JSON.parse(currentUserString);
            userId = currentUser?.id || '';
            console.log('currentUser', currentUser);
            console.log('userId', userId);
        } catch (error) {
            console.error('Failed to parse currentUser cookie:', error);
        }
    }

    // Fetch payment history and subscription plan
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetch payment history
                const historyResponse = await getUserPaymentHistory(userId);
                console.log('Payment History:', historyResponse);
                const formattedHistory = historyResponse.data.map((item: any, index: number) => ({
                    id: index + 1,
                    invoice: item.subscriptionId || 'SDNCA-A4567899',
                    date: new Date(item.startDate).toLocaleDateString('en-US', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                    }),
                    status: item.paymentStatus,
                    details: {
                        amount: `${item.totalPrice} LKR`,
                        period: `${new Date(item.startDate).toLocaleString('en-US', { month: 'short', year: 'numeric' })} - ${new Date(item.endDate).toLocaleString('en-US', { month: 'short', year: 'numeric' })}`,
                        features: item.addOns?.map((addon: any) => addon.system) || ['Doctor System', 'Front Desk System'],
                    },
                }));
                setBillingHistory(formattedHistory);

                // Fetch subscription plan
                const planResponse = await getMySubscriptionPlan();
                console.log('Subscription Plan:', planResponse);
                setPlanData(planResponse.data);
            } catch (err: any) {
                console.error('Error fetching data:', err.message || 'Failed to fetch data');
                setError(err.message || 'Failed to fetch data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [userId]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            // Validate file type (image or PDF)
            // const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
            const validTypes = ['application/pdf'];
            if (!validTypes.includes(file.type)) {
                setRenewError('Please upload a valid PDF file');
                console.error('Invalid file type:', file.type);
                setPaymentSlip(null);
                return;
            }
        }
        setPaymentSlip(file);
        setRenewError(null);
        setRenewSuccess(null);
        console.log('Selected Payment Slip:', file ? file.name : 'None');
    };

    const handleRenew = async () => {
        if (!planData) {
            setRenewError('Plan data not available');
            console.error('Renew Error: Plan data not available');
            toast.error('Renew Error: Plan data not available');
            return;
        }
        if (!paymentSlip) {
            setRenewError('Please upload a payment slip (PDF)');
            console.error('Renew Error: No payment slip uploaded');
            toast.error('Renew Error: No payment slip uploaded');
            return;
        }
        if (!billingHistory[0]?.invoice) {
            setRenewError('No subscription ID available');
            console.error('Renew Error: No subscription ID available');
            toast.error('Renew Error: No subscription ID available');

            return;
        }

        setRenewLoading(true);
        setRenewError(null);
        setRenewSuccess(null);

        try {
            const renewData = {
                subscriptionId: billingHistory[0].invoice,
                paymentType: 'SLIP' as PaymentType,
                price: planData.basePrice,
                paymentSlip,
            };
            console.log('Renew Request Data:', renewData);
            const response = await renewSubscription(renewData);
            console.log('Renewal Response:', response);
            if (response.success) {
                setRenewSuccess(response.message);
                setPaymentSlip(null); // Reset file input
                console.log('Renew Success:', response.message);
                toast.success(`Renew Success: ${response.message}`);

            } else {
                // setRenewError(response.message || 'Failed to renew subscription');
                console.error('Renew Error:', response.message || 'Failed to renew subscription');
                toast.error(response.message || 'Failed to renew subscription');
            }
        } catch (err: any) {
            console.error('Error renewing subscription:', err.message || 'Failed to renew subscription');
            // setRenewError(err.message || 'Failed to renew subscription');
            toast.error(err.message || 'Failed to renew subscription');
        } finally {
            setRenewLoading(false);
        }
    };

    const downloadPDF = (invoice: string) => {
        const pdfContent = `
INVOICE: ${invoice}
Date: ${new Date().toLocaleDateString()}
Amount: 8000 LKR
Status: Completed

Thank you for your subscription!
    `;
        const blob = new Blob([pdfContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${invoice}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        console.log(`Downloaded PDF for invoice: ${invoice}`);
    };

    return (
        <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
            <h1 className="text-2xl font-bold mb-6">Subscription & Plans</h1>

            <SubscriptionCard planData={planData} />

            {/* Next Billing */}
            <div>
                <p className="text-sm text-gray-600 mb-2">
                    Next Billing Date coming:{' '}
                    {planData?.nextBillingDate
                        ? new Date(planData.nextBillingDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                        })
                        : 'Loading...'}
                </p>
                <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
                    <div className="flex items-center justify-between gap-4 flex-col">
                        <div className="text-2xl font-bold w-full">
                            {planData?.basePrice ? planData.basePrice.toFixed(2) : '0.00'} LKR{' '}
                        </div>
                        <div className="payment-slip w-full">
                            <label
                                htmlFor="paymentSlipInput"
                                className={`inline-block px-4 py-2 rounded-full text-sm font-semibold cursor-pointer ${
                                    renewLoading
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                                }`}
                            >
                                Upload Payment Slip ( PDF)
                            </label>
                            <input
                                id="paymentSlipInput"
                                type="file"
                                accept="image/jpeg,image/png,image/gif,application/pdf"
                                onChange={handleFileChange}
                                className="hidden"
                                disabled={renewLoading}
                            />
                            {paymentSlip && (
                                <span className="ml-2 text-sm text-gray-600">{paymentSlip.name}</span>
                            )}
                            {/*<p className="mt-1 text-xs text-gray-500">Accepted formats: JPEG, PNG, GIF, PDF</p>*/}
                        </div>
                        <div className="flex items-end justify-end w-full gap-4">
                            <button
                                onClick={handleRenew}
                                disabled={renewLoading || !paymentSlip}
                                className={`px-6 py-2 rounded-e-full rounded-s-full font-semibold ${
                                    renewLoading || !paymentSlip
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        : 'bg-teal-600 text-white hover:bg-teal-700'
                                }`}
                            >
                                {renewLoading ? 'Processing...' : 'Renew Subscription'}
                            </button>
                        </div>
                    </div>
                    {renewError && (
                        <p className="mt-2 text-sm text-red-600">{renewError}</p>
                    )}
                    {renewSuccess && (
                        <p className="mt-2 text-sm text-green-600">{renewSuccess}</p>
                    )}
                </div>
            </div>

            {/* Billing History */}
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                    <h3 className="font-semibold">Billing History</h3>
                </div>
                {loading ? (
                    <div className="p-6">Loading...</div>
                ) : error ? (
                    <div className="p-6 text-red-600">{error}</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left p-4 font-medium text-gray-700">Invoice</th>
                                <th className="text-left p-4 font-medium text-gray-700">Date</th>
                                <th className="text-left p-4 font-medium text-gray-700">Status</th>
                                <th className="text-left p-4 font-medium text-gray-700">Download</th>
                            </tr>
                            </thead>
                            <tbody>
                            {billingHistory.map((item) => (
                                <tr key={item.id} className="border-b hover:bg-gray-50">
                                    <td className="p-4">{item.invoice}</td>
                                    <td className="p-4">{item.date}</td>
                                    <td className="p-4">
                                        <span
                                            className={`flex items-center ${
                                                item.status === 'APPROVED' ? 'text-green-600' : 'text-red-600'
                                            }`}
                                        >
                                            {item.status === 'APPROVED' ? (
                                                <Check size={16} className="mr-1" />
                                            ) : (
                                                <AlertCircle size={16} className="mr-1" />
                                            )}
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => downloadPDF(item.invoice)}
                                            className="flex items-center text-gray-600 hover:text-gray-800"
                                        >
                                            <Download size={16} className="mr-1" />
                                            Download PDF
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SubscriptionGeneral;