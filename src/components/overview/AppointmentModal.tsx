import { useState } from "react";

export default function AppointmentModal({ isOpen, onClose, onAdd }:any) {
    const [formData, setFormData] = useState({
        name: "",
        nic: "",
        prescriptions:'',
        drug:'',
        qty:'',
        duration:'',
        date:'',
        status: "New",
        verifiedBy: "Saman Silva",
        statusColor: "bg-cyan-200 text-cyan-700",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent page reload
        onAdd(formData);
        setFormData({
            name: "",
            nic: "",
            prescriptions:'',
            drug:'',
            qty:'',
            duration:'',
            date:'',
            status: '',
            verifiedBy: "Saman Silva",
            statusColor:(formData.status),
        });
        onClose();
    };

    if (!isOpen) return null;


    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative">
                <button className="absolute top-2 right-2 text-xl" onClick={onClose}>
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Appointment Overview</h2>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
                        {[
                            { label: "Patient Name", name: "name" },
                            { label: "NIC", name: "nic" },
                            { label: "Prescription Id", name: "prescriptions" },
                            { label: "Drug", name: "drug" },
                            { label: "Issue Qty", name: "qty" },
                            { label: "Duration", name: "duration" },
                            { label: "Date", name: "date", type: "date" },
                        ].map(({ label, name, type = "text" }) => (
                            <div key={name}>
                                <label className="block text-gray-700 text-[14px] mb-1">{label}</label>
                                <input
                                    name={name}
                                    type={type}
                                    // @ts-ignore
                                    value={formData[name]}
                                    onChange={handleChange}
                                    className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
                                />
                            </div>
                        ))}
                        <div>
                            <label>Status</label>
                            <div className={`border rounded p-2 w-full text-[12px]`}>
                                {formData.status || "Not Set"}
                            </div>
                        </div>

                    </div>
                    <div className="flex justify-end gap-2 mt-6">
                        <button type="submit" className="text-sm bg-[#4AA7AC] text-white px-3 py-1 rounded">Create</button>
                        <button onClick={onClose} className="bg-gray-300 text-black px-3 py-2 rounded text-sm">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
