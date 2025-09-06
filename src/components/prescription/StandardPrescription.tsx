import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';

export default function StandardPrescription() {

    useEffect(() => {
        getHospitalData();
    }, []);

    const [hospitalSummary, setHospitalSummary] = useState<{ businessName: string, logoUrl: string, address: string } | null>(null);

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        prescriptionId: '',
        patientName: '',
        age: '',
        gender: '',
        date: '',
        drugName: '',
        strength: '',
        dosage: '',
        brand: '',
        duration: '',
        instructions: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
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
            drugName: '',
            strength: '',
            dosage: '',
            brand: '',
            duration: '',
            instructions: ''
        });
    };
    const handleCancel = () => {
        navigate(-1); // 👈 Go back to previous page
    };

    const getHospitalData = () => {
        const summaryString = Cookies.get('hospitalSummary');

        if (summaryString) {
            try {
                const summary = JSON.parse(summaryString);
                console.log('🏥 Hospital Data from cookie in SP:', summary);
                setHospitalSummary(summary); // ✅ Set state
            } catch (error) {
                console.error('❌ Failed to parse hospitalSummary cookie:', error);
            }
        } else {
            console.warn('⚠️ No hospitalSummary cookie found.');
        }
    };


    return (
        <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
            {/* Header */}
            <div className="bg-white px-6 py-4 border-b flex justify-between items-center">
                <h1 className="text-xl font-semibold text-gray-800">Prescription Overview</h1>
                <button className="text-gray-400 hover:text-gray-600" onClick={handleCancel}>
                    <X size={24} />
                </button>
            </div>

            {/* Doctor Info Header */}
            <div className="bg-teal-500 text-white px-6 py-4 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-semibold">Dr. Jane Doe</h2>
                    <p className="text-sm opacity-90">MBBS, University Of xxxxxxx</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium">Registration Number</p>
                    <p className="text-sm opacity-90">ID XXXXXXXX5078793</p>
                </div>
                <div className="bg-white rounded-lg px-3 py-2 flex items-center space-x-2">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center overflow-hidden">
                        {/*<div className="w-4 h-4 bg-white rounded-full">*/}
                        {/*    */}
                        {/*</div>*/}
                        <img src= {hospitalSummary?.logoUrl}  alt="logo usr"/>
                    </div>
                    <div className="text-teal-600 text-xs">
                        <div className="font-semibold">{hospitalSummary?.businessName}</div>
                        <div>{hospitalSummary?.address}</div>
                    </div>
                </div>
            </div>

            {/* Form Content */}
            <div className="p-6 space-y-6">
                {/* Patient Information */}
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Prescription Id :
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
                            Patient Name :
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
                            Age :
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
                            Gender :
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
                            Date :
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

                {/* RX Section */}
                <div className="mt-8">
                    <h3 className="text-3xl font-light text-gray-400 mb-6">RX</h3>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Drug Name :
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
                                    Strength (Ml/Mg) :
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
                                    Dosage (T/C/S) :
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
                                    Brand :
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
                                    Duration :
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
                                    Instructions :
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
            <div className="bg-teal-500 h-4"></div>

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
