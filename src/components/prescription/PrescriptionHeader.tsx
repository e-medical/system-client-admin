import { PaintBucket, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';

const EditableField = ({ label, value, onChange }) => {
    const [editing, setEditing] = useState(false);
    const [tempValue, setTempValue] = useState(value);

    const handleSave = () => {
        onChange(tempValue);
        setEditing(false);
    };

    return (
        <div className="flex items-center space-x-2 mb-1">
            <button
                onClick={() => {
                    setEditing(true);
                    setTempValue(value);
                }}
                className="text-white hover:text-gray-200 z-20"
                title={`Edit ${label}`}
            >
                ✏️
            </button>
            {!editing ? (
                <span className={`text-sm ${label === 'name' ? 'text-lg font-semibold' : 'opacity-90'}`}>
                    {value}
                </span>
            ) : (
                <div className="relative z-20 flex items-center">
                    <input
                        type="text"
                        value={tempValue}
                        onChange={(e) => setTempValue(e.target.value)}
                        className="text-black rounded p-1 text-sm"
                    />
                    <button
                        onClick={handleSave}
                        className="text-xs text-white bg-teal-600 px-2 py-1 rounded hover:bg-teal-700 ml-2"
                    >
                        Save
                    </button>
                </div>
            )}
        </div>
    );
};

export default function PrescriptionHeader() {
    const navigate = useNavigate();
    const [headerBgColor, setHeaderBgColor] = useState('#14b8a6'); // teal-500

    const [hospitalSummary, setHospitalSummary] = useState<{
        businessName: string;
        logoUrl: string;
        address: string;
    } | null>(null);

    const [doctorInfo, setDoctorInfo] = useState([
        { label: 'name', value: 'Dr.  Jane Doe' },
        { label: 'qualification', value: 'MBBS, University Of xxxxxxxx' },
        { label: 'title', value: 'Consultant in xxxxxxxxxxx' },
        { label: 'hospital', value: 'Teaching Hospital xxxxxxxxxx' },
    ]);

    const updateDoctorInfo = (index, newValue) => {
        const updated = [...doctorInfo];
        updated[index].value = newValue;
        setDoctorInfo(updated);
    };

    const handleCancel = () => {
        navigate(-1);
    };

    useEffect(() => {
        const summaryString = Cookies.get('hospitalSummary');
        if (summaryString) {
            try {
                const summary = JSON.parse(summaryString);
                console.log('🏥 Hospital Data:', summary);
                setHospitalSummary(summary);
            } catch (e) {
                console.error('❌ Error parsing hospitalSummary:', e);
            }
        }
    }, []);

    return (
        <div>
            {/* Top bar */}
            <div className="bg-white px-6 py-4 border-b flex justify-between items-center">
                <h1 className="text-xl font-semibold text-gray-800">Prescription Overview</h1>
                <button className="text-gray-400 hover:text-gray-600" onClick={handleCancel}>
                    <X size={24} />
                </button>
            </div>

            {/* Doctor Info Header */}
            <div
                className="text-white px-6 py-4 h-[40vh] grid grid-cols-3 grid-rows-3 gap-2 relative transition-colors duration-300"
                style={{ backgroundColor: headerBgColor }}
            >
                {/* Color Picker */}
                <div className="absolute top-4 right-6 z-10 flex items-center space-x-2 rounded-full border h-7 w-7 justify-center bg-white">
                    <label htmlFor="colorPicker" className="cursor-pointer">
                        <PaintBucket className="text-black" size={18} />
                    </label>
                    <input
                        id="colorPicker"
                        type="color"
                        title="Pick Header Background Color"
                        value={headerBgColor}
                        onChange={(e) => setHeaderBgColor(e.target.value)}
                        className="w-0 h-0 opacity-0 absolute"
                    />
                </div>

                {/* Doctor Details */}
                <div className="col-span-2 row-span-2 flex flex-col justify-center h-[20vh] mt-10">
                    {doctorInfo.map((item, idx) => (
                        <EditableField
                            key={item.label}
                            label={item.label}
                            value={item.value}
                            onChange={(val) => updateDoctorInfo(idx, val)}
                        />
                    ))}
                </div>

                {/* Hospital Logo */}
                <div className="row-start-1 col-start-3 flex justify-center items-center pl-4">
                    <div className="text-sm opacity-90 rounded-full w-20 h-20 bg-teal-600 overflow-hidden">
                        {hospitalSummary?.logoUrl ? (
                            <img
                                src={hospitalSummary.logoUrl}
                                alt="Hospital Logo"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="text-xs text-white text-center p-2">No Logo</div>
                        )}
                    </div>
                </div>

                {/* Hospital Name + Address */}
                <div className="row-start-2 col-start-3 flex flex-col justify-center items-start pl-4 text-xl text-teal-100 font-semibold">
                    <div>{hospitalSummary?.businessName || 'Hospital Name'}</div>
                    <div className="font-normal text-sm text-teal-50">{hospitalSummary?.address || 'Hospital Address'}</div>
                </div>

                {/* Date */}
                <div className="mt-5 row-start-3 col-start-3 flex justify-end items-end pr-2">
                    <p className="text-sm opacity-90">Date: {new Date().toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
}
