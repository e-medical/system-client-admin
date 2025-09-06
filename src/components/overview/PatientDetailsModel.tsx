import { useState } from "react";

interface DrugDetail {
    brandName: string;
    drugName: string;
    frequency: string;
    strength: string;
    dosage: string;
    duration: string;
    issueQty: number;
}

interface PrescriptionDetailsModalProps {
    open: boolean;
    onClose: () => void;
    data: {
        name: string;
        doctor: string;
        date: string;
        time: string;
        nic: string;
        age: string;
        email: string;
        contact: string;
        address: string;
        issuedBy: string;
        prescriptionId: string;
        channelNumber: string;
        channelFee: string;
        issueTime: string;
        drugs: DrugDetail[];
    };
}

export default function PatientDetailsModel({
                                                     open,
                                                     onClose,
                                                     data,
                                                 }: PrescriptionDetailsModalProps) {
    const [showPrescriptionOverview, setShowPrescriptionOverview] = useState(false);
    const [showInvoiceOverview, setShowInvoiceOverview] = useState(false);
    const [showHealthHistory, setShowHealthHistory] = useState(false);
    if (!open || !data) return null;

    const inputClass =
        "bg-secondary/40 border rounded-md px-3 py-1.5 text-sm  w-full focus:outline-none";
    const inputClass2 =
        "border rounded-md px-3 py-1.5 text-sm w-full focus:outline-none";
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-5xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-6 border-b pb-4">
                    <h2 className="text-xl font-semibold text-gray-900">Prescription Details</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-black">
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                </div>

                {/* Patient Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Patient Name</label>
                        <input className={inputClass} value={data.name} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Doctor Name</label>
                        <input className={inputClass} value={data.doctor} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">NIC</label>
                        <input className={inputClass} value={data.nic} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Date</label>
                        <input className={inputClass} value={data.date} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Time</label>
                        <input className={inputClass} value={data.time} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Age</label>
                        <input className={inputClass} value={data.age} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Prescription ID</label>
                        <input className={inputClass} value={data.prescriptionId} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Channel Number</label>
                        <input className={inputClass} value={data.channelNumber} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Channel Fee</label>
                        <input className={inputClass} value={`LKR ${data.channelFee}`} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Issued By</label>
                        <input className={inputClass} value={data.issuedBy} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Issue Time</label>
                        <input className={inputClass} value={data.issueTime} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input className={inputClass} value={data.email} readOnly />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Contact</label>
                        <input className={inputClass} value={data.contact} readOnly />
                    </div>
                    <div className="sm:col-span-1">
                        <label className="block text-sm font-medium mb-1">Address</label>
                        <input className={inputClass} value={data.address} readOnly />
                    </div>
                </div>

                {/* Toggleable Sections */}
                <div className="mb-6">
                    <button
                        onClick={() => setShowPrescriptionOverview(!showPrescriptionOverview)}
                        className="flex items-center justify-between w-full text-left"
                    >
                        <h3 className="text-lg font-medium text-gray-900">Prescription Overview</h3>
                        <span
                            className="material-symbols-outlined text-gray-400 transition-transform"
                            style={{ transform: showPrescriptionOverview ? "rotate(180deg)" : "rotate(0deg)" }}
                        >keyboard_arrow_down</span>
                    </button>

                    {showPrescriptionOverview && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-md">
                            <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <p className="text-gray-500">Prescription PDF/Image will be displayed here</p>
                                <p className="text-sm text-gray-400 mt-2">Click to view full prescription document</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-6 mb-6">
                    {data.drugs.map((drug, index) => (
                        <div key={index} className="border rounded-lg p-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Brand Name</label>
                                    <input className={inputClass2} value={drug.brandName} readOnly />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Drug Name</label>
                                    <input className={inputClass2} value={drug.drugName} readOnly />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Frequency</label>
                                    <input className={inputClass2} value={drug.frequency} readOnly />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Strength (Ml/Mg)</label>
                                    <input className={inputClass2} value={drug.strength} readOnly />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Dosage (T/C/S)</label>
                                    <input className={inputClass2} value={drug.dosage} readOnly />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Duration (D/W/M)</label>
                                    <input className={inputClass2} value={drug.duration} readOnly />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Issued Qty</label>
                                    <input className={inputClass2} value={drug.issueQty.toString()} readOnly />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mb-6">
                    <button
                        onClick={() => setShowInvoiceOverview(!showInvoiceOverview)}
                        className="flex items-center justify-between w-full text-left"
                    >
                        <h3 className="text-lg font-medium text-gray-900">Invoice Overview</h3>
                        <span
                            className="material-symbols-outlined text-gray-400 transition-transform"
                            style={{ transform: showInvoiceOverview ? "rotate(180deg)" : "rotate(0deg)" }}
                        >keyboard_arrow_down</span>
                    </button>

                    {showInvoiceOverview && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-md">
                            <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <p className="text-gray-500">Invoice PDF/Image will be displayed here</p>
                                <p className="text-sm text-gray-400 mt-2">Click to view full invoice document</p>
                            </div>
                        </div>
                    )}
                </div>


                <div className="mb-6">
                    <button
                        onClick={() => setShowHealthHistory(!showHealthHistory)}
                        className="flex items-center justify-between w-full text-left"
                    >
                        <h3 className="text-lg font-medium text-gray-900">Health History</h3>
                        <span
                            className="material-symbols-outlined text-gray-400 transition-transform"
                            style={{ transform: showHealthHistory ? "rotate(180deg)" : "rotate(0deg)" }}
                        >keyboard_arrow_down</span>
                    </button>

                    {showHealthHistory && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-md">
                            <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <p className="text-gray-500">Invoice PDF/Image will be displayed here</p>
                                <p className="text-sm text-gray-400 mt-2">Click to view full health document</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex justify-end gap-4 mt-4">
                    <button
                        onClick={onClose}
                        className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => window.print()}
                        className="bg-secondary text-white px-5 py-2 rounded-lg hover:bg-teal-800 transition"
                    >
                        Print
                    </button>

                </div>
            </div>
        </div>
    );
}
