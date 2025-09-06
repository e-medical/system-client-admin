import { useState } from 'react';
import PrescriptionHeader from './PrescriptionHeader.tsx';

// Define the shape of formData
interface FormData {
    prescriptionId: string;
    patientName: string;
    age: string;
    gender: string;
    date: string;
    history: string;
    lx: string;
    drugName: string;
    strength: string;
    dosage: string;
    brand: string;
    duration: string;
    instructions: string;
}

export default function LabTestPrescription() {
    const [formData, setFormData] = useState<FormData>({
        prescriptionId: '',
        patientName: '',
        age: '',
        gender: '',
        date: '',
        history: '',
        lx: '',
        drugName: '',
        strength: '',
        dosage: '',
        brand: '',
        duration: '',
        instructions: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePrint = () => {
        window.print();
    };

    const handleReset = () => {
        setFormData({
            prescriptionId: '',
            patientName: '',
            age: '',
            gender: '',
            date: '',
            history: '',
            lx: '',
            drugName: '',
            strength: '',
            dosage: '',
            brand: '',
            duration: '',
            instructions: '',
        });
    };

    return (
        <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
            <PrescriptionHeader />

            {/* Form Content */}
            <div className="p-6 space-y-6">
                {/* Patient Information */}
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Prescription Id:
                        </label>
                        <input
                            type="text"
                            name="prescriptionId"
                            value={formData.prescriptionId}
                            onChange={handleInputChange}
                            className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Patient Name:
                        </label>
                        <input
                            type="text"
                            name="patientName"
                            value={formData.patientName}
                            onChange={handleInputChange}
                            className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Age:
                        </label>
                        <input
                            type="text"
                            name="age"
                            value={formData.age}
                            onChange={handleInputChange}
                            className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Gender:
                        </label>
                        <input
                            type="text"
                            name="gender"
                            value={formData.gender}
                            onChange={handleInputChange}
                            className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Date:
                        </label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                        />
                    </div>
                    <div></div>
                </div>

                {/* History Section */}
                <div className="mt-8">
                    <h3 className="text-2xl font-light text-gray-400 mb-6">History</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">History:</label>
                                <input
                                    type="text"
                                    name="history"
                                    value={formData.history}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* LX Section */}
                <div className="mt-8">
                    <h3 className="text-2xl font-light text-gray-400 mb-6">LX</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Lab Test:</label>
                                <input
                                    type="text"
                                    name="lx"
                                    value={formData.lx}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* RX Section */}
                <div className="mt-8">
                    <h3 className="text-2xl font-light text-gray-400 mb-6">RX</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Drug Name:
                                </label>
                                <input
                                    type="text"
                                    name="drugName"
                                    value={formData.drugName}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Strength (Ml/Mg):
                                </label>
                                <input
                                    type="text"
                                    name="strength"
                                    value={formData.strength}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Dosage (T/C/S):
                                </label>
                                <input
                                    type="text"
                                    name="dosage"
                                    value={formData.dosage}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Brand:
                                </label>
                                <input
                                    type="text"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Duration:
                                </label>
                                <input
                                    type="text"
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Instructions:
                                </label>
                                <input
                                    type="text"
                                    name="instructions"
                                    value={formData.instructions}
                                    onChange={handleInputChange}
                                    className="w-full border-b border-gray-300 focus:border-teal-500 outline-none py-1"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-teal-500 h-4 mt-5"></div>

            <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3">
                <button
                    onClick={handleReset}
                    className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                >
                    Reset
                </button>
                <button
                    onClick={handlePrint}
                    className="px-6 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors"
                >
                    Save
                </button>
            </div>
        </div>
    );
}