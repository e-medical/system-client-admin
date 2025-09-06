import { useEffect, useState } from "react";
import { createDoctor } from "../../services/doctorService";
import type { CreateDoctorDto, Doctor } from "../../services/doctorService";
import toast from "react-hot-toast";
import Cookies from "js-cookie";

interface NewDoctorModelProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (doctor: Doctor) => void;
    onRefresh: () => void;
}

export default function NewDoctorModel({
                                           isOpen,
                                           onClose,
                                           onAdd,
                                           onRefresh,
                                       }: NewDoctorModelProps) {
    const currentUserString = Cookies.get("currentUser");
    let hospitalBranchId = "";

    if (currentUserString) {
        try {
            const currentUser = JSON.parse(currentUserString);
            hospitalBranchId = currentUser?.hospital?.propertyId || "";
        } catch (error) {
            console.error("Failed to parse currentUser cookie:", error);
        }
    }

    const [digitalPrescription, setDigitalPrescription] = useState(true);
    const [manualPrescription, setManualPrescription] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        slmcNumber: "",
        email: "",
        specialization: "",
        qualification: "",
        experience: "",
        contactNumber: "",
        channelFee: "",
        hospitalBranchId,
        addDigitalTextPrescription: true,
        addManualPrescription: true,
    });

    useEffect(() => {
        if (isOpen) {
            setFormData({
                firstName: "",
                lastName: "",
                slmcNumber: "",
                email: "",
                specialization: "",
                qualification: "",
                experience: "",
                contactNumber: "",
                channelFee: "",
                hospitalBranchId,
                addDigitalTextPrescription: true,
                addManualPrescription: true,
            });
            setDigitalPrescription(true);
            setManualPrescription(true);
            setFormErrors({});
        }
    }, [isOpen, hospitalBranchId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const validateForm = () => {
        const errors: { [key: string]: string } = {};
        if (!formData.firstName.trim()) errors.firstName = "First name is required.";
        if (!formData.lastName.trim()) errors.lastName = "Last name is required.";
        if (!formData.email.trim()) {
            errors.email = "Email is required.";
        } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
            errors.email = "Invalid email format.";
        }
        if (!formData.specialization.trim()) errors.specialization = "Specialization is required.";
        if (!formData.slmcNumber.trim()) errors.slmcNumber = "SLMC Number is required.";
        if (!formData.channelFee.trim()) {
            errors.channelFee = "Channel Fee is required.";
        } else if (!/^\d+(\.\d{1,2})?$/.test(formData.channelFee)) {
            errors.channelFee = "Channel Fee must be a valid number (e.g., 100.00).";
        }
        if (!formData.contactNumber.trim()) {
            errors.contactNumber = "Contact number is required.";
        } else if (!/^\d{10}$/.test(formData.contactNumber)) {
            errors.contactNumber = "Contact number must be exactly 10 digits.";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        const payload: CreateDoctorDto = {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            specialization: formData.specialization.trim() || undefined,
            qualification: formData.qualification.trim() || undefined,
            experience: formData.experience ? parseInt(formData.experience, 10) : undefined,
            contactNumber: formData.contactNumber.trim() || undefined,
            email: formData.email.trim(),
            hospitalBranchId: formData.hospitalBranchId || undefined,
            slmcNumber: formData.slmcNumber.trim() || undefined,
            channelFee: formData.channelFee ? parseFloat(formData.channelFee) : undefined,
            addDigitalTextPrescription: digitalPrescription,
            addManualPrescription: manualPrescription,
        };

        setIsLoading(true);

        try {
            const response = await createDoctor(payload);
            if (response.success) {
                toast.success(response.message || "Doctor created successfully.");
                onAdd(response.data);
                onRefresh();
                onClose();
            } else {
                toast.error(response.message || "Failed to save doctor.");
            }
        } catch (err: any) {
        console.error(err);
        toast.error(err?.response?.data?.message || "Error occurred");
        } finally {
            setIsLoading(false);
        }

    };

    if (!isOpen) return null;

    const inputFields = [
        { label: "First Name", name: "firstName" },
        { label: "Last Name", name: "lastName" },
        { label: "SLMC Number", name: "slmcNumber" },
        { label: "Email", name: "email", type: "email" },
        { label: "Specialization", name: "specialization" },
        { label: "Qualification", name: "qualification" },
        { label: "Experience (Years)", name: "experience", type: "text", inputMode: "numeric" as const },
        { label: "Contact Number", name: "contactNumber", type: "text", inputMode: "numeric" as const },
        { label: "Channel Fee", name: "channelFee", type: "text", inputMode: "decimal" as const },
    ];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative">
                <button className="absolute top-2 right-2 text-xl" onClick={onClose} disabled={isLoading}>
                    ×
                </button>
                <h2 className="text-xl font-semibold mb-4">Add New Doctor</h2>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
                        {inputFields.map(({ label, name, type = "text", inputMode }) => (
                            <div key={name}>
                                <label className="block text-gray-700 text-[14px] mb-1">{label}</label>
                                <input
                                    name={name}
                                    type={type}
                                    inputMode={inputMode}
                                    pattern={
                                        name === "contactNumber"
                                            ? "[0-9]{10}"
                                            : name === "channelFee"
                                                ? "[0-9]+([.][0-9]{1,2})?"
                                                : undefined
                                    }
                                    value={String(formData[name as keyof typeof formData] || "")}
                                    onChange={(e) => {
                                        if (["channelFee", "contactNumber", "experience"].includes(name)) {
                                            const value = e.target.value.replace(/[^0-9.]/g, "");
                                            setFormData((prev) => ({ ...prev, [name]: value }));
                                        } else {
                                            handleChange(e);
                                        }
                                    }}
                                    className={`border px-3 py-2 rounded w-full text-sm ${
                                        formErrors[name] ? "border-red-500" : "border-gray-300"
                                    } no-spinner`}
                                    disabled={isLoading}
                                />
                                {formErrors[name] && (
                                    <p className="text-sm text-red-500 mt-1">{formErrors[name]}</p>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col xl:flex-row gap-12 mt-5">
                        <div className="border rounded-md p-4 flex-1 flex items-center justify-between">
                            <span className="text-sm font-medium">Add Digital Text Prescription</span>
                            <label className="inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only"
                                    checked={digitalPrescription}
                                    onChange={() => setDigitalPrescription(!digitalPrescription)}
                                    disabled={isLoading}
                                />
                                <div
                                    className={`w-10 h-5 bg-gray-300 rounded-full relative transition-all duration-300 ${
                                        digitalPrescription ? "bg-green-500" : ""
                                    }`}
                                >
                                    <div
                                        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${
                                            digitalPrescription ? "translate-x-5" : ""
                                        }`}
                                    ></div>
                                </div>
                            </label>
                        </div>

                        <div className="border rounded-md p-4 flex-1 flex items-center justify-between">
                            <span className="text-sm font-medium">Add Manual Prescription</span>
                            <label className="inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only"
                                    checked={manualPrescription}
                                    onChange={() => setManualPrescription(!manualPrescription)}
                                    disabled={isLoading}
                                />
                                <div
                                    className={`w-10 h-5 bg-gray-300 rounded-full relative transition-all duration-300 ${
                                        manualPrescription ? "bg-green-500" : ""
                                    }`}
                                >
                                    <div
                                        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${
                                            manualPrescription ? "translate-x-5" : ""
                                        }`}
                                    ></div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-6">
                        <button
                            type="submit"
                            className="text-sm bg-[#4AA7AC] text-white px-4 py-2 rounded hover:bg-[#3a8a8f] disabled:opacity-50"
                            disabled={isLoading}
                        >
                            {isLoading ? "Creating..." : "Create"}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-300 text-black px-4 py-2 rounded text-sm hover:bg-gray-400"
                            disabled={isLoading}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
