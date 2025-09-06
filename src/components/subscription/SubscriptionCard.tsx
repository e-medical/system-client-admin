import { X } from 'lucide-react';
import { useState } from 'react';
import { type PlanData } from '../../services/subscriptionService';

interface SubscriptionCardProps {
    planData: PlanData | null;
}

export default function SubscriptionCard({ planData }: SubscriptionCardProps) {
    const [billingDetails, setBillingDetails] = useState({
        name: 'W.Madhuka Vishka',
        email: 'xxxxxxxxxxxx@gmail.com',
        cardNumber: '****-****-****-0866',
        cardType: 'Master Card',
    });

    const [editForm, setEditForm] = useState(billingDetails);
    const [showEditModal, setShowEditModal] = useState(false);

    const handleEditSubmit = () => {
        setBillingDetails(editForm);
        setShowEditModal(false);
    };

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Current Plan */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold">{planData?.planName || 'Loading...'}</h3>
                        <span
                            className={`px-3 py-1 rounded-full text-sm flex items-center ${
                                planData?.status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}
                        >
                            <div
                                className={`w-2 h-2 rounded-full mr-2 ${
                                    planData?.status ? 'bg-green-500' : 'bg-red-500'
                                }`}
                            ></div>
                            {planData?.status ? 'Active' : 'Inactive'}
                        </span>
                    </div>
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
                    <div className="text-2xl font-bold">
                        {planData?.basePrice ? planData.basePrice.toFixed(2) : '0.00'} LKR{' '}
                        <span className="text-sm font-normal text-gray-500">
                            /{planData?.billingType || 'N/A'}
                        </span>
                    </div>
                </div>

                {/* Available Features */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h3 className="font-semibold mb-4 flex items-center">
                        <div className="w-5 h-5 bg-gray-800 rounded mr-2"></div>
                        Available Features
                    </h3>
                    <ul className="space-y-2">
                        {planData?.systems?.length ? (
                            planData.systems.map((item, index) => (
                                <li key={index} className="flex items-center text-sm">
                                    <div
                                        className={`w-2 h-2 rounded-full mr-3 ${
                                            item.isActive ? 'bg-green-500' : 'bg-gray-300'
                                        }`}
                                    ></div>
                                    {item.system}
                                </li>
                            ))
                        ) : (
                            <li className="text-sm text-gray-600">No features available</li>
                        )}
                    </ul>
                </div>

                {/* Billing Details (optional section, still commented) */}
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">Edit Billing Details</h3>
                            <button
                                onClick={() => setShowEditModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Full Name</label>
                                <input
                                    type="text"
                                    value={editForm.name}
                                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    value={editForm.email}
                                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Card Number</label>
                                <input
                                    type="text"
                                    value={editForm.cardNumber}
                                    onChange={(e) => setEditForm({ ...editForm, cardNumber: e.target.value })}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Card Type</label>
                                <select
                                    value={editForm.cardType}
                                    onChange={(e) => setEditForm({ ...editForm, cardType: e.target.value })}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                >
                                    <option value="Master Card">Master Card</option>
                                    <option value="Visa">Visa</option>
                                    <option value="American Express">American Express</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex space-x-3 mt-6">
                            <button
                                onClick={() => setShowEditModal(false)}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleEditSubmit}
                                className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}