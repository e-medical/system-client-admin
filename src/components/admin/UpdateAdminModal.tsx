// UpdateAppointmentModal.tsx
import { useEffect, useState } from "react";

export default function UpdateAdminModal({ isOpen, onClose, selectedPatient, onUpdate }: any) {
    const [formData, setFormData] = useState({
        adminname: "",
        username:"",
        category: "",
        contact:"",
    });

    useEffect(() => {

        if (selectedPatient) {
            setFormData({
                adminname: selectedPatient.adminname || "",
                username: selectedPatient.username || "",
                category: selectedPatient.category || "",
                contact: selectedPatient.contact || "",
            });
        }
    }, [selectedPatient]);

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };


    const handleSubmit = () => {
        const updatedPatient = {
            ...selectedPatient, // Keep all original fields including 'channel'
            adminname: formData.adminname,
            username: formData.username,
            category: formData.category,
            contact: formData.contact,
        };
        onUpdate(updatedPatient);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white w-full max-w-3xl rounded-md p-4 shadow-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Update Admin Details</h2>
                    <button onClick={onClose} className="text-gray-600">
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[14px]">
                    <div>
                        <label>Admin Name</label>
                        <input name="pharmacyname" value={formData.adminname} onChange={handleChange} className="border  rounded p-2 w-full text-[12px]" />
                    </div>
                    <div>
                        <label>User Name</label>
                        <input name="username" value={formData.username} onChange={handleChange} className="border rounded p-2 w-full text-[12px]" />
                    </div>
                    <div>
                        <label>Category</label>
                        <input name="category" value={formData.category} onChange={handleChange} className="border rounded p-2 w-full text-[12px]" />
                    </div>
                    <div>
                        <label>Contact</label>
                        <input name="contact" value={formData.contact} onChange={handleChange} className="border rounded p-2 w-full text-[12px]" />
                    </div>


                </div>
                <div className="flex justify-end gap-2 mt-4">
                    <button onClick={onClose} className="border border-gray-300 px-3.5 py-2.5 rounded text-[14px]">Cancel</button>
                    <button onClick={handleSubmit} className="bg-secondary text-white px-3.5 py-2.5 rounded text-[14px]">Update</button>
                </div>
            </div>
        </div>
    );
}
